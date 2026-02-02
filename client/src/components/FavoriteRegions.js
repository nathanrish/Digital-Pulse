import React from 'react';
import './FavoriteRegions.css';

function FavoriteRegions({ favorites, onSelect, onRemove, selectedRegionId }) {
  return (
    <div className="favorite-regions">
      <div className="favorites-header">
        <h3>⭐ Favorite Regions</h3>
        <span className="favorites-count">{favorites.length}</span>
      </div>

      <div className="favorites-grid">
        {favorites.map((region) => (
          <div
            key={region.id}
            className={`favorite-card ${selectedRegionId === region.id ? 'selected' : ''}`}
          >
            <button
              className="favorite-select-btn"
              onClick={() => onSelect(region)}
              title={`View ${region.name}`}
            >
              <div className="favorite-name">{region.name}</div>
              <div className="favorite-country">{region.country}</div>
            </button>
            <button
              className="favorite-remove-btn"
              onClick={() => onRemove(region.id)}
              title={`Remove ${region.name} from favorites`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FavoriteRegions;
