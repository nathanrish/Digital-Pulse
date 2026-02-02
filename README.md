# Population Index App

A real-time population activity monitor that displays live online activity indices for different geographic regions with historical trends and visualizations.

## Features

✨ **Real-time Live Data**: Monitor current population index values that update every 5 seconds using WebSocket connections for instant updates

📊 **Interactive Visualizations**: 
- Area charts for 24-hour trends with hourly resolution
- Bar charts for weekly and monthly trends
- Beautiful gradient visualizations with responsive design

📈 **Historical Analysis**:
- View data for past 24 hours, 7 days, and 30 days
- Statistical summaries (average, highest, lowest values)
- Identify activity patterns and peak times

🔍 **Region Selection & Search**:
- Search by region name or country
- Browse all available regions
- 12 pre-loaded popular cities worldwide
- Quick access with dropdown suggestions

⭐ **Favorite Regions**:
- Save favorite regions for quick access
- Persistent storage using browser localStorage
- View all favorites at a glance
- Remove from favorites anytime

## Project Structure

```
Digital-Pulse/
├── server/                 # Node.js/Express backend
│   ├── models/            # Data models (Region)
│   ├── routes/            # API routes
│   ├── utils/             # Data generation utilities
│   ├── server.js          # Main server file
│   └── package.json       # Server dependencies
├── client/                # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── utils/         # Utility functions
│   │   ├── App.js         # Main app component
│   │   └── index.css      # Global styles
│   └── package.json       # Client dependencies
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation & Running

1. **Clone the repository**
```bash
cd /workspaces/Digital-Pulse
```

2. **Install server dependencies**
```bash
cd server
npm install
```

3. **Install client dependencies**
```bash
cd ../client
npm install
```

4. **Start the server** (from server directory)
```bash
npm run dev
```
The server will run on `http://localhost:5000`

5. **Start the client** (from client directory in another terminal)
```bash
npm start
```
The client will run on `http://localhost:3000`

## Usage

1. **Search for Regions**: Use the search bar to find regions by name or country
2. **View Current Index**: See the live population activity index with status indicator
3. **Analyze Trends**: Switch between 24-hour, weekly, and monthly views
4. **Save Favorites**: Click the star icon to save regions for quick access
5. **Real-time Updates**: Watch the index update automatically every 5 seconds

## API Endpoints

### Regions
- `GET /api/regions` - Get all regions
- `GET /api/regions/search?q=query` - Search regions
- `GET /api/regions/:id` - Get region by ID
- `GET /api/regions/country/:country` - Get regions by country

### Population Index
- `GET /api/population-index/current/:regionId` - Get current index
- `GET /api/population-index/history/24h/:regionId` - Get 24-hour history
- `GET /api/population-index/history/week/:regionId` - Get weekly history
- `GET /api/population-index/history/month/:regionId` - Get monthly history
- `GET /api/population-index/all/current` - Get all regions with current indices

## WebSocket Events

- `subscribe_region` - Subscribe to region updates
- `unsubscribe_region` - Unsubscribe from region updates
- `index_update` - Receive live index updates

## Technologies Used

### Backend
- Express.js - Web server framework
- Socket.io - Real-time bidirectional communication
- Node.js - JavaScript runtime

### Frontend
- React - UI library
- Axios - HTTP client
- Recharts - Data visualization library
- Socket.io-client - WebSocket client

## Data Format

Population Index values range from 0-100:
- **80-100**: 🔴 High Activity - Peak traffic periods
- **40-80**: 🟡 Moderate Activity - Normal usage
- **0-40**: 🟢 Low Activity - Off-peak hours

## Available Regions

- New York, USA
- Los Angeles, USA
- London, United Kingdom
- Tokyo, Japan
- Paris, France
- Sydney, Australia
- Toronto, Canada
- Dubai, United Arab Emirates
- Singapore, Singapore
- Bangkok, Thailand
- Berlin, Germany
- San Francisco, USA

## Future Enhancements

- Real data source integration (social media APIs, ISP data)
- Comparison between multiple regions
- Custom date range selection
- Data export functionality
- Advanced filtering options
- Mobile app version
- Dark mode
- Notifications for activity spikes

## License

MIT

## Support

For issues or questions, please refer to the GitHub repository.
