import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import './Common.css';

function Rides() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchRides();
  }, [page, search, statusFilter]);

  const fetchRides = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/rides', { 
        params: { page, search, status: statusFilter } 
      });
      setRides(data.rides);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Rides Management</h1>
        <div className="filters">
          <input
            type="text"
            placeholder="Search rides..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="search-input"
          />
          <select 
            value={statusFilter} 
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="filter-select"
          >
            <option value="">All Status</option>
            <option value="requested">Requested</option>
            <option value="confirmed">Confirmed</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Passenger</th>
                  <th>Driver</th>
                  <th>Pickup</th>
                  <th>Destination</th>
                  <th>Distance</th>
                  <th>Fare</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {rides.map(ride => (
                  <tr key={ride.id}>
                    <td>#{ride.id}</td>
                    <td>{ride.passenger_name}</td>
                    <td>{ride.driver_name || 'N/A'}</td>
                    <td>{ride.pickup_address}</td>
                    <td>{ride.dest_address}</td>
                    <td>{ride.distance_km} km</td>
                    <td>₹{ride.fare}</td>
                    <td>
                      <span className={`status ${ride.status}`}>
                        {ride.status}
                      </span>
                    </td>
                    <td>{new Date(ride.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </button>
            <span>Page {page} of {pagination.pages}</span>
            <button 
              onClick={() => setPage(p => p + 1)}
              disabled={page >= pagination.pages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Rides;
