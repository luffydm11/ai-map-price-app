const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');

// Route to identify property at coordinates
router.post('/identify', propertyController.identifyProperty);

// Route to get price estimate for a location
router.get('/price/:lat/:lng', propertyController.getPriceEstimate);

// Route to get nearby properties
router.get('/nearby-properties', propertyController.getNearbyProperties);

// Route to get property details
router.get('/property/:id', propertyController.getPropertyDetails);

module.exports = router;
