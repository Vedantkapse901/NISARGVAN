import React from 'react'
import './PlotDetails.css'

function PlotDetails({ plot, onClose }) {
  if (!plot) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content plot-details-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="plot-details-header">
          <h2>{plot.plotName || plot.name}</h2>
          <span className={`group-badge group-${plot.group}`}>{plot.group}</span>
        </div>

        <div className="plot-details-body">
          <div className="detail-section">
            <h3>Property Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Size</label>
                <span className="value">{plot.size || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Plot ID</label>
                <span className="value">{plot.plotId || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <label>Group</label>
                <span className="value">{plot.group}</span>
              </div>
              <div className="detail-item">
                <label>Status</label>
                <span className={`value status-${plot.status?.toLowerCase()}`}>
                  {plot.status || 'Available'}
                </span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Pricing</h3>
            <div className="detail-item price-item">
              <label>Price</label>
              <span className="value price">₹ {plot.price?.toLocaleString() || 'Contact for Price'}</span>
            </div>
          </div>

          {plot.location && (
            <div className="detail-section">
              <h3>Location</h3>
              <p className="location-text">{plot.location}</p>
            </div>
          )}

          {plot.amenities && plot.amenities.length > 0 && (
            <div className="detail-section">
              <h3>Amenities</h3>
              <ul className="amenities-list">
                {plot.amenities.map((amenity, index) => (
                  <li key={index}>
                    <span className="amenity-icon">✓</span>
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {plot.description && (
            <div className="detail-section">
              <h3>Description</h3>
              <p className="description-text">{plot.description}</p>
            </div>
          )}
        </div>

        <div className="plot-details-footer">
          <button className="btn btn-primary">Inquire Now</button>
          <button className="btn btn-secondary">Schedule Visit</button>
        </div>
      </div>
    </div>
  )
}

export default PlotDetails
