import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './RegionSearch.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function RegionSearch({ onRegionSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [allRegions, setAllRegions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load all regions on component mount
  useEffect(() => {
    fetchAllRegions();
  }, []);

  const fetchAllRegions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/regions`);
      setAllRegions(response.data);
    } catch (error) {
      console.error('Error fetching regions:', error);
    }
  };

  const handleSearch = async (value) => {
    setQuery(value);

    if (value.trim().length === 0) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/regions/search`, {
        params: { q: value }
      });
      setResults(response.data);
      setIsOpen(true);
    } catch (error) {
      console.error('Error searching regions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRegion = (region) => {
    onRegionSelect(region);
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  const handleShowAll = () => {
    setResults(allRegions);
    setIsOpen(true);
    setQuery('');
  };

  return (
    <div className="region-search">
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Search for a region... (e.g., New York, London, Tokyo)"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => {
            if (query.trim().length > 0) {
              setIsOpen(true);
            }
          }}
          className="search-input"
        />
        <button className="search-btn" onClick={handleShowAll} title="Browse all regions">
          ↓
        </button>
      </div>

      {isOpen && (
        <div className="search-results">
          {loading ? (
            <div className="result-loading">Searching...</div>
          ) : results.length > 0 ? (
            <ul className="results-list">
              {results.map((region) => (
                <li key={region.id} className="result-item">
                  <button
                    onClick={() => handleSelectRegion(region)}
                    className="result-btn"
                  >
                    <div className="result-info">
                      <strong>{region.name}</strong>
                      <span className="result-country">{region.country}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : query.trim().length > 0 ? (
            <div className="no-results">No regions found matching "{query}"</div>
          ) : (
            <div className="no-results">Type to search for regions</div>
          )}
        </div>
      )}
    </div>
  );
}

export default RegionSearch;
