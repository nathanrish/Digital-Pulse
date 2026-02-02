# Installation & Setup Guide

## Quick Start

Follow these steps to get the Population Index app up and running.

### Step 1: Install Dependencies

**For the server:**
```bash
cd server
npm install
```

**For the client:**
```bash
cd client
npm install
```

### Step 2: Start the Applications

**Terminal 1 - Start the backend server:**
```bash
cd server
npm run dev
```
- Server will run on: `http://localhost:5000`
- API endpoint: `http://localhost:5000/api`

**Terminal 2 - Start the frontend:**
```bash
cd client
npm start
```
- App will run on: `http://localhost:3000`

### Step 3: Access the App

Open your browser and go to: **http://localhost:3000**

## Features Overview

### 1. Region Search
- Search for cities and countries
- Browse all 12 available regions
- Auto-complete suggestions

### 2. Live Population Index
- Real-time updates every 5 seconds
- Visual circular display (0-100 scale)
- Status indicators (High/Moderate/Low)
- Timestamp of last update

### 3. Historical Charts
- **24-Hour View**: Area chart with hourly data points
- **Weekly View**: Bar chart showing daily trends
- **Monthly View**: Bar chart showing 30-day history
- Statistics: Average, Highest, Lowest values

### 4. Favorite Regions
- Save regions with the star button
- Quick access from favorites panel
- Persistent storage (saved in browser)
- Easy removal

## Available Regions

The app includes these 12 cities:

1. New York - USA
2. Los Angeles - USA
3. London - UK
4. Tokyo - Japan
5. Paris - France
6. Sydney - Australia
7. Toronto - Canada
8. Dubai - UAE
9. Singapore - Singapore
10. Bangkok - Thailand
11. Berlin - Germany
12. San Francisco - USA

## Data Simulation

The app uses simulated data that reflects:
- **Time-based variations**: Peak hours (6 PM - 11 PM) show higher activity
- **Weekly patterns**: Weekends typically have higher activity
- **Region-specific baselines**: Different cities have different base activity levels
- **Random variations**: Realistic fluctuations in the data

## Configuration

### Server Environment Variables (.env)
```
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Client Environment Variables (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is in use:
- Change PORT in server/.env
- Change the PORT in client/.env's REACT_APP_API_URL

### Connection Issues
- Ensure both server and client are running
- Check that CORS is properly configured
- Verify the API URL in client .env matches the server

### No Data Showing
- Check browser console for errors
- Verify network requests in Network tab
- Ensure server is running with `npm run dev`

## Development Commands

**Server:**
- `npm run dev` - Run with auto-reload
- `npm start` - Run normally

**Client:**
- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests

## Next Steps

1. Try searching for different regions
2. Add favorite regions for quick access
3. Explore historical trends
4. Switch between different time periods
5. Monitor the real-time updates

Enjoy the Population Index app! 🎉
