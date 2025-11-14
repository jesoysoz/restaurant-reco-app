const express = require('express');
const router = express.Router();
const recoService = require('../services/recoService');

router.get('/', async (req, res) => {
  try {
    const { userId = '1', lat, lon, maxDistance = '10' } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ message: 'lat and lon are required' });
    }

    const result = await recoService.getRecommendations(
      userId,
      parseFloat(lat),
      parseFloat(lon),
      parseFloat(maxDistance)
    );

    res.json({
      input: { userId, lat, lon, maxDistance },
      recommendations: result
    });
  } catch (err) {
    res.status(500).json({ message: 'internal error', error: err.message });
  }
});

module.exports = router;
