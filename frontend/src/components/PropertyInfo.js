import React from 'react';
import './PropertyInfo.css';

const PropertyInfo = ({ property }) => {
  if (!property) return null;

  const {
    type = 'Unknown',
    price = 'N/A',
    currency = 'USD',
    location = {},
    confidence = 0,
    address = 'Location details not available',
    area = 'N/A',
    description = ''
  } = property;

  const getTypeIcon = (type) => {
    const icons = {
      'building': '🏢',
      'house': '🏠',
      'land': '🌱',
      'cafe': '☕',
      'apartment': '🏛️',
      'commercial': '🏪',
      'park': '🌳',
      'school': '🎓',
      'hospital': '🏥'
    };
    return icons[type?.toLowerCase()] || '📍';
  };

  const formattedPrice = typeof price === 'number' 
    ? `${currency} ${price.toLocaleString()}`
    : price;

  return (
    <div className="property-info-card">
      <div className="property-header">
        <span className="property-icon">{getTypeIcon(type)}</span>
        <div>
          <h2>{type}</h2>
          <p className="confidence">Confidence: {Math.round(confidence * 100)}%</p>
        </div>
      </div>

      <div className="property-price">
        <p className="price-label">Estimated Price</p>
        <p className="price-value">{formattedPrice}</p>
      </div>

      <div className="property-details">
        <div className="detail-item">
          <span className="detail-label">📍 Address</span>
          <span className="detail-value">{address}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">📏 Area</span>
          <span className="detail-value">{area}</span>
        </div>

        {description && (
          <div className="detail-item">
            <span className="detail-label">📝 Description</span>
            <span className="detail-value">{description}</span>
          </div>
        )}

        <div className="detail-item">
          <span className="detail-label">🌍 Coordinates</span>
          <span className="detail-value">
            {location.latitude?.toFixed(4)}, {location.longitude?.toFixed(4)}
          </span>
        </div>
      </div>

      <div className="property-actions">
        <button className="btn btn-primary">View Details</button>
        <button className="btn btn-secondary">Share</button>
      </div>
    </div>
  );
};

export default PropertyInfo;
