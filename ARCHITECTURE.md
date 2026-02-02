# Architecture Documentation

## System Architecture Overview

The Population Index App follows a client-server architecture with real-time capabilities:

```
┌─────────────────────────────────────────────────────┐
│                    Web Browser                       │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │         React Frontend (Port 3000)           │  │
│  │  - Region Search                             │  │
│  │  - Current Index Display                     │  │
│  │  - Historical Charts                         │  │
│  │  - Favorite Regions Management               │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                         │
            HTTP + WebSocket (Socket.io)
                         │
┌─────────────────────────────────────────────────────┐
│         Express.js Server (Port 5000)               │
│                                                      │
│  ┌─────────────────────────────────────────────┐   │
│  │          API Routes                         │   │
│  │  - /api/regions (Region Management)         │   │
│  │  - /api/population-index (Data Retrieval)   │   │
│  └─────────────────────────────────────────────┘   │
│                                                      │
│  ┌─────────────────────────────────────────────┐   │
│  │       WebSocket Handler (Socket.io)         │   │
│  │  - Real-time subscription management        │   │
│  │  - Live data broadcasting                   │   │
│  └─────────────────────────────────────────────┘   │
│                                                      │
│  ┌─────────────────────────────────────────────┐   │
│  │       Data Layer                            │   │
│  │  - Region Model                             │   │
│  │  - Data Generator (Simulated Data)          │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

## Backend Architecture

### Server Structure

```
server/
├── server.js              # Main entry point
├── models/
│   └── Region.js         # Region data model
├── routes/
│   ├── regions.js        # Region API routes
│   └── populationIndex.js # Population index routes
├── utils/
│   └── dataGenerator.js   # Mock data generation
└── package.json
```

### Core Components

#### 1. Express Server
- Handles HTTP requests
- Serves REST API endpoints
- Implements CORS for client communication

#### 2. Socket.io Server
- Manages WebSocket connections
- Handles real-time subscriptions
- Broadcasts live data updates

#### 3. Region Model
- Stores region information (name, coordinates, timezone)
- Provides search and lookup functionality
- Contains 12 pre-loaded popular cities

#### 4. Data Generator
- Generates realistic mock population indices
- Simulates time-based variations (peak hours)
- Implements weekly and daily patterns
- Creates historical data for different time periods

### Data Flow

```
Client Request
    ↓
Express Router
    ↓
Route Handler
    ↓
Region Model / Data Generator
    ↓
Response (JSON)
    ↓
Client
```

## Frontend Architecture

### React Component Structure

```
App (Main Component)
├── Header
│   ├── Title
│   └── Favorites Button
├── RegionSearch (Search Component)
│   ├── Search Input
│   ├── Search Results Dropdown
│   └── Browse All Button
├── CurrentIndex (Display Component)
│   ├── Index Circle (Visual)
│   ├── Status Label
│   └── Timestamp
├── HistoricalData (Chart Component)
│   ├── Period Selector (24h/Week/Month)
│   ├── Statistics Cards
│   └── Recharts Visualization
├── FavoriteRegions (Favorites Panel)
│   ├── Favorite Cards List
│   └── Remove Button
└── Welcome Section (Initial View)
```

### Client Structure

```
client/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── RegionSearch.js      # Search functionality
│   │   ├── CurrentIndex.js      # Current display
│   │   ├── HistoricalData.js    # Charts and history
│   │   └── FavoriteRegions.js   # Favorites panel
│   ├── utils/
│   │   └── (Utility functions)
│   ├── App.js                   # Main app component
│   ├── index.js                 # React root
│   ├── index.css                # Global styles
│   └── package.json
```

### State Management

The app uses React's built-in state management:
- `selectedRegion` - Currently selected region
- `currentIndex` - Live population index data
- `favorites` - User's favorite regions (persisted to localStorage)
- `loading` - Loading state for data fetching

### Data Flow

```
User Interaction
    ↓
React State Update
    ↓
Fetch Data (Axios) or WebSocket Event
    ↓
Component Re-render
    ↓
UI Update
```

## Communication Protocols

### HTTP REST API
- Used for initial data fetches
- One-way request-response pattern
- Used for region searches and historical data

### WebSocket (Socket.io)
- Real-time bidirectional communication
- Used for live population index updates
- Reduces latency for frequent updates
- Automatic reconnection handling

### CORS Configuration
- Allows client (localhost:3000) to access server (localhost:5000)
- Headers configured for standard JSON requests

## Data Models

### Region Object
```javascript
{
  id: string,           // Unique identifier
  name: string,         // Display name
  country: string,      // Country name
  type: string,         // 'city', 'country', etc.
  coordinates: {
    lat: number,        // Latitude
    lng: number         // Longitude
  },
  timezone: string      // IANA timezone identifier
}
```

### Population Index Response
```javascript
{
  regionId: string,
  regionName: string,
  currentIndex: number,  // 0-100
  timestamp: string,     // ISO 8601 timestamp
  status: string         // 'high', 'moderate', 'low'
}
```

### Historical Data Point
```javascript
{
  timestamp: string,     // ISO 8601 timestamp
  value: number,         // 0-100
  hour?: number,         // For hourly data
  date?: string,         // For daily data
  dayOfMonth?: number    // For monthly data
}
```

## Data Persistence

### Client-Side Storage
- Favorite regions stored in browser localStorage
- Key: `favoriteRegions`
- Value: JSON array of region objects
- Persists across browser sessions

### Server-Side Storage
- Currently uses in-memory storage
- Region data is hardcoded
- Population indices are generated on-demand
- No database integration (can be added)

## Scalability Considerations

### Current Limitations
- Single server instance
- In-memory data storage
- Mock data generation only

### Future Improvements
- Database integration (MongoDB/PostgreSQL)
- Real data source integration
- Horizontal scaling with load balancing
- Caching layer (Redis)
- API rate limiting
- User authentication and authorization

## Error Handling

### Server-Side
- Express error handling middleware
- Graceful error responses with HTTP status codes
- Console logging for debugging

### Client-Side
- Try-catch blocks for async operations
- User-friendly error messages
- Loading states during data fetching
- Fallback to empty states when errors occur

## Performance Optimizations

### Frontend
- React.js for efficient DOM updates
- Recharts for optimized chart rendering
- Debounced search input
- Lazy loading of historical data

### Backend
- Data generation on-demand
- WebSocket for low-latency updates
- HTTP caching headers
- Minimal data transformation

## Security Considerations

### Current Implementation
- CORS enabled for development
- No sensitive data handling
- Client-side favorite storage (no server sync)

### Production Recommendations
- Implement HTTPS/WSS
- Add authentication and authorization
- Rate limiting
- Input validation and sanitization
- Environment variable management
- CORS whitelist configuration
