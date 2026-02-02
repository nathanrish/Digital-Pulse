const express = require('express');
const Region = require('../models/Region');
const {
  generateCurrentIndex,
  generateHistoricalData,
  generateWeeklyData,
  generateMonthlyData
} = require('../utils/dataGenerator');

module.exports = (io) => {
  const router = express.Router();

  // Get current population index for a region
  router.get('/current/:regionId', (req, res) => {
    const region = Region.getById(req.params.regionId);
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' });
    }

    const currentIndex = generateCurrentIndex(req.params.regionId);
    
    res.json({
      regionId: req.params.regionId,
      regionName: region.name,
      currentIndex,
      timestamp: new Date().toISOString(),
      status: currentIndex > 70 ? 'high' : currentIndex > 40 ? 'moderate' : 'low'
    });
  });

  // Get historical data for past 24 hours
  router.get('/history/24h/:regionId', (req, res) => {
    const region = Region.getById(req.params.regionId);
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' });
    }

    const data = generateHistoricalData(req.params.regionId, 24);
    const current = generateCurrentIndex(req.params.regionId);
    
    res.json({
      regionId: req.params.regionId,
      regionName: region.name,
      period: '24 hours',
      currentIndex: current,
      data,
      timestamp: new Date().toISOString()
    });
  });

  // Get historical data for past week
  router.get('/history/week/:regionId', (req, res) => {
    const region = Region.getById(req.params.regionId);
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' });
    }

    const data = generateWeeklyData(req.params.regionId);
    const current = generateCurrentIndex(req.params.regionId);
    
    res.json({
      regionId: req.params.regionId,
      regionName: region.name,
      period: '7 days',
      currentIndex: current,
      data,
      timestamp: new Date().toISOString()
    });
  });

  // Get historical data for past month
  router.get('/history/month/:regionId', (req, res) => {
    const region = Region.getById(req.params.regionId);
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' });
    }

    const data = generateMonthlyData(req.params.regionId);
    const current = generateCurrentIndex(req.params.regionId);
    
    res.json({
      regionId: req.params.regionId,
      regionName: region.name,
      period: '30 days',
      currentIndex: current,
      data,
      timestamp: new Date().toISOString()
    });
  });

  // Start streaming live data for a region
  router.get('/stream/start/:regionId', (req, res) => {
    const region = Region.getById(req.params.regionId);
    
    if (!region) {
      return res.status(404).json({ error: 'Region not found' });
    }

    res.json({
      message: 'Streaming started',
      regionId: req.params.regionId,
      regionName: region.name
    });
  });

  // Get all regions with their current indices
  router.get('/all/current', (req, res) => {
    const regions = Region.getAll();
    const data = regions.map(region => ({
      regionId: region.id,
      regionName: region.name,
      country: region.country,
      currentIndex: generateCurrentIndex(region.id),
      timestamp: new Date().toISOString()
    }));

    res.json({
      timestamp: new Date().toISOString(),
      data
    });
  });

  return router;
};
