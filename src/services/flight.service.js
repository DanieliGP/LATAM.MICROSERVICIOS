const flights = require('../models/flight.model');

const findByRoute = (origin, destination) => {
  return flights.filter(
    f =>
      f.origin.toLowerCase() === origin.toLowerCase() &&
      f.destination.toLowerCase() === destination.toLowerCase()
  );
};

const findById = (id) => {
  return flights.find(f => f.id === id);
};

module.exports = {
  findByRoute,
  findById
};
