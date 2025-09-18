import React, { useRef, useCallback, useState, useEffect } from "react";
import clsx from "clsx";
import { useHistory } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { usePluginData } from '@docusaurus/useGlobalData';
import useIsBrowser from "@docusaurus/useIsBrowser";
import useBaseUrl from '@docusaurus/useBaseUrl';
import { HighlightSearchResults } from "./HighlightSearchResults";
import "./SearchBar.scss"; // Import our custom SCSS file
import {
  searchFederal,
  initializeFederalSearch,
  LOCAL_FEDERAL_DATA_PATH,
  setFederalPortalDomain,
} from "./federalSearch"; // Assuming federalSearch.js is in the same directory

let docsearchInstance = null;

const initAlgolia = ({
  searchDocs,
  searchIndex,
  DocSearch,
  options,
  history,
  searchMode,
  currentFederalQuery,
  federalResults,
  isLoadingFederal,
  setSearchMode,
  setCurrentFederalQuery,
  setFederalResults,
  setIsLoadingFederal,
  baseUrl,
}) => {
  if (docsearchInstance) {
    docsearchInstance.destroy();
  }

  docsearchInstance = new DocSearch({
    searchDocs,
    searchIndex,
    inputSelector: "#search_input_react",
    handleSelected: (_input, _event, suggestion) => {
      if (!suggestion || suggestion.isFederalTrigger || suggestion.isBackToLocalTrigger) return;
      
      const url = suggestion.url || "/";
      _input.setVal('');
      _event.target.blur();

      // Handle federal search results
      if (suggestion.isFederalResult) {
        window.open(url, '_blank', 'noopener,noreferrer');
        return;
      }

      // Handle local search results
      let wordToHighlight = '';
      if (options.highlightResult) {
        try {
          const matchedLine = suggestion.text || suggestion.subcategory || suggestion.title;
          const matchedWordResult = matchedLine.match(new RegExp('<span.+span>\\w*', 'g'));
          if (matchedWordResult?.length > 0) {
            const tempDoc = document.createElement('div');
            tempDoc.innerHTML = matchedWordResult[0];
            wordToHighlight = tempDoc.textContent || '';
          }
        } catch (e) { /* Error extracting highlight */ }
      }
      history.push(url, { highlightState: { wordToHighlight } });
    },
    maxHits: options.maxHits,
    searchMode,
    currentFederalQuery,
    federalResults,
    isLoadingFederal,
    onSwitchToLocal: (currentQuery) => {
      setSearchMode('local');
      setCurrentFederalQuery(currentQuery);
    },
    onSwitchToFederal: (query) => {
      setSearchMode('federal');
      setCurrentFederalQuery(query);
      setIsLoadingFederal(true);
      searchFederal(query)
        .then(results => {
          setFederalResults(results);
        })
        .catch(() => setFederalResults([]))
        .finally(() => setIsLoadingFederal(false));
    },
    onFederalQueryChange: (query) => {
      setCurrentFederalQuery(query);
    }
  });
};

