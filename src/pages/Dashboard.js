import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import './Dashboard.css';

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await api.get('/admin/dashboard');
      setData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{data?.stats?.totalUsers || 0}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{data?.stats?.totalDrivers || 0}</div>
          <div className="stat-label">Total Drivers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{data?.stats?.activeDrivers || 0}</div>
          <div className="stat-label">Active Drivers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{data?.stats?.totalRides || 0}</div>
          <div className="stat-label">Total Rides</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{data?.stats?.todayRides || 0}</div>
          <div className="stat-label">Today's Rides</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹{data?.stats?.revenue || 0}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">₹{data?.stats?.todayRevenue || 0}</div>
          <div className="stat-label">Today's Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{data?.stats?.pendingDrivers || 0}</div>
          <div className="stat-label">Pending Approvals</div>
        </div>
      </div>

      <div className="recent-section">
        <h2>Recent Rides</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Passenger</th>
                <th>Driver</th>
                <th>Pickup</th>
                <th>Destination</th>
                <th>Fare</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentRides?.map(ride => (
                <tr key={ride.id}>
                  <td>#{ride.id}</td>
                  <td>{ride.passenger_name}</td>
                  <td>{ride.driver_name || 'N/A'}</td>
                  <td>{ride.pickup_address}</td>
                  <td>{ride.dest_address}</td>
                  <td>₹{ride.fare}</td>
                  <td><span className={`status ${ride.status}`}>{ride.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
