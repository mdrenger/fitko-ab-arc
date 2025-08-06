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
        } catch (e) { console.error("Error extracting highlight:", e); }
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
  const [federalResults, setFederalResults] = useState([]);
  const [isLoadingFederal, setIsLoadingFederal] = useState(false);
  const searchData = useRef(null);
  const pluginData = usePluginData('docusaurus-lunr-search');
  const isBrowser = useIsBrowser();
  const federalDataUrl = useBaseUrl(LOCAL_FEDERAL_DATA_PATH);
  // Effect to pre-load federal search data
  useEffect(() => {
    if (isBrowser) {
      initializeFederalSearch(federalDataUrl);
    }
  }, [isBrowser, federalDataUrl]);

  useEffect(() => {
    if (!indexReady) return;
    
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

  }, [indexReady, searchMode, federalResults, isLoadingFederal]);

  const loadInitialData = useCallback(() => {
    if (indexReady || !isBrowser) return;

    const pluginConfigArray = (siteConfig?.plugins || []).find(p => Array.isArray(p) && typeof p[0] === 'string' && p[0].includes("docusaurus-lunr-search"));
    const pluginConfigOptions = Array.isArray(pluginConfigArray) ? pluginConfigArray[1] : {};
    const assetUrl = pluginConfigOptions?.assetUrl || baseUrl;

    const getSearchDoc = () =>
      process.env.NODE_ENV === "production" && pluginData?.fileNames?.searchDoc
        ? fetch(`${assetUrl}${pluginData?.fileNames?.searchDoc}`).then(res => res.json())
        : Promise.resolve({ searchDocs: [], options: {} });

    const getLunrIndex = () =>
      process.env.NODE_ENV === "production" && pluginData?.fileNames?.lunrIndex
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
      
      searchData.current = { searchDocs, searchIndex: lunrIndexData, DocSearch, options };
      setIndexReady(true);
    }).catch(err => console.error("Error loading DocSearch dependencies:", err));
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
