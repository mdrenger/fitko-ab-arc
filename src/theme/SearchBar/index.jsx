import React, { useRef, useCallback, useState, useEffect } from "react";
import clsx from "clsx";
import { useHistory } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { usePluginData } from '@docusaurus/useGlobalData';
import useIsBrowser from "@docusaurus/useIsBrowser";
import { HighlightSearchResults } from "./HighlightSearchResults";
import "./SearchBar.scss"; // Import our custom SCSS file
import {
  searchFederal,
  // getFederalResultUrl, // We'll handle click in template or federal source
  // FederalSearchResult, // Already imported in DocSearch.js if needed there
} from "./federalSearch"; // Assuming federalSearch.js is in the same directory
// We'll need a ref to the DocSearch instance to call methods on it
let docsearchInstance = null;

// Add console log to check if this component is being loaded
console.log("Custom SearchBar component is being loaded!");

const Search = props => {
  const initialized = useRef(false);
  const searchBarRef = useRef(null); // For the input element
  const [indexReady, setIndexReady] = useState(false);
  const history = useHistory();
  const { siteConfig = {} } = useDocusaurusContext(); // Get siteConfig from context

  // New state for managing search mode and federal results
  const [searchMode, setSearchMode] = useState('local'); // 'local' or 'federal'
  const [currentFederalQuery, setCurrentFederalQuery] = useState('');
  const [federalResults, setFederalResults] = useState([]);
  const [isLoadingFederal, setIsLoadingFederal] = useState(false);
  
  const pluginConfigArray = (siteConfig.plugins || []).find(plugin => Array.isArray(plugin) && typeof plugin[0] === "string" && plugin[0].includes("docusaurus-lunr-search"));
  const pluginConfigOptions = Array.isArray(pluginConfigArray) ? pluginConfigArray[1] : {}; // Get plugin options if available
  const isBrowser = useIsBrowser();
  const { baseUrl = "" } = siteConfig; // Default to empty string
  const assetUrl = pluginConfigOptions?.assetUrl || baseUrl;
  const initAlgolia = (searchDocs, searchIndex, DocSearch, options) => {
    // Store the instance
    docsearchInstance = new DocSearch({
      searchDocs,
      searchIndex,
      baseUrl,
      inputSelector: "#search_input_react",
      handleSelected: (_input, _event, suggestion) => {
        console.log('index.jsx handleSelected triggered with suggestion:', suggestion);

        // Add guard clause to prevent errors with undefined suggestions
        if (!suggestion) {
          console.log('index.jsx handleSelected: Suggestion is undefined, skipping processing');
          if (_event) _event.preventDefault();
          return;
        }

        // If it's a federal trigger or back-to-local trigger,
        // their specific logic is (or should be) handled by the direct click handlers
        // or the more specific logic within DocSearch.js's handleSelected.
        // This function (passed from index.jsx to DocSearch constructor) should NOT
        // process them as standard navigation events.
        if (suggestion.isFederalTrigger || suggestion.isBackToLocalTrigger) {
          console.log('index.jsx handleSelected: Detected special trigger, stopping further processing here.', suggestion);
          if (_event) _event.preventDefault(); // Prevent default actions like navigation for these dummy URLs
          // Potentially clear input ONLY if it's NOT a switch that should preserve query
          // For federal trigger, query should be preserved by onSwitchToFederal.
          // For back-to-local, query is also preserved.
          // So, generally, don't clear _input.setVal('') here for these triggers.
          return;
        }

        // Original handleSelected logic for actual local search results
        console.log('index.jsx handleSelected: Processing as local result navigation.');
        const url = suggestion.url || "/";
        // const a = document.createElement("a"); // Not strictly needed for history.push
        // a.href = url;
        _input.setVal(''); // Clear input after selecting a local result
        _event.target.blur(); // Blur input

        let wordToHighlight = '';
        if (options.highlightResult) {
          try {
            const matchedLine = suggestion.text || suggestion.subcategory || suggestion.title;
            const matchedWordResult = matchedLine.match(new RegExp('<span.+span>\\w*', 'g'));
            if (matchedWordResult && matchedWordResult.length > 0) {
              const tempDoc = document.createElement('div');
              tempDoc.innerHTML = matchedWordResult[0];
              wordToHighlight = tempDoc.textContent || ''; // Handle null case
            }
          } catch (e) { console.error("Error extracting highlight:", e); }
        }
        history.push(url, { highlightState: { wordToHighlight } });
      },
      maxHits: options.maxHits,
      // Pass current searchMode and federal data to DocSearch constructor
      // This requires modifying DocSearch.js to accept and use these
      searchMode: searchMode,
      currentFederalQuery: currentFederalQuery,
      federalResults: federalResults,
      isLoadingFederal: isLoadingFederal,
      // Add callbacks for switching between search modes
      onSwitchToLocal: (currentQuery) => { // Callback to switch back to local search
        console.log('Switching back to local search mode with query:', currentQuery);
        
        // Update React state
        setSearchMode('local');
        setFederalResults([]); // Clear federal results
        
        // Directly update the DocSearch instance's searchMode property
        if (docsearchInstance) {
          console.log('Updating DocSearch instance searchMode to local');
          docsearchInstance.searchMode = 'local';
          docsearchInstance.federalResults = []; // Clear federal results in DocSearch instance
          docsearchInstance.isLoadingFederal = false;
          console.log('DocSearch instance searchMode is now:', docsearchInstance.searchMode);
        } else {
          console.log('docsearchInstance not available, cannot update searchMode');
        }
        
        // Force refresh of the dropdown with local results
        if (docsearchInstance && docsearchInstance.autocomplete && docsearchInstance.autocomplete.autocomplete) {
          // This will trigger a new search with the current query
          const autocompleteInstance = docsearchInstance.autocomplete.autocomplete;
          
          // Only reset if we have a query to preserve
          // Always refresh the search, even if query is empty
          console.log('Refreshing search with query:', currentQuery);
          
          // First completely reset the autocomplete state
          autocompleteInstance.close();
          autocompleteInstance.setVal('');
          
          // Force a complete reset of the DocSearch instance
          if (docsearchInstance) {
            docsearchInstance.searchMode = 'local';
            docsearchInstance.federalResults = [];
            docsearchInstance.isLoadingFederal = false;
          }
          
          // Then set it back to the query (if any) after a short delay
          setTimeout(() => {
            if (currentQuery) {
              autocompleteInstance.setVal(currentQuery);
            }
            /* reopen dropdown and trigger local search */
            if (typeof autocompleteInstance.open === 'function') {
              autocompleteInstance.open();
            }
          }, 150);
        }
      },
      onSwitchToFederal: (query) => { // Callback to switch to federal search
      console.log('Switching to federal search mode with query:', query);
      
      // Update React state
      setSearchMode('federal');
      setCurrentFederalQuery(query); // This should be the query from the input
      setIsLoadingFederal(true);
      setFederalResults([]); // Clear previous federal results
      
      // Ensure the input field retains the query
      if (docsearchInstance && docsearchInstance.autocomplete && docsearchInstance.autocomplete.autocomplete) {
          const inputInstance = docsearchInstance.autocomplete.autocomplete;
          if (inputInstance.getVal() !== query) {
              console.log(`Input value "${inputInstance.getVal()}" differs from query "${query}". Setting input to query.`);
              inputInstance.setVal(query);
          }
      }
      
      // Directly update the DocSearch instance's searchMode property
      if (docsearchInstance) {
        console.log('Updating DocSearch instance searchMode to federal');
        docsearchInstance.searchMode = 'federal';
        docsearchInstance.currentFederalQuery = query; // Ensure DocSearch instance also knows the query
        console.log('DocSearch instance searchMode is now:', docsearchInstance.searchMode);
      } else {
        console.log('docsearchInstance not available, cannot update searchMode');
      }
      
      // Perform the federal search
      searchFederal(query)
        .then(results => {
          console.log('Federal search results received:', results);
          setFederalResults(results); // Update React state with new results
          console.log('Federal results state updated');
          
          // Directly update the DocSearch instance's federalResults property
          if (docsearchInstance) {
            console.log('Updating DocSearch instance federalResults');
            docsearchInstance.federalResults = results;
            console.log('DocSearch instance federalResults is now:', docsearchInstance.federalResults);
          } else {
            console.log('docsearchInstance not available, cannot update federalResults');
          }
        })
        .catch(err => {
          console.error("Error fetching federal results:", err);
          setFederalResults([]); // Clear on error
          if (docsearchInstance) {
              docsearchInstance.federalResults = [];
          }
        })
        .finally(() => {
          console.log('Federal search completed');
          setIsLoadingFederal(false); // Update loading state
          console.log('isLoadingFederal set to false');
          
          // Refresh autocomplete sources to display new federal results
          if (docsearchInstance && docsearchInstance.autocomplete && docsearchInstance.autocomplete.autocomplete) {
            const autocompleteInstance = docsearchInstance.autocomplete.autocomplete;
            const currentQueryInInput = autocompleteInstance.getVal();
            
            console.log(`Refreshing autocomplete. Current input value: "${currentQueryInInput}". Original query for FEP: "${query}"`);

            // We need to trigger a re-evaluation of sources.
            // Setting the value to itself (if it's correct) or the intended query should do this.
            // Avoid clearing if not necessary.
            if (currentQueryInInput !== query) {
              console.warn(`Input query "${currentQueryInInput}" changed during FEP switch. Forcing to "${query}"`);
              autocompleteInstance.setVal(query); // Ensure input has the correct query
            } else {
               // If query is already correct, just trigger refresh
               // This is a bit of a hack for autocomplete.js to refresh
              autocompleteInstance.setVal(' '); // Temporarily change to trigger update
              autocompleteInstance.setVal(query); // Set it back
            }
            
            // Ensure dropdown opens if it was closed
            if (typeof autocompleteInstance.open === 'function') {
              console.log('Opening autocomplete dropdown.');
              autocompleteInstance.open();
            }
            console.log('Autocomplete sources refreshed attempt.');
            
            // Debug: Check the searchMode in DocSearch instance
            if (docsearchInstance.searchMode) {
              console.log('DocSearch instance searchMode after refresh:', docsearchInstance.searchMode);
            }
          } else {
            console.log('Could not refresh autocomplete sources - docsearchInstance not available');
          }
        });
      }
    });
  };

  const pluginData = usePluginData('docusaurus-lunr-search'); // Get plugin data
  const getSearchDoc = () =>
    process.env.NODE_ENV === "production" && pluginData && pluginData.fileNames && pluginData.fileNames.searchDoc
      ? fetch(`${assetUrl}${pluginData.fileNames.searchDoc}`).then((content) => content.json())
      : Promise.resolve({ searchDocs: [], options: {} }); // Ensure a default structure

  const getLunrIndex = () =>
    process.env.NODE_ENV === "production" && pluginData && pluginData.fileNames && pluginData.fileNames.lunrIndex
      ? fetch(`${assetUrl}${pluginData.fileNames.lunrIndex}`).then((content) => content.json())
      : Promise.resolve([]); // Lunr index can be an array or object, resolve to empty array for safety

  const loadAlgolia = () => {
    if (!initialized.current) {
      Promise.all([
        getSearchDoc(),
        getLunrIndex(),
        import("./DocSearch"),
        import("./algolia.css")
      ]).then(([searchDocFile, lunrIndexData, DocSearchModule]) => {
        const DocSearch = DocSearchModule.default || DocSearchModule; // Handle if default export is nested or direct
        const searchDocFileData = searchDocFile || { searchDocs: [], options: {} }; // Provide default for searchDocFile
        const { searchDocs, options } = searchDocFileData;
        if (!searchDocs || searchDocs.length === 0) {
          console.warn("No search documents found after loading.");
          return;
        }
        initAlgolia(searchDocs, lunrIndexData, DocSearch, options); // Use lunrIndexData
        setIndexReady(true);
      }).catch(err => console.error("Error loading DocSearch dependencies:", err));
      initialized.current = true;
    }
  };

  const toggleSearchIconClick = useCallback(
    (e) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        searchBarRef.current.focus();
      }
      if (props.handleSearchBarToggle) { // Check if prop exists
         props.handleSearchBarToggle(!props.isSearchBarExpanded);
      }
    },
    // Add all dependencies used in the callback
    [searchBarRef, props.handleSearchBarToggle, props.isSearchBarExpanded]
  );

  let placeholder
  if (isBrowser) {
    loadAlgolia();
    placeholder = window.navigator.platform.startsWith("Mac") ?
      'Suche ⌘+K' : 'Suche Ctrl+K'
  }

  // auto focus search bar on page load
  useEffect(() => {
    if (props.autoFocus && indexReady && searchBarRef.current) {
      searchBarRef.current.focus();
    }
  }, [props.autoFocus, indexReady, searchBarRef]); // Add all dependencies

  // Add event listener for the custom "backToLocalSearch" event
  useEffect(() => {
    const handleBackToLocalSearch = (event) => {
      console.log('Caught backToLocalSearch event with query:', event.detail.query);
      if (docsearchInstance) {
        // Call the onSwitchToLocal callback
        if (docsearchInstance.onSwitchToLocal) {
          docsearchInstance.onSwitchToLocal(event.detail.query);
        }
      }
    };

    // Add event listener
    document.addEventListener('backToLocalSearch', handleBackToLocalSearch);

    // Clean up
    return () => {
      document.removeEventListener('backToLocalSearch', handleBackToLocalSearch);
    };
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="navbar__search" key="search-box">
      <span
        aria-label="Suchleiste erweitern"
        role="button"
        className={clsx("search-icon", {
          "search-icon-hidden": props.isSearchBarExpanded
        })}
        onClick={toggleSearchIconClick}
        onKeyDown={toggleSearchIconClick}
        tabIndex={0}
      />
      <input
        id="search_input_react"
        type="search"
        placeholder={indexReady ? placeholder : 'Wird geladen...'}
        aria-label="Suche"
        className={clsx(
          "navbar__search-input",
          { "search-bar-expanded": props.isSearchBarExpanded },
          { "search-bar": !props.isSearchBarExpanded }
        )}
        onClick={loadAlgolia}
        onMouseOver={loadAlgolia}
        onFocus={toggleSearchIconClick}
        onBlur={toggleSearchIconClick}
        ref={searchBarRef}
        disabled={!indexReady}
      />
      <HighlightSearchResults />
    </div>
  );
};

export default Search;
