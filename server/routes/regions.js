const express = require('express');
const router = express.Router();
const Region = require('../models/Region');

// Get all regions
router.get('/', (req, res) => {
  const regions = Region.getAll();
  res.json(regions);
});

// Search regions
router.get('/search', (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Query parameter required' });
  }
  
  const results = Region.search(q);
  res.json(results);
});

// Get region by ID
router.get('/:id', (req, res) => {
  const region = Region.getById(req.params.id);
  
  if (!region) {
    return res.status(404).json({ error: 'Region not found' });
  }
  
  res.json(region);
});

// Get regions by country
router.get('/country/:country', (req, res) => {
  const regions = Region.getByCountry(req.params.country);
  res.json(regions);
});

module.exports = router;
