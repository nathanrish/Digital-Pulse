# API Documentation

## Server Endpoints

### Base URL: `http://localhost:5000/api`

## Regions Endpoints

### Get All Regions
```
GET /regions
```
Returns all available regions in the system.

**Response:**
```json
[
  {
    "id": "new-york",
    "name": "New York",
    "country": "United States",
    "type": "city",
    "coordinates": { "lat": 40.7128, "lng": -74.0060 },
    "timezone": "America/New_York"
  },
  ...
]
```

### Search Regions
```
GET /regions/search?q={query}
```
Search for regions by name or country.

**Parameters:**
- `q` (required): Search query string

**Response:**
```json
[
  {
    "id": "new-york",
    "name": "New York",
    "country": "United States",
    ...
  }
]
```

### Get Region by ID
```
GET /regions/{id}
```
Get details for a specific region.

**Response:**
```json
{
  "id": "new-york",
  "name": "New York",
  "country": "United States",
  "type": "city",
  "coordinates": { "lat": 40.7128, "lng": -74.0060 },
  "timezone": "America/New_York"
}
```

### Get Regions by Country
```
GET /regions/country/{country}
```
Get all regions in a specific country.

**Response:**
```json
[
  {
    "id": "new-york",
    "name": "New York",
    "country": "United States",
    ...
  },
  ...
]
```

## Population Index Endpoints

### Get Current Population Index
```
GET /population-index/current/{regionId}
```
Get the current population activity index for a region.

**Response:**
```json
{
  "regionId": "new-york",
  "regionName": "New York",
  "currentIndex": 75.5,
  "timestamp": "2024-02-02T15:30:45.123Z",
  "status": "high"
}
```

### Get 24-Hour History
```
GET /population-index/history/24h/{regionId}
```
Get hourly population index data for the past 24 hours.

**Response:**
```json
{
  "regionId": "new-york",
  "regionName": "New York",
  "period": "24 hours",
  "currentIndex": 75.5,
  "data": [
    {
      "timestamp": "2024-02-01T15:30:00Z",
      "value": 68.2,
      "hour": 15
    },
    ...
  ],
  "timestamp": "2024-02-02T15:30:45.123Z"
}
```

### Get Weekly History
```
GET /population-index/history/week/{regionId}
```
Get daily population index data for the past 7 days.

**Response:**
```json
{
  "regionId": "new-york",
  "regionName": "New York",
  "period": "7 days",
  "currentIndex": 75.5,
  "data": [
    {
      "timestamp": "2024-01-26T00:00:00Z",
      "date": "Friday",
      "value": 72.3
    },
    ...
  ],
  "timestamp": "2024-02-02T15:30:45.123Z"
}
```

### Get Monthly History
```
GET /population-index/history/month/{regionId}
```
Get daily population index data for the past 30 days.

**Response:**
```json
{
  "regionId": "new-york",
  "regionName": "New York",
  "period": "30 days",
  "currentIndex": 75.5,
  "data": [
    {
      "timestamp": "2024-01-03T00:00:00Z",
      "dayOfMonth": 3,
      "value": 70.1
    },
    ...
  ],
  "timestamp": "2024-02-02T15:30:45.123Z"
}
```

### Get All Current Indices
```
GET /population-index/all/current
```
Get current population indices for all regions.

**Response:**
```json
{
  "timestamp": "2024-02-02T15:30:45.123Z",
  "data": [
    {
      "regionId": "new-york",
      "regionName": "New York",
      "country": "United States",
      "currentIndex": 75.5,
      "timestamp": "2024-02-02T15:30:45.123Z"
    },
    ...
  ]
}
```

## WebSocket Events

### Subscribe to Region Updates
```javascript
socket.emit('subscribe_region', 'new-york');
```

### Unsubscribe from Region Updates
```javascript
socket.emit('unsubscribe_region', 'new-york');
```

### Receive Index Updates
```javascript
socket.on('index_update', (data) => {
  console.log(data.regionId, data.currentIndex);
});
```

## HTTP Status Codes

- `200 OK` - Request successful
- `400 Bad Request` - Invalid parameters
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Rate Limiting

No rate limiting is currently implemented. Production deployment should include appropriate rate limiting.

## CORS

CORS is enabled for the client application. The allowed origin is configured in the server environment variables.

## Authentication

No authentication is required for the current API. Production deployment should include appropriate security measures.
