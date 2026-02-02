const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const regionsRouter = require('./routes/regions');
const populationIndexRouter = require('./routes/populationIndex');

// Routes
app.use('/api/regions', regionsRouter);
app.use('/api/population-index', populationIndexRouter(io));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('subscribe_region', (regionId) => {
    socket.join(`region-${regionId}`);
    console.log(`Client ${socket.id} subscribed to region ${regionId}`);
  });

  socket.on('unsubscribe_region', (regionId) => {
    socket.leave(`region-${regionId}`);
    console.log(`Client ${socket.id} unsubscribed from region ${regionId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, io };
