const axios = require('axios');

/**
 * Get address from latitude and longitude
 * Using OpenStreetMap Nominatim API (free, no key required)
 */
const getAddress = async (latitude, longitude) => {
  try {
    const response = await axios.get(
      `https://nominatim.openstreetmap.org/reverse`,
      {
        params: {
          format: 'json',
          lat: latitude,
          lon: longitude
        },
        headers: {
          'User-Agent': 'ai-map-price-app'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error('Geocoding error:', error);
    return {
      display_name: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
      latitude,
      longitude
    };
  }
};

/**
 * Get coordinates from address
 */
const getCoordinates = async (address) => {
  try {
    const response = await axios.get(
      `https://nominatim.openstreetmap.org/search`,
      {
        params: {
          q: address,
          format: 'json',
          limit: 1
        },
        headers: {
          'User-Agent': 'ai-map-price-app'
        }
      }
    );

    if (response.data && response.data.length > 0) {
      const result = response.data[0];
      return {
        latitude: parseFloat(result.lat),
        longitude: parseFloat(result.lon),
        display_name: result.display_name
      };
    }

    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};

module.exports = {
  getAddress,
  getCoordinates
};
