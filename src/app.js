const express = require('express');
const flightRoutes = require('./routes/flight.routes');

const app = express();

app.use(express.json());

app.use('/api/routes', flightRoutes);

app.get('/', (req, res) => {
  res.json({
    service: 'API de disponibilidad de vuelos por ruta'
  });
});

module.exports = app;
