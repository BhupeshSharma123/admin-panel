import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import './Common.css';

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchDrivers();
  }, [page, search, statusFilter]);

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/drivers', { 
        params: { page, search, status: statusFilter } 
      });
      setDrivers(data.drivers);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    const reason = status === 'rejected' 
      ? prompt('Enter rejection reason:') 
      : null;
    
    if (status === 'rejected' && !reason) return;

    try {
      await api.put(`/admin/drivers/${id}/status`, { status, rejection_reason: reason });
      fetchDrivers();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this driver?')) return;
    
    try {
      await api.delete(`/admin/drivers/${id}`);
      fetchDrivers();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete driver');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Drivers Management</h1>
        <div className="filters">
          <input
            type="text"
            placeholder="Search drivers..."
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
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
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
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Vehicle</th>
                  <th>Status</th>
                  <th>Online</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {drivers.map(driver => (
                  <tr key={driver.id}>
                    <td>#{driver.id}</td>
                    <td>{driver.name}</td>
                    <td>{driver.email}</td>
                    <td>{driver.phone || 'N/A'}</td>
                    <td>{driver.vehicle_model || 'N/A'}</td>
                    <td>
                      <span className={`status ${driver.status}`}>
                        {driver.status}
                      </span>
                    </td>
                    <td>{driver.is_available ? '🟢' : '⚫'}</td>
                    <td>⭐ {driver.rating}</td>
                    <td>
                      <div className="action-buttons">
                        {driver.status === 'pending' && (
                          <>
                            <button 
                              className="btn-approve"
                              onClick={() => handleStatusChange(driver.id, 'approved')}
                            >
                              Approve
                            </button>
                            <button 
                              className="btn-reject"
                              onClick={() => handleStatusChange(driver.id, 'rejected')}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        <button 
                          className="btn-delete"
                          onClick={() => handleDelete(driver.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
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

export default Drivers;
