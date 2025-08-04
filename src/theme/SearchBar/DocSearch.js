import Hogan from "hogan.js";
import LunrSearchAdapter from "./lunar-search";
import autocomplete from "autocomplete.js";
import templates from "./templates";
import utils from "./utils";
import $ from "autocomplete.js/zepto";
import { initializeFederalSearch } from "./federalSearch"; // Import federal search init
import { marked } from 'marked'; // Import marked

class DocSearch {
    constructor({
        searchDocs,
        searchIndex,
        inputSelector,
        debug = false,
        baseUrl = '/',
        queryDataCallback = null,
        autocompleteOptions = {
            debug: false,
            hint: false,
            autoselect: true
        },
        transformData = null,
        queryHook = null,
        handleSelected = null,
        enhancedSearchInput = false,
        layout = "column",
        maxHits = 5,
        // New parameters for federal search integration
        searchMode = 'local', // 'local' or 'federal'
        currentFederalQuery = '',
        federalResults = [],
        isLoadingFederal = false,
        onSwitchToLocal = null, // Callback to switch back to local search
        onSwitchToFederal = null // Callback to switch to federal search
    }) {
        console.log('[DocSearch constructor] Initializing with:', { searchMode, currentFederalQuery, isLoadingFederal, federalResults: federalResults?.length });
        // Initialize federal search, but don't block constructor
        // We'll handle initialization in getAutocompleteSource if needed
        setTimeout(() => {
            initializeFederalSearch()
                .then(() => console.log("Federal search initialized successfully"))
                .catch(err => console.error("Failed to init federal search on DocSearch construct", err));
        }, 1000); // Delay initialization to avoid blocking UI and allow other resources to load first
        this.input = DocSearch.getInputFromSelector(inputSelector);
        this.queryDataCallback = queryDataCallback || null;
        const autocompleteOptionsDebug =
            autocompleteOptions && autocompleteOptions.debug
                ? autocompleteOptions.debug
                : false;
        // eslint-disable-next-line no-param-reassign
        autocompleteOptions.debug = debug || autocompleteOptionsDebug;
        this.autocompleteOptions = autocompleteOptions;
        const acOptions = /** @type {any} */ (this.autocompleteOptions);
        acOptions.cssClasses = acOptions.cssClasses || {};
        acOptions.cssClasses.prefix = acOptions.cssClasses.prefix || "ds";
        const inputAriaLabel =
            this.input &&
            typeof this.input.attr === "function" &&
            this.input.attr("aria-label");
        acOptions.ariaLabel = acOptions.ariaLabel || inputAriaLabel || "search input";

        this.isSimpleLayout = layout === "simple";
        
        // Store federal search state
        this.searchMode = searchMode;
        this.currentFederalQuery = currentFederalQuery;
        this.federalResults = federalResults;
        this.isLoadingFederal = isLoadingFederal;
        this.onSwitchToLocal = onSwitchToLocal;
        this.onSwitchToFederal = onSwitchToFederal;

        this.client = new LunrSearchAdapter(searchDocs, searchIndex, baseUrl, maxHits);

        if (enhancedSearchInput) {
            this.input = DocSearch.injectSearchBox(this.input);
        }
        this.autocomplete = autocomplete(this.input, autocompleteOptions, [
            {
                source: this.getAutocompleteSource(transformData, queryHook),
                templates: {
                    suggestion: DocSearch.getSuggestionTemplate(this.isSimpleLayout),
                    footer: templates.footer,
                    empty: DocSearch.getEmptyTemplate()
                }
            }
        ]);

        const customHandleSelected = handleSelected;
        this.handleSelected = customHandleSelected ? customHandleSelected : this.handleSelected;

        // We prevent default link clicking if a custom handleSelected is defined
        if (customHandleSelected) {
            $(".algolia-autocomplete").on("click", ".ds-suggestions a", event => {
                event.preventDefault();
            });
        }

        // Add debug logging for events
        console.log('Setting up autocomplete event handlers');
        
        // Bind the handleSelected method with the correct 'this' context
        const boundHandleSelected = this.handleSelected.bind(this, this.autocomplete.autocomplete);
        
        // Add debug wrapper around the handler
        const debugHandleSelected = (event, suggestion, datasetNumber, context = {}) => {
            console.log('autocomplete:selected event triggered with:', {
                suggestion,
                datasetNumber,
                context
            });
            
            // Call the actual handler
            boundHandleSelected(event, suggestion, datasetNumber, context);
        };
        
        this.autocomplete.on("autocomplete:selected", debugHandleSelected);
        
        // Add direct click handler for federal trigger and back to local trigger
        $('.algolia-autocomplete').on('click', '.federal-search-trigger-item', (event) => {
            console.log('Direct click on federal trigger item detected');
            
            // Prevent default link behavior
            event.preventDefault();
            
            // Check if it's a federal trigger or back to local trigger
            const $target = $(event.currentTarget);
            const isFederalTrigger = $target.hasClass('federal-search-trigger-item') && !$target.hasClass('back-to-local-trigger');
            const isBackToLocalTrigger = $target.hasClass('back-to-local-trigger');
            const query = $target.data('query') || '';
            
            console.log('Click details:', {
                isFederalTrigger,
                isBackToLocalTrigger,
                query
            });
            
            if (isFederalTrigger) {
                console.log('Federal trigger clicked directly');
                
                // Update internal state
                this.searchMode = 'federal';
                
                // Call the onSwitchToFederal callback if it exists
                if (this.onSwitchToFederal) {
                    this.onSwitchToFederal(query);
                }
            } else if (isBackToLocalTrigger) {
                console.log('Back to local trigger clicked directly');
                
                // Update internal state
                this.searchMode = 'local';
                this.federalResults = [];
                this.isLoadingFederal = false;
                
                // Force a complete reset of the autocomplete instance
                if (this.autocomplete && this.autocomplete.autocomplete) {
                    const autocompleteInstance = this.autocomplete.autocomplete;
                    
                    // Close and clear the dropdown
                    autocompleteInstance.close();
                    autocompleteInstance.setVal('');
                    
                    // Force a refresh after a short delay
                    setTimeout(() => {
                        // Set the query back if needed
                        if (query) {
                            autocompleteInstance.setVal(query);
                        }
                        
                        // Force a search
                        const event = new Event('input', { bubbles: true });
                        const inputElement = /** @type {HTMLInputElement} */ (document.querySelector('#search_input_react'));
                        if (inputElement) {
                            inputElement.dispatchEvent(event);
                            inputElement.focus();
                        }
                    }, 200);
                }
                
                // Call the onSwitchToLocal callback if it exists
                if (this.onSwitchToLocal) {
                    this.onSwitchToLocal(query);
                }
            }
        });

        this.autocomplete.on(
            "autocomplete:shown",
            this.handleShown.bind(null, this.input)
        );

        if (enhancedSearchInput) {
            DocSearch.bindSearchBoxEvent();
        }

        // Ctrl/Cmd + K should focus the search bar, emulating the Algolia search UI
        document.addEventListener('keydown',  (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key == 'k') {
                this.input.focus();

                // By default, using Ctrl + K in Chrome will open the location bar, so disable this
                e.preventDefault();
            }
        });
    }

    /**
     * Cleans up the autocomplete instance and event listeners.
     * @function destroy
     * @returns {void}
     */
    destroy() {
        if (this.autocomplete) {
            console.log('Destroying autocomplete instance');
            this.autocomplete.autocomplete.destroy();
        }
        // Remove any other manually added event listeners if necessary
        // For example, the keydown listener for Ctrl+K
        // Note: This requires a reference to the listener function,
        // so we would need to store it during construction.
        // For now, we assume this is handled or not critical.
    }

    static injectSearchBox(input) {
        input.before(templates.searchBox);
        const newInput = input
            .prev()
            .prev()
            .find("input");
        input.remove();
        return newInput;
    }

    static bindSearchBoxEvent() {
        $('.searchbox [type="reset"]').on("click", function () {
            $("input#docsearch").focus();
            $(this).addClass("hide");
            // @ts-ignore
            autocomplete.autocomplete.setVal("");
        });

        $("input#docsearch").on("keyup", () => {
            const searchbox = /** @type {HTMLInputElement} */ (document.querySelector("input#docsearch"));
            const reset = document.querySelector('.searchbox [type="reset"]');
            if (reset) {
                reset.className = "searchbox__reset";
            }
            if (searchbox && searchbox.value.length === 0) {
                if (reset) {
                    reset.className += " hide";
                }
            }
        });
    }

    /**
     * Returns the matching input from a CSS selector, null if none matches
     * @function getInputFromSelector
     * @param  {string} selector CSS selector that matches the search
     * input of the page
     * @returns {any | null}
     */
    static getInputFromSelector(selector) {
        const input = $(selector).filter("input");
        return input.length ? $(input[0]) : null;
    }

    /**
     * Returns the `source` method to be passed to autocomplete.js. It will query
     * the Algolia index and call the callbacks with the formatted hits.
     * @function getAutocompleteSource
     * @param  {function} transformData An optional function to transform the hits
     * @param {function} queryHook An optional function to transform the query
     * @returns {function} Method to be passed as the `source` option of
     * autocomplete
     */
    getAutocompleteSource(transformData, queryHook) {
        return (query, callback) => {
            if (queryHook) {
                // eslint-disable-next-line no-param-reassign
                query = queryHook(query) || query;
            }
            console.log(`[getAutocompleteSource] Mode: ${this.searchMode}, Query: ${query}`);

            // Check if we're in federal search mode
            if (this.searchMode === 'federal') {
                console.log('[getAutocompleteSource] Federal mode detected.', { resultsCount: this.federalResults?.length, isLoading: this.isLoadingFederal });
                
                // Try to initialize federal search if needed
                if (this.isLoadingFederal) {
                    console.log('Federal search is still loading...');
                    callback([{
                        isFederalLoading: true,
                        isLocalResult: false,
                        isFederalTrigger: false,
                        isBackToLocalTrigger: false,
                        isFederalNoResults: false,
                        isFederalResult: false,
                        isSimpleCategoryHeader: false,
                        isCategoryHeader: true, // For styling as a prominent message
                        // ---
                        title: `Loading results for '${query}'...`,
                        query: query,
                        category: "Föderales Entwicklungsportal",
                        subcategory: " ",
                        text: "Bitte warten Sie, während wir das Föderale Entwicklungsportal durchsuchen...",
                        url: '#loading-federal-results',
                        isLvl0: true,
                        isLvl1: false,
                        isLvl2: false,
                        isSubCategoryHeader: false,
                        isTextOrSubcategoryNonEmpty: true,
                    }]);
                    return;
                }
                
                // Format federal results for display
                console.log('About to format federal results:', this.federalResults);
                // Assign to 'output' directly, as used in subsequent logic
                const output = this.formatFederalResults(this.federalResults, query);
                
                // Add a "Back to local search" trigger at the END
                if (query && query.trim() !== "") {
                    console.log('Adding back to local trigger to the end');
                    const backToLocalTrigger = {
                        isBackToLocalTrigger: true,
                        isLocalResult: false, // Added
                        isFederalTrigger: false,
                        isFederalLoading: false,
                        isFederalNoResults: false,
                        isFederalResult: false,
                        isCategoryHeader: false,
                        isSubCategoryHeader: false,
                        isSimpleCategoryHeader: false,
                        categoryName: "",

                        title: `Zurück zu lokalen Suchergebnissen für '${query}'`,
                        query: query,
                        category: "Search Options",
                        subcategory: " ",
                        text: "",
                        url: '#back-to-local-' + encodeURIComponent(query),
                        isLvl0: true,
                        isLvl1: false,
                        isLvl2: false,
                        isTextOrSubcategoryNonEmpty: true,
                        customItemClass: 'back-to-local-trigger-item',
                        _highlightResult: {
                            category: { value: "Search Options", matchLevel: "none" }
                        }
                    };
                    
                    // Simplified logic: always add the trigger if a query was made for FEP results.
                    // The 'output' array at this point will contain results from formatFederalResults
                    // (i.e., either a "no results" message, or a category header + items).
                    // The loading state (where 'output' might not be from formatFederalResults) is handled before this block.
                    output.push(backToLocalTrigger);
                }
                
                // Return federal results
                console.log('Returning formatted federal results to autocomplete:', output);
                if (output.length > 0) {
                    console.log('First item in output:', output[0]);
                }
                
                // Debug: Check if the template is correctly handling the results
                try {
                    if (output.length > 0) {
                        const template = Hogan.compile(templates.suggestion);
                        console.log('Template compiled successfully');
                        const renderedTemplate = template.render(output[0]); // Render first item for debug
                        console.log('First item rendered template:', renderedTemplate);
                    }
                } catch (error) {
                    console.error('Error rendering template:', error);
                }
                
                callback(output);
                console.log('Callback called with federal results');
                return;
            }

            // Default local search behavior
            this.client.search(query).then(hits => {
                if (
                    this.queryDataCallback &&
                    typeof this.queryDataCallback == "function"
                ) {
                    this.queryDataCallback(hits);
                }
                if (transformData) {
                    hits = transformData(hits) || hits;
                }
                let formattedHits = DocSearch.formatHits(hits);

                // Add our custom federal search trigger if there's a query
                if (query && query.trim() !== "") {
                    const federalTrigger = {
                        isFederalTrigger: true,
                        isLocalResult: false, // Added
                        isBackToLocalTrigger: false,
                        isFederalLoading: false,
                        isFederalNoResults: false,
                        isFederalResult: false,
                        isSimpleCategoryHeader: false,
                        isCategoryHeader: false,
                        isSubCategoryHeader: false,
                        title: `Suche '${query}' im Föderalen Entwicklungsportal`,
                        query: query,
                        category: " ",
                        subcategory: " ",
                        text: null,
                        url: '#federal-search-trigger-' + encodeURIComponent(query),
                        isLvl0: false,
                        isLvl1: false,
                        isLvl2: false,
                        isTextOrSubcategoryNonEmpty: true,
                    };
                    // Add as the last item, or strategically if templates.js groups by category
                    formattedHits.push(federalTrigger);
                }
                callback(formattedHits);
            });
        };
    }

    // New method to format federal search results in a way compatible with the template
    formatFederalResults(federalResults, query) {
        console.log('Formatting federal results for query:', query, federalResults);
        const output = [];

        if (!federalResults || !Array.isArray(federalResults) || federalResults.length === 0) {
            console.log('No federal results to format, returning "no results" message.');
            output.push({
                isFederalNoResults: true,
                isLocalResult: false,
                isFederalResult: false,
                isCategoryHeader: true,
                isSimpleCategoryHeader: false,
                isFederalTrigger: false,
                isBackToLocalTrigger: false,
                isFederalLoading: false,
                title: `Keine Ergebnisse im Föderalen Entwicklungsportal für '${query}'`,
                query: query,
                category: "Föderales Entwicklungsportal",
                subcategory: " ",
                text: "Versuchen Sie einen anderen Suchbegriff oder kehren Sie zur lokalen Suche zurück.",
                url: '#no-federal-results',
                isLvl0: true,
                isLvl1: false,
                isLvl2: false,
                isSubCategoryHeader: false,
                isTextOrSubcategoryNonEmpty: true,
            });
            return output;
        }

        // Add a proper category header for "Föderales Entwicklungsportal"
        console.log('Adding "Föderales Entwicklungsportal" category header.');
        output.push({
            isSimpleCategoryHeader: false,
            isLocalResult: false,
            isFederalTrigger: false,
            isBackToLocalTrigger: false,
            isFederalLoading: false,
            isFederalNoResults: false,
            isFederalResult: false,
            isCategoryHeader: true,
            isSubCategoryHeader: false,
            title: "",
            category: "Föderales Entwicklungsportal",
            subcategory: "",
            url: "#",
            isLvl0: true,
            isLvl1: false,
            isLvl2: false,
            isTextOrSubcategoryNonEmpty: true,
            _highlightResult: {
                category: { value: "Föderales Entwicklungsportal", matchLevel: "none" }
            }
        });

        // Extract items from Fuse.js results if needed
        const items = federalResults.map(result => {
            // Check if this is a Fuse.js result with an 'item' property
            return result.item || result;
        });

        // Format each actual federal result item - ensure the same structure as local results
        items.forEach((item, index) => {
            console.log(`Formatting FEP item ${index}:`, item);

            let resultUrl = '#';
            if (item.link) {
                resultUrl = item.link.startsWith('http') ? item.link : `https://docs.fitko.de${item.link}`;
            }
            
            // Process the description text to handle Markdown formatting
            const descriptionText = item.shortDescription || item.description || "";
            
            // Process Markdown formatting
            let renderedDescription = "";
            
            try {
                // First convert Markdown to HTML using marked
                const rawHtml = /** @type {string} */ (marked.parse(descriptionText, {
                    breaks: true,
                    gfm: true,
                    async: false
                }));
                
                // Then modify the HTML to add onclick handlers to links
                renderedDescription = rawHtml.replace(
                    /<a\s+href="([^"]+)"([^>]*)>/g,
                    '<a href="$1" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation(); window.open(\'$1\', \'_blank\'); return false;" $2>'
                );
            } catch (error) {
                console.error("Error rendering Markdown:", error);
                
                // Fallback to simple regex replacement if marked fails
                let processedText = descriptionText;
                
                // Links: [text](url) -> <a href="url">text</a> with onclick handler
                processedText = processedText.replace(
                    /\[([^\]]+)\]\(([^)]+)\)/g,
                    '<a href="$2" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation(); window.open(\'$2\', \'_blank\'); return false;">$1</a>'
                );
                
                // Bold: **text** or __text__ -> <strong>text</strong
                processedText = processedText.replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>');
                
                // Italic: *text* or _text_ -> <em>text</em>
                processedText = processedText.replace(/(\*|_)(.*?)\1/g, '<em>$2</em>');
                
                renderedDescription = processedText;
            }

            // Translate resource types to German
            let subcategory = "Ressource"; // Default
            if (item.typeKey) {
                switch(item.typeKey) {
                    case "resource":
                        subcategory = "Ressource";
                        break;
                    case "fit-standard":
                        subcategory = "FIT-Standard";
                        break;
                    default:
                        subcategory = item.typeKey;
                }
            }
            
            const formattedItem = {
                isFederalResult: true,
                isLocalResult: false,
                isSimpleCategoryHeader: false,
                isCategoryHeader: false,
                isSubCategoryHeader: false,
                title: item.name || item.title || "Untitled",
                text: renderedDescription,
                url: resultUrl,
                category: "Föderales Entwicklungsportal",
                subcategory: subcategory,
                isLvl0: false,
                isLvl1: true,
                isLvl2: false,
                isTextOrSubcategoryNonEmpty: true,
                isFederalTrigger: false,
                isBackToLocalTrigger: false,
                isFederalLoading: false,
                isFederalNoResults: false,
                _highlightResult: {
                    title: { value: item.name || item.title || "Untitled", matchLevel: "none" },
                    text: { value: renderedDescription, matchLevel: "none" },
                    subcategory: { value: subcategory, matchLevel: "none" },
                    category: { value: "Föderales Entwicklungsportal", matchLevel: "none" }
                }
            };
            output.push(formattedItem);
            console.log(`Formatted FEP item ${index}:`, formattedItem);
        });
        
        console.log('All formatted federal output (header + items):', output);
        return output;
    }

    // Given a list of hits returned by the API, will reformat them to be used in
    // a Hogan template
    static formatHits(receivedHits) {
        const clonedHits = utils.deepClone(receivedHits);
        const hits = clonedHits.map(hit => {
            if (hit._highlightResult) {
                // eslint-disable-next-line no-param-reassign
                hit._highlightResult = utils.mergeKeyWithParent(
                    hit._highlightResult,
                    "hierarchy"
                );
            }
            return utils.mergeKeyWithParent(hit, "hierarchy");
        });

        // Group hits by category / subcategory
        let groupedHits = utils.groupBy(hits, "lvl0");
        // @ts-ignore
        $.each(groupedHits, (level, collection) => {
            const groupedHitsByLvl1 = utils.groupBy(collection, "lvl1");
            const flattenedHits = utils.flattenAndFlagFirst(
                groupedHitsByLvl1,
                "isSubCategoryHeader"
            );
            groupedHits[level] = flattenedHits;
        });
        groupedHits = utils.flattenAndFlagFirst(groupedHits, "isCategoryHeader");

        // Translate hits into smaller objects to be send to the template
        return groupedHits.map(hit => {
            const url = DocSearch.formatURL(hit);
            const category = utils.getHighlightedValue(hit, "lvl0");
            const subcategory = utils.getHighlightedValue(hit, "lvl1") || category;
            // Simplify the title to avoid HTML rendering issues
            let displayTitle = "";
            if (hit.lvl2) {
                displayTitle = utils.stripHtml(hit.lvl2);
            } else if (hit.lvl1) {
                displayTitle = utils.stripHtml(hit.lvl1);
            } else if (hit.lvl0) {
                displayTitle = utils.stripHtml(hit.lvl0);
            }
            const text = utils.getSnippetedValue(hit, "content");
            const isTextOrSubcategoryNonEmpty =
                (subcategory && subcategory !== "") ||
                (displayTitle && displayTitle !== "");
            const isLvl1EmptyOrDuplicate =
                !subcategory || subcategory === "" || subcategory === category;
            const isLvl2 =
                displayTitle && displayTitle !== "" && displayTitle !== subcategory;
            const isLvl1 =
                !isLvl2 &&
                (subcategory && subcategory !== "" && subcategory !== category);
            const isLvl0 = !isLvl1 && !isLvl2;
            const version = hit.version;

            return {
                isLocalResult: true, // New flag for local results
                isLvl0,
                isLvl1,
                isLvl2,
                isLvl1EmptyOrDuplicate,
                isCategoryHeader: hit.isCategoryHeader,
                isSubCategoryHeader: hit.isSubCategoryHeader,
                isTextOrSubcategoryNonEmpty,
                category,
                subcategory,
                title: displayTitle,
                text,
                url,
                version,
                // Ensure other specific flags are false
                isFederalTrigger: false,
                isBackToLocalTrigger: false,
                isFederalLoading: false,
                isFederalNoResults: false,
                isFederalResult: false,
                isSimpleCategoryHeader: false,
            };
        });
    }

    static formatURL(hit) {
        const { url, anchor } = hit;
        if (url) {
            const containsAnchor = url.indexOf("#") !== -1;
            if (containsAnchor) return url;
            else if (anchor) return `${hit.url}#${hit.anchor}`;
            return url;
        } else if (anchor) return `#${hit.anchor}`;
        /* eslint-disable */
        console.warn("no anchor nor url for : ", JSON.stringify(hit));
        /* eslint-enable */
        return null;
    }

    static getEmptyTemplate() {
        return args => Hogan.compile(templates.empty).render(args);
    }

    static getSuggestionTemplate(isSimpleLayout) {
        const stringTemplate = isSimpleLayout
            ? templates.suggestionSimple
            : templates.suggestion;
        const template = Hogan.compile(stringTemplate);
        return suggestion => template.render(suggestion);
    }

    handleSelected(input, event, suggestion, datasetNumber, context = {}) {
        console.log('handleSelected called with suggestion:', suggestion);
        console.log('this.searchMode before:', this.searchMode);
        console.log('this.onSwitchToLocal available:', !!this.onSwitchToLocal);
        
        // Handle "Back to local search" trigger
        if (suggestion.isBackToLocalTrigger && this.onSwitchToLocal) {
            console.log('Back to local search trigger clicked');
            event.preventDefault();
            
            // Keep the current query in the input field
            const currentQuery = suggestion.query || '';
            if (currentQuery) {
                input.setVal(currentQuery);
            }
            
            // Update internal state
            this.searchMode = 'local';
            this.federalResults = []; // Clear federal results
            console.log('this.searchMode after update:', this.searchMode);
            
            // Call the callback to update state in index.jsx
            this.onSwitchToLocal(currentQuery);
            console.log('onSwitchToLocal callback called');
            
            // Force refresh of the dropdown with local results
            setTimeout(() => {
                // This will trigger a new search with the current query
                const currentVal = input.getVal();
                input.setVal('');
                input.setVal(currentVal);
                
                // Force the dropdown to stay open
                if (input.autocomplete && typeof input.autocomplete.open === 'function') {
                    input.autocomplete.open();
                }
            }, 50);
            
            return;
        }

        // Handle federal trigger
        if (suggestion.isFederalTrigger && suggestion.query) {
            console.log('Federal trigger clicked in handleSelected');
            event.preventDefault();
            
            // The main handling is in index.jsx, but we'll also update our internal state
            this.searchMode = 'federal';
            
            // Call the onSwitchToFederal callback if it exists
            if (this.onSwitchToFederal) {
                console.log('Calling onSwitchToFederal with query:', suggestion.query);
                this.onSwitchToFederal(suggestion.query);
            } else {
                console.warn('onSwitchToFederal callback not available');
            }
            
            return;
        }
        
        // Handle federal results
        if (suggestion.isFederalResult) {
            console.log('Federal result clicked:', suggestion);
            event.preventDefault();
            
            // For federal results, we want to open in a new tab
            if (suggestion.url && suggestion.url !== '#') {
                console.log('Opening federal result URL in new tab:', suggestion.url);
                window.open(suggestion.url, '_blank');
            } else {
                console.warn('Federal result has no valid URL:', suggestion);
            }
            
            return;
        }

        // Do nothing if click on the suggestion, as it's already a <a href>, the
        // browser will take care of it. This allow Ctrl-Clicking on results and not
        // having the main window being redirected as well
        if (context.selectionMethod === "click") {
            return;
        }

        input.setVal("");
        window.location.assign(suggestion.url);
    }

    handleShown(input) {
        const middleOfInput = input.offset().left + input.width() / 2;
        let middleOfWindow = $(document).width() / 2;

        if (isNaN(middleOfWindow)) {
            middleOfWindow = 900;
        }

        const alignClass =
            middleOfInput - middleOfWindow >= 0
                ? "algolia-autocomplete-right"
                : "algolia-autocomplete-left";
        const otherAlignClass =
            middleOfInput - middleOfWindow < 0
                ? "algolia-autocomplete-right"
                : "algolia-autocomplete-left";
        const autocompleteWrapper = $(".algolia-autocomplete");
        if (!autocompleteWrapper.hasClass(alignClass)) {
            autocompleteWrapper.addClass(alignClass);
        }

        if (autocompleteWrapper.hasClass(otherAlignClass)) {
            autocompleteWrapper.removeClass(otherAlignClass);
        }
    }
}

export default DocSearch;