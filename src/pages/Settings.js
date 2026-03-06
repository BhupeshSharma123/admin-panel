import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import './Settings.css';

function Settings() {
  const [settings, setSettings] = useState({
    base_fare: 35,
    per_km_rate: 15,
    per_minute_rate: 2,
    minimum_fare: 50,
    cancellation_fee: 50,
    commission_rate: 20
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await api.get('/admin/settings');
      setSettings(data.settings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/admin/settings', settings);
      alert('Settings updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: parseFloat(value) || 0 }));
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="settings">
      <h1>System Settings</h1>
      
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="form-group">
          <label>Base Fare (₹)</label>
          <input
            type="number"
            value={settings.base_fare}
            onChange={(e) => handleChange('base_fare', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Per KM Rate (₹)</label>
          <input
            type="number"
            value={settings.per_km_rate}
            onChange={(e) => handleChange('per_km_rate', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Per Minute Rate (₹)</label>
          <input
            type="number"
            value={settings.per_minute_rate}
            onChange={(e) => handleChange('per_minute_rate', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Minimum Fare (₹)</label>
          <input
            type="number"
            value={settings.minimum_fare}
            onChange={(e) => handleChange('minimum_fare', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Cancellation Fee (₹)</label>
          <input
            type="number"
            value={settings.cancellation_fee}
            onChange={(e) => handleChange('cancellation_fee', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Commission Rate (%)</label>
          <input
            type="number"
            value={settings.commission_rate}
            onChange={(e) => handleChange('commission_rate', e.target.value)}
            required
          />
        </div>

        <button type="submit" className="save-btn" disabled={saving}>
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}

export default Settings;
