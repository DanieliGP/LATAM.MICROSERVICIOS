const express = require('express');
const router = express.Router();
const {
  findByRoute,
  findById
} = require('../services/flight.service');

router.get('/search', (req, res) => {
  const { origin, destination } = req.query;

  if (!origin || !destination) {
    return res.status(400).json({
      error: 'Debe enviar origin y destination'
    });
  }

  const results = findByRoute(origin, destination);

  res.json({
    available: results.length > 0,
    total: results.length,
    flights: results
  });
});

router.get('/:id', (req, res) => {
  const flight = findById(req.params.id);

  if (!flight) {
    return res.status(404).json({
      message: 'Vuelo no encontrado'
    });
  }

  res.json({
    flight,
    hasAvailability: flight.seats > 0
  });
});

module.exports = router;
