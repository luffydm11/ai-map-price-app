const aiService = require('../services/aiService');
const priceService = require('../services/priceService');
const geocodingService = require('../services/geocodingService');

// Identify property at given coordinates
const identifyProperty = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    // Get address from coordinates
    const address = await geocodingService.getAddress(latitude, longitude);

    // Use AI to identify property type
    const propertyData = await aiService.identifyPropertyType(
      latitude,
      longitude,
      address
    );

    // Get price estimate
    const priceEstimate = await priceService.estimatePrice(
      propertyData.type,
      latitude,
      longitude,
      address
    );

    res.json({
      type: propertyData.type,
      confidence: propertyData.confidence,
      price: priceEstimate.price,
      currency: priceEstimate.currency,
      location: { latitude, longitude },
      address: address.display_name || 'Location',
      area: priceEstimate.area || 'N/A',
      description: propertyData.description,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('Error identifying property:', error);
    res.status(500).json({
      error: 'Failed to identify property',
      message: error.message
    });
  }
};

// Get price estimate for a location
const getPriceEstimate = async (req, res) => {
  try {
    const { lat, lng } = req.params;
    const { type } = req.query;

    const estimate = await priceService.estimatePrice(type, lat, lng);
    res.json(estimate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get nearby properties
const getNearbyProperties = async (req, res) => {
  try {
    const { lat, lng, radius = 1 } = req.query;

    const nearbyProperties = await priceService.getNearbyProperties(lat, lng, radius);
    res.json({ properties: nearbyProperties });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get property details
const getPropertyDetails = async (req, res) => {
  try {
    const { id } = req.params;
    // Implementation would fetch from database
    res.json({ message: 'Property details endpoint' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  identifyProperty,
  getPriceEstimate,
  getNearbyProperties,
  getPropertyDetails
};
