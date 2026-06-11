import React, { useState, useEffect } from 'react';
import MapComponent from './components/MapComponent';
import PropertyInfo from './components/PropertyInfo';
import './App.css';

function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleMapClick = async (lat, lng) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/identify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latitude: lat, longitude: lng })
      });
      const data = await response.json();
      setSelectedProperty(data);
    } catch (err) {
      setError('Failed to fetch property information');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🗺️ AI Map Price Finder</h1>
        <p>Click on any location to see pricing information</p>
      </header>
      <div className="app-container">
        <MapComponent onLocationClick={handleMapClick} />
        {loading && <div className="loading">Analyzing location...</div>}
        {error && <div className="error">{error}</div>}
        {selectedProperty && <PropertyInfo property={selectedProperty} />}
      </div>
    </div>
  );
}

export default App;
