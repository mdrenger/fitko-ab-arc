/**
 * Federal Search functionality for Docusaurus
 * 
 * This module handles searching data from the Federal Portal.
 * Data is updated regularly by CI/CD pipeline.
 */

import Fuse from 'fuse.js'; // Make sure to install: yarn add fuse.js

// Local data path for federal search (updated by CI/CD pipeline)
export const LOCAL_FEDERAL_DATA_PATH = '/data/federal-portal/de.json';

// Cache for federal search data and Fuse instance
let federalSearchData = null;
let fuseInstance = null;
let federalPortalBaseUrl = 'https://docs.fitko.de';

/**
 * Set the federal portal base URL
 * @param {string} domain - The domain to use for the federal portal
 */
export function setFederalPortalDomain(domain) {
  federalPortalBaseUrl = `https://${domain || 'docs.fitko.de'}`;
}

/**
 * Initialize federal search by fetching and caching data
 * This can be called early to preload data
 */
export async function initializeFederalSearch(dataUrl) {
  if (!dataUrl) {
    return;
  }
  try {
    // Load data from the provided URL
    let data = [];
    
    try {
      const response = await fetch(dataUrl);
      if (!response.ok) {
        // Provide fallback empty data to prevent further errors
      } else {
        data = await response.json();
      }
    } catch (error) {
      // Provide fallback empty data
    }
    
    federalSearchData = data;
    
    // Configure Fuse.js for fuzzy search (matching federal portal settings)
   fuseInstance = new Fuse(federalSearchData, {
     keys: [
       { name: 'name', weight: 3.0 },
       { name: 'shortDescription', weight: 2.0 },
       { name: 'text', weight: 1.0 }
     ],
     includeScore: true,
     threshold: 0.25,
     distance: 750,
     ignoreLocation: false,
   });
    
    return { federalSearchData, fuseInstance };
  } catch (error) {
    throw error;
  }
}

/**
 * Search the federal portal data using the provided query
 * @param {string} query - The search query
 * @param {number} limit - Maximum number of results to return
 * @returns {Promise<Array>} - Promise resolving to array of search results
 */
export async function searchFederal(query, limit = 10) {
  if (!query || query.trim() === '') {
    return [];
  }
  
  try {
    // Initialize if not already done
    if (!fuseInstance) {
      // Data should be pre-loaded by the time a search is performed.
      // If not, it's an issue with the initialization logic in the component.
      return [];
    }
    
    // Check if we have data and a valid Fuse instance
    if (!federalSearchData || !Array.isArray(federalSearchData) || federalSearchData.length === 0) {
      return [];
    }
    
    if (!fuseInstance) {
      return [];
    }
    
    // Perform search with Fuse.js
    const results = fuseInstance.search(query, { limit });
    
    // Return results, sorted by score (lower is better)
    return results.sort((a, b) => a.score - b.score);
  } catch (error) {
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
  
  // Use the configured federal portal URL
  return `${federalPortalBaseUrl}${result.link}`;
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