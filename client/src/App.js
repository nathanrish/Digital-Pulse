import React, { useState, useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import './index.css';
import RegionSearch from './components/RegionSearch';
import CurrentIndex from './components/CurrentIndex';
import HistoricalData from './components/HistoricalData';
import FavoriteRegions from './components/FavoriteRegions';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [socket, setSocket] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  // Initialize socket connection
  useEffect(() => {
    const newSocket = io(API_BASE_URL.replace('/api', ''), {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('favoriteRegions');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Subscribe to region updates when selected
  useEffect(() => {
    if (!socket || !selectedRegion) return;

    socket.emit('subscribe_region', selectedRegion.id);

    const handleIndexUpdate = (data) => {
      if (data.regionId === selectedRegion.id) {
        setCurrentIndex(data);
      }
    };

    socket.on('index_update', handleIndexUpdate);

    return () => {
      socket.emit('unsubscribe_region', selectedRegion.id);
      socket.off('index_update', handleIndexUpdate);
    };
  }, [socket, selectedRegion]);

  // Fetch current index for selected region
  useEffect(() => {
    if (!selectedRegion) return;

    setLoading(true);
    axios
      .get(`${API_BASE_URL}/population-index/current/${selectedRegion.id}`)
      .then(res => setCurrentIndex(res.data))
      .catch(err => console.error('Error fetching index:', err))
      .finally(() => setLoading(false));

    // Refresh every 5 seconds
    const interval = setInterval(() => {
      axios
        .get(`${API_BASE_URL}/population-index/current/${selectedRegion.id}`)
        .then(res => setCurrentIndex(res.data))
        .catch(err => console.error('Error fetching index:', err));
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedRegion]);

  const handleRegionSelect = (region) => {
    setSelectedRegion(region);
  };

  const handleAddFavorite = () => {
    if (!selectedRegion) return;

    const exists = favorites.some(fav => fav.id === selectedRegion.id);
    if (!exists) {
      const newFavorites = [...favorites, selectedRegion];
      setFavorites(newFavorites);
      localStorage.setItem('favoriteRegions', JSON.stringify(newFavorites));
    }
  };

  const handleRemoveFavorite = (regionId) => {
    const newFavorites = favorites.filter(fav => fav.id !== regionId);
    setFavorites(newFavorites);
    localStorage.setItem('favoriteRegions', JSON.stringify(newFavorites));
  };

  const isFavorited = selectedRegion && favorites.some(fav => fav.id === selectedRegion.id);

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>Population Index</h1>
          <p className="subtitle">Real-time Online Activity Monitor</p>
        </div>
        <button 
          className="favorites-btn"
          onClick={() => setShowFavorites(!showFavorites)}
          title="View favorite regions"
        >
          ★ Favorites ({favorites.length})
        </button>
      </header>

      <main className="app-main">
        <div className="container">
          {showFavorites && favorites.length > 0 && (
            <FavoriteRegions
              favorites={favorites}
              onSelect={handleRegionSelect}
              onRemove={handleRemoveFavorite}
              selectedRegionId={selectedRegion?.id}
            />
          )}

          <RegionSearch onRegionSelect={handleRegionSelect} />

          {selectedRegion && (
            <div className="region-container">
              <div className="region-header">
                <div>
                  <h2>{selectedRegion.name}</h2>
                  <p className="region-details">
                    {selectedRegion.country} • {selectedRegion.type}
                  </p>
                </div>
                <button
                  className={`favorite-btn ${isFavorited ? 'favorited' : ''}`}
                  onClick={handleAddFavorite}
                  title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {isFavorited ? '★' : '☆'}
                </button>
              </div>

              {loading ? (
                <div className="loading">Loading population index...</div>
              ) : (
                <>
                  {currentIndex && <CurrentIndex data={currentIndex} />}
                  {currentIndex && <HistoricalData regionId={selectedRegion.id} />}
                </>
              )}
            </div>
          )}

          {!selectedRegion && !showFavorites && (
            <div className="welcome-section">
              <h2>Welcome to Population Index</h2>
              <p>Search for a region to view its live online activity index and historical trends.</p>
              <div className="features">
                <div className="feature">
                  <span className="icon">📊</span>
                  <h3>Real-time Data</h3>
                  <p>Monitor live population activity</p>
                </div>
                <div className="feature">
                  <span className="icon">📈</span>
                  <h3>Historical Trends</h3>
                  <p>View data for past day, week, and month</p>
                </div>
                <div className="feature">
                  <span className="icon">⭐</span>
                  <h3>Favorites</h3>
                  <p>Save your favorite regions</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
