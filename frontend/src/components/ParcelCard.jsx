import React from 'react';

const STATUS_COLORS = {
  booked: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  'in-transit': { bg: '#fef3c7', text: '#b45309', border: '#fcd34d' },
  'out-for-delivery': { bg: '#ede9fe', text: '#6d28d9', border: '#c4b5fd' },
  delivered: { bg: '#d1fae5', text: '#047857', border: '#6ee7b7' },
  cancelled: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' },
};

const ParcelCard = ({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) => {
  const badgeStyle = STATUS_COLORS[status] || {
    bg: '#f3f4f6',
    text: '#374151',
    border: '#d1d5db',
  };

  return (
    <div className="parcel-card">
      <div className="parcel-card-header">
        <span className="tracking-id">{trackingId}</span>
        <div className="badge-group">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span
            className="status-badge"
            style={{
              backgroundColor: badgeStyle.bg,
              color: badgeStyle.text,
              borderColor: badgeStyle.border,
            }}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-card-body">
        <div className="parcel-field">
          <span className="field-label">Destination</span>
          <span className="field-value">{destinationCity}</span>
        </div>
        <div className="parcel-field">
          <span className="field-label">Weight</span>
          <span className="field-value">{weightKg} kg</span>
        </div>
        <div className="parcel-field">
          <span className="field-label">Service</span>
          <span className="field-value">{serviceType}</span>
        </div>
        <div className="parcel-field">
          <span className="field-label">Charge</span>
          <span className="field-value">₹{charge}</span>
        </div>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-footer">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel Parcel
          </button>
        </div>
      )}
    </div>
  );
};

export default ParcelCard;
