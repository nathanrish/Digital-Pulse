# Quick Commands Reference

## Setup & Installation

### Automated Setup
```bash
# Run the automated setup script (Linux/Mac)
chmod +x setup.sh
./setup.sh
```

### Manual Setup
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies (from project root)
cd ../client
npm install
```

## Running the Application

### Option 1: Separate Terminals (Recommended)

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```

Then open: **http://localhost:3000**

### Option 2: Sequential Start

```bash
# Terminal 1
cd server && npm run dev

# Wait for "Server running on port 5000" message
# Then in Terminal 2
cd client && npm start
```

### Option 3: Production Build

```bash
# Build frontend for production
cd client
npm run build

# Server will serve the build (configure as needed)
cd ../server
npm start
```

## Development Commands

### Server Commands
```bash
# Development with auto-reload
npm run dev

# Production start
npm start

# Install dependencies
npm install
```

**Server runs on:** `http://localhost:5000`  
**API base URL:** `http://localhost:5000/api`

### Client Commands
```bash
# Start development server
npm start

# Create production build
npm run build

# Run tests
npm test

# Install dependencies
npm install
```

**Client runs on:** `http://localhost:3000`

## Testing the API

### Using cURL

**Get all regions:**
```bash
curl http://localhost:5000/api/regions
```

**Search regions:**
```bash
curl "http://localhost:5000/api/regions/search?q=york"
```

**Get current population index:**
```bash
curl http://localhost:5000/api/population-index/current/new-york
```

**Get 24-hour history:**
```bash
curl http://localhost:5000/api/population-index/history/24h/new-york
```

**Get weekly history:**
```bash
curl http://localhost:5000/api/population-index/history/week/new-york
```

**Get monthly history:**
```bash
curl http://localhost:5000/api/population-index/history/month/new-york
```

**Get all current indices:**
```bash
curl http://localhost:5000/api/population-index/all/current
```

### Using Postman

1. Import the API endpoints
2. Set base URL to: `http://localhost:5000/api`
3. Test each endpoint with GET requests

### Using the Browser

Navigate to these URLs:
- **API Base:** http://localhost:5000/api
- **All Regions:** http://localhost:5000/api/regions
- **Current Index:** http://localhost:5000/api/population-index/current/new-york
- **History:** http://localhost:5000/api/population-index/history/24h/new-york

## Troubleshooting

### Port Already in Use

If port 5000 or 3000 is in use:

**For Server (Port 5000):**
```bash
# Edit server/.env
PORT=5001

# Or kill the process using port 5000
lsof -ti:5000 | xargs kill -9
```

**For Client (Port 3000):**
```bash
# React will ask to use a different port
# Or manually set:
PORT=3001 npm start
```

### CORS Errors

Ensure the server URL matches in client `.env`:
```bash
# client/.env
REACT_APP_API_URL=http://localhost:5000/api
```

### Connection Issues

Check that both services are running:
```bash
# Server running?
curl http://localhost:5000/health

# Client loaded?
curl http://localhost:3000
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## File Structure Overview

```
Digital-Pulse/
├── server/
│   ├── models/Region.js
│   ├── routes/regions.js
│   ├── routes/populationIndex.js
│   ├── utils/dataGenerator.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── client/
│   ├── public/index.html
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env
│
└── Documentation/
    ├── README.md
    ├── SETUP.md
    ├── API.md
    ├── ARCHITECTURE.md
    ├── FEATURES.md
    ├── PROJECT_SUMMARY.md
    └── setup.sh
```

## Key Ports & URLs

| Service | URL | Port |
|---------|-----|------|
| React App | http://localhost:3000 | 3000 |
| Express API | http://localhost:5000 | 5000 |
| API Base | http://localhost:5000/api | 5000 |
| Health Check | http://localhost:5000/health | 5000 |

## Environment Variables

### Server (.env)
```
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Client (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Useful npm Packages

### Server
- `express` - Web framework
- `socket.io` - Real-time communication
- `cors` - Cross-origin support
- `dotenv` - Environment variables
- `nodemon` - Auto-reload (dev)

### Client
- `react` - UI library
- `axios` - HTTP client
- `recharts` - Charts
- `socket.io-client` - WebSocket client
- `react-scripts` - Build tools

## Git Commands

### Initial Setup
```bash
git add .
git commit -m "Initial commit: Population Index App"
git push origin main
```

### Regular Updates
```bash
git add .
git commit -m "Feature: Description"
git push origin main
```

### Create Feature Branch
```bash
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
# Create Pull Request on GitHub
```

## Monitoring & Logs

### Server Logs
Check the terminal running `npm run dev`

### Client Logs
Open browser DevTools (F12 or Ctrl+Shift+I)

### Network Monitoring
1. Open DevTools
2. Go to Network tab
3. Perform actions to see API calls
4. Check WebSocket (WS) connections

## Performance Checks

### Frontend Performance
```javascript
// In browser console
console.time('render');
// perform action
console.timeEnd('render');
```

### API Response Time
```bash
curl -w "Total time: %{time_total}s\n" \
  http://localhost:5000/api/regions
```

## Common Development Tasks

### Add New Region
Edit `server/models/Region.js` - Add to regions array

### Add New API Endpoint
1. Create route handler in `server/routes/`
2. Import in `server/server.js`
3. Test with curl or browser

### Create New React Component
```bash
touch client/src/components/NewComponent.js
touch client/src/components/NewComponent.css
```

### Change Port Numbers
Edit `.env` files in both server and client directories

## Building for Production

### Build Frontend
```bash
cd client
npm run build
# Creates optimized build in client/build/
```

### Serve Production Build
```bash
cd server
npm start
# Configure to serve client/build files
```

### Environment for Production
Update `.env` files with production values:
```
NODE_ENV=production
REACT_APP_API_URL=https://api.yourdomain.com
```

## Useful Resources

- **React Docs:** https://react.dev
- **Express Docs:** https://expressjs.com
- **Socket.io Docs:** https://socket.io/docs
- **Recharts Docs:** https://recharts.org
- **Node.js Docs:** https://nodejs.org/docs

## Getting Help

1. Check the documentation files (README.md, API.md, etc.)
2. Review error messages in browser console
3. Check server logs in terminal
4. Verify API endpoints with curl
5. Check environment variables in .env files

## Quick Checklist

Before starting:
- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Navigate to project root
- [ ] Dependencies installed

Before coding:
- [ ] Server running on port 5000
- [ ] Client running on port 3000
- [ ] Browser console clear of errors
- [ ] API endpoints responding

Before deployment:
- [ ] Test all features
- [ ] Check responsive design
- [ ] Verify API endpoints
- [ ] Update .env for production
- [ ] Build optimized frontend
