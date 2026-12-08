import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const AgentPanel = () => {
  const { user, token } = useAuth();
  const [parcelId, setParcelId] = useState('');
  const [nextStatus, setNextStatus] = useState('in-transit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (user?.role !== 'agent') {
    return <Navigate to="/my-parcels" replace />;
  }

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const data = await apiRequest(`/api/v1/parcels/${parcelId.trim()}/status`, {
        method: 'PATCH',
        token,
        body: { status: nextStatus },
      });
      setMessage(
        `Updated parcel ${data.parcel.trackingId} status to "${data.parcel.status}".`
      );
      setParcelId('');
    } catch (err) {
      setError(err.message || 'Failed to update parcel status.');
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1>Agent Operations Panel</h1>
        <p className="subtitle">
          Lazy-loaded agent workspace for updating parcel transit statuses.
        </p>

        <div className="placeholder-box">
          <strong>Status Update Console</strong>
          <p>
            Allowed progression: <code>booked</code> &rarr; <code>in-transit</code> &rarr;{' '}
            <code>out-for-delivery</code> &rarr; <code>delivered</code>
          </p>
        </div>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleStatusUpdate} className="form">
          <div className="form-group">
            <label htmlFor="parcelId">Parcel ID (MongoDB _id)</label>
            <input
              id="parcelId"
              type="text"
              value={parcelId}
              onChange={(e) => setParcelId(e.target.value)}
              required
              placeholder="Enter parcel _id"
            />
          </div>

          <div className="form-group">
            <label htmlFor="nextStatus">Next Status</label>
            <select
              id="nextStatus"
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value)}
            >
              <option value="in-transit">in-transit</option>
              <option value="out-for-delivery">out-for-delivery</option>
              <option value="delivered">delivered</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Update Parcel Status
          </button>
        </form>
      </div>
    </div>
  );
};

export default AgentPanel;