const Search = props => {
  /** @type {React.RefObject<HTMLInputElement>} */
  const searchBarRef = useRef(null);
  const [indexReady, setIndexReady] = useState(false);
  const history = useHistory();
  const { siteConfig } = useDocusaurusContext();
  const { baseUrl } = siteConfig;
  const [searchMode, setSearchMode] = useState('local');
  const [currentFederalQuery, setCurrentFederalQuery] = useState('');
  // @ts-ignore
  const [federalResults, setFederalResults] = useState([]);
  const [isLoadingFederal, setIsLoadingFederal] = useState(false);
  const searchData = useRef(null);
  const pluginData = usePluginData('docusaurus-lunr-search');
  const isBrowser = useIsBrowser();
  const federalDataUrl = useBaseUrl(LOCAL_FEDERAL_DATA_PATH);
  // Effect to pre-load federal search data
  useEffect(() => {
    if (isBrowser) {
      // Set the federal portal domain from the site configuration
      const plausibleDomain = String(siteConfig?.customFields?.plausibleDomain || 'docs.fitko.de');
      setFederalPortalDomain(plausibleDomain);
      
      initializeFederalSearch(federalDataUrl);
    }
  }, [isBrowser, federalDataUrl, siteConfig]);

  useEffect(() => {
    if (!indexReady) return;
    
    // Only recreate the DocSearch instance when essential properties change
    // Don't recreate when federalResults or isLoadingFederal change
    initAlgolia({
      .../** @type {any} */ (searchData.current),
      history,
      searchMode,
      currentFederalQuery,
      federalResults,
      isLoadingFederal,
      setSearchMode,
      setCurrentFederalQuery,
      setFederalResults,
      setIsLoadingFederal,
    });

    setTimeout(() => {
      const inputElement = document.getElementById('search_input_react');
      if (inputElement && docsearchInstance?.autocomplete) {
        docsearchInstance.autocomplete.autocomplete.setVal(currentFederalQuery);
        if (currentFederalQuery) {
          docsearchInstance.autocomplete.autocomplete.open();
        }
      }
    }, 100);

  }, [indexReady, searchMode]); // Removed federalResults and isLoadingFederal from dependencies

  // Effect to handle federal search when query changes
  useEffect(() => {
    if (!indexReady || searchMode !== 'federal' || !currentFederalQuery.trim()) return;
    
    // Only perform search if the query has changed and we're not already loading
    if (!isLoadingFederal) {
      setIsLoadingFederal(true);
      searchFederal(currentFederalQuery)
        .then(results => {
          // @ts-ignore
          setFederalResults(results);
        })
        .catch(() => {
          // @ts-ignore
          setFederalResults([]);
        })
        .finally(() => setIsLoadingFederal(false));
    }
  }, [currentFederalQuery, searchMode]); // Trigger when currentFederalQuery changes

  // Effect to update DocSearch instance with new federal results
  useEffect(() => {
    if (searchMode === 'federal' && docsearchInstance) {
      // Update the DocSearch instance's internal state with new results
      docsearchInstance.federalResults = federalResults;
      docsearchInstance.isLoadingFederal = isLoadingFederal;
      docsearchInstance.currentFederalQuery = currentFederalQuery;
      
      // Trigger a refresh of the dropdown if it's open
      const inputElement = document.getElementById('search_input_react');
      if (inputElement && docsearchInstance?.autocomplete?.autocomplete) {
        // Get current value and refresh the dropdown
        // @ts-ignore
        const currentValue = inputElement.value;
        if (currentValue) {
          // Trigger a new search to refresh the results
          setTimeout(() => {
            if (docsearchInstance?.autocomplete?.autocomplete) {
              docsearchInstance.autocomplete.autocomplete.open();
            }
          }, 10);
        }
      }
    }
  }, [federalResults, isLoadingFederal, currentFederalQuery, searchMode]);

  const loadInitialData = useCallback(() => {
    if (indexReady || !isBrowser) return;

    const pluginConfigArray = (siteConfig?.plugins || []).find(p => Array.isArray(p) && typeof p[0] === 'string' && p[0].includes("docusaurus-lunr-search"));
    const pluginConfigOptions = Array.isArray(pluginConfigArray) ? pluginConfigArray[1] : {};
    const assetUrl = pluginConfigOptions?.assetUrl || baseUrl;

    const getSearchDoc = () =>
      // @ts-ignore
      process.env.NODE_ENV === "production" && pluginData?.fileNames?.searchDoc
        // @ts-ignore
        ? fetch(`${assetUrl}${pluginData?.fileNames?.searchDoc}`).then(res => res.json())
        : Promise.resolve({ searchDocs: [], options: {} });

    const getLunrIndex = () =>
      // @ts-ignore
      process.env.NODE_ENV === "production" && pluginData?.fileNames?.lunrIndex
        // @ts-ignore
        ? fetch(`${assetUrl}${pluginData?.fileNames?.lunrIndex}`).then(res => res.json())
        : Promise.resolve([]);

    Promise.all([
      getSearchDoc(),
      getLunrIndex(),
      import("./DocSearch"),
      import("./algolia.css")
    ]).then(([searchDocFile, lunrIndexData, DocSearchModule]) => {
      const DocSearch = DocSearchModule.default || DocSearchModule;
      const { searchDocs, options } = searchDocFile || { searchDocs: [], options: {} };
      if (!searchDocs || searchDocs.length === 0) return;
      
      // @ts-ignore
      searchData.current = { searchDocs, searchIndex: lunrIndexData, DocSearch, options };
      setIndexReady(true);
    }).catch(err => { /* Error loading DocSearch dependencies */ });
  }, [indexReady, isBrowser, siteConfig, pluginData, baseUrl]);

  const toggleSearchIconClick = useCallback(
    (e) => {
      const target = /** @type {Node} */ (e.target);
      if (searchBarRef.current && !searchBarRef.current.contains(target)) {
        searchBarRef.current.focus();
      }
      if (props.handleSearchBarToggle) {
         props.handleSearchBarToggle(!props.isSearchBarExpanded);
      }
    },
    [props.handleSearchBarToggle, props.isSearchBarExpanded, searchBarRef]
  );

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  let placeholder = 'Loading...';
  if (indexReady) {
    placeholder = window.navigator.platform.startsWith("Mac") ? 'Suche ⌘+K' : 'Suche Ctrl+K';
  }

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
        placeholder={placeholder}
        aria-label="Suche"
        className={clsx(
          "navbar__search-input",
          { "search-bar-expanded": props.isSearchBarExpanded },
          { "search-bar": !props.isSearchBarExpanded }
        )}
        onClick={loadInitialData}
        onMouseOver={loadInitialData}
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
