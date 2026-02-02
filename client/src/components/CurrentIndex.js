import React from 'react';
import './CurrentIndex.css';

function CurrentIndex({ data }) {
  const getStatusColor = (index) => {
    if (index > 70) return '#ff6b6b';
    if (index > 40) return '#ffc107';
    return '#51cf66';
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'high':
        return '🔴 High Activity';
      case 'moderate':
        return '🟡 Moderate Activity';
      case 'low':
        return '🟢 Low Activity';
      default:
        return 'Unknown';
    }
  };

  const statusColor = getStatusColor(data.currentIndex);

  return (
    <div className="current-index">
      <div className="index-display">
        <div className="index-circle" style={{ borderColor: statusColor }}>
          <div className="index-value">{data.currentIndex}</div>
          <div className="index-unit">/100</div>
        </div>
      </div>

      <div className="index-info">
        <h3>Current Index</h3>
        <p className="status-label">{getStatusLabel(data.status)}</p>
        <p className="index-description">
          {data.currentIndex > 70
            ? 'Very high online activity in this region'
            : data.currentIndex > 40
            ? 'Moderate online activity in this region'
            : 'Low online activity in this region'}
        </p>
        <p className="timestamp">Updated: {new Date(data.timestamp).toLocaleTimeString()}</p>
      </div>
    </div>
  );
}

export default CurrentIndex;
