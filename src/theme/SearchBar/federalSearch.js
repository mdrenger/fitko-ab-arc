/**
 * Federal Search functionality for Docusaurus
 * 
 * This module handles searching data from the Federal Portal.
 * Data is updated regularly by CI/CD pipeline.
 */

import Fuse from 'fuse.js'; // Make sure to install: yarn add fuse.js

// Base URL for federal portal
const FEP_FEDERAL_PORTAL_BASE_URL = 'https://docs.fitko.de';

// Local data path for federal search (updated by CI/CD pipeline)
export const LOCAL_FEDERAL_DATA_PATH = '/data/federal-portal/de.json';

// Cache for federal search data and Fuse instance
let federalSearchData = null;
let fuseInstance = null;

/**
 * Initialize federal search by fetching and caching data
 * This can be called early to preload data
 */
export async function initializeFederalSearch(baseUrl) {
  const finalBaseUrl = baseUrl ?? '/';
  try {
    // Load data from the local file (updated by CI/CD pipeline)
    let dataUrl = finalBaseUrl;
    if (!dataUrl.includes(LOCAL_FEDERAL_DATA_PATH)) {
      if (dataUrl === '/') {
        dataUrl = LOCAL_FEDERAL_DATA_PATH;
      } else {
        dataUrl = `${dataUrl.endsWith('/') ? dataUrl : `${dataUrl}/`}${LOCAL_FEDERAL_DATA_PATH.substring(1)}`;
      }
    }
    console.log('Loading federal search data from local file:', dataUrl);
    let data = [];
    
    try {
      const response = await fetch(dataUrl);
      if (!response.ok) {
        console.error(`Failed to fetch local federal search data from ${dataUrl}: ${response.status} ${response.statusText}`);
        // Provide fallback empty data to prevent further errors
      } else {
        data = await response.json();
        console.log('Successfully loaded local federal search data, found', data.length, 'items');
      }
    } catch (error) {
      console.error('Error loading local federal search data:', error);
      // Provide fallback empty data
    }
    
    federalSearchData = data;
    
    // Configure Fuse.js for fuzzy search (matching federal portal settings)
   fuseInstance = new Fuse(federalSearchData, {
     keys: [
       { name: 'name', weight: 1.0 },
       { name: 'shortDescription', weight: 0.7 },
       { name: 'text', weight: 0.5 }
     ],
     includeScore: true,
     threshold: 0.33, // Match federal portal setting
     distance: 1000, // Match federal portal setting
     ignoreLocation: true,
     useExtendedSearch: true,
   });
    
    return { federalSearchData, fuseInstance };
  } catch (error) {
    console.error('Error initializing federal search:', error);
    throw error;
  }
}

/**
 * Search the federal portal data using the provided query
 * @param {string} query - The search query
 * @param {number} limit - Maximum number of results to return
 * @returns {Promise<Array>} - Promise resolving to array of search results
 */
export async function searchFederal(query, baseUrl, limit = 10) {
  if (!query || query.trim() === '') {
    console.log('Empty query, returning empty results');
    return [];
  }
  
  try {
    console.log(`Searching federal data for: "${query}"`);
    
    // Initialize if not already done
    if (!fuseInstance) {
      console.log('Fuse instance not initialized, initializing now...');
      try {
        await initializeFederalSearch(baseUrl);
      } catch (initError) {
        console.error('Failed to initialize federal search:', initError);
        return []; // Return empty results if initialization fails
      }
    }
    
    // Check if we have data and a valid Fuse instance
    if (!federalSearchData || !Array.isArray(federalSearchData) || federalSearchData.length === 0) {
      console.warn('No federal search data available');
      return [];
    }
    
    if (!fuseInstance) {
      console.error('Fuse instance still not available after initialization');
      return [];
    }
    
    // Perform search with Fuse.js
    console.log(`Performing search with limit: ${limit}`);
    const results = fuseInstance.search(query, { limit });
    console.log(`Found ${results.length} results`);
    
    // Return results, sorted by score (lower is better)
    return results.sort((a, b) => a.score - b.score);
  } catch (error) {
    console.error('Error searching federal data:', error);
    return []; // Return empty array on error
  }
}

/**
 * Get the full URL for a federal search result
 * @param {Object} result - The federal search result
 * @returns {string} - The full URL
 */
export function getFederalResultUrl(result) {
  if (!result || !result.link) {
    return '#';
  }
  
  // Always use the production URL for now
  return `${FEP_FEDERAL_PORTAL_BASE_URL}${result.link}`;
}

/**
 * Type definition for a Federal Search Result
 * @typedef {Object} FederalSearchResult
 * @property {string} name - The name/title of the result
 * @property {string} shortDescription - A short description
 * @property {string} text - The full text content
 * @property {string} link - The relative URL path
 * @property {string} [category] - Optional category
 */

// Export the type for TypeScript users
export const FederalSearchResultType = {}; // This is just a placeholder for JSDoc