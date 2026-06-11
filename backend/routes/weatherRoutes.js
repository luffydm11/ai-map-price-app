const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

router.get('/city', weatherController.getWeatherByCity);
router.get('/coordinates', weatherController.getWeatherByCoordinates);
router.get('/comprehensive', weatherController.getComprehensiveWeather);

module.exports = router;
