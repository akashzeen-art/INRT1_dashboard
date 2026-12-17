import { useState, useEffect } from 'react';
import { formatDate } from './utils';

const API = 'https://drishhya.com/api/user-journey/counts';

const METRICS = [
  { key: 'totalVisits',         label: 'Total Visits',          icon: '👁️',  color: '#667eea' },
  { key: 'mobileEnteredCount',  label: 'Mobile Entered',        icon: '📱',  color: '#10b981' },
  { key: 'languageClickedCount',label: 'Language Clicked',      icon: '🌐',  color: '#f59e0b' },
  { key: 'bothCount',           label: 'Both (Mobile+Language)',icon: '✅',  color: '#8b5cf6' },
];

function today() { return formatDate(new Date()); }

export default function UserJourneyPage({ onLogout, onNavigate }) {
  const [startDate, setStartDate] = useState(today());
  const [endDate, setEndDate]     = useState(today());
  const [data, setData]           = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  async function fetchData(s, e) {
    setLoading(true);
    setError('');
    setData(null);
    try {
      const res = await fetch(`${API}?startDate=${s}&endDate=${e}`);
      if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);
      const json = await res.json();
      setData(Array.isArray(json) ? json : (json ? [json] : []));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(startDate, endDate); }, []);

  function handleView() { fetchData(startDate, endDate); }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>📊 INTR1 Dashboard</h1>
          <nav className="app-nav">
            <button className="nav-btn" onClick={() => onNavigate('reports')}>Reports</button>
            <button className="nav-btn active">User Journey</button>
          </nav>
        </div>
        <button className="logout-button" onClick={onLogout}>Logout</button>
      </header>

      <section className="filters-section">
        <div className="date-filters">
          <div className="date-input-group">
            <label>Start Date:</label>
            <input type="date" className="date-input" value={startDate}
              onChange={e => setStartDate(e.target.value)} />
          </div>
          <div className="date-input-group">
            <label>End Date:</label>
            <input type="date" className="date-input" value={endDate}
              onChange={e => setEndDate(e.target.value)} />
          </div>
          <button className="view-button" onClick={handleView} disabled={loading}>
            {loading ? 'Loading…' : 'View'}
          </button>
        </div>
      </section>

      {loading && (
        <div className="loading-indicator">
          <div className="spinner" />
          <p>Loading user journey data…</p>
        </div>
      )}

      {error && <div className="error-banner">{error}</div>}

      {data && !loading && data.length === 0 && (
        <div className="empty-state">No data available for the selected date range.</div>
      )}

      {data && !loading && data.length > 0 && (
        <div className="uj-portals">
          {data.filter(p => p.portalId === 1054).map(portal => (
            <div key={portal.portalId} className="uj-portal-section">
              <div className="uj-portal-header">Portal ID: {portal.portalId}</div>
              <div className="uj-cards">
                {METRICS.map(m => (
                  <div key={m.key} className="uj-card" style={{ '--uj-color': m.color }}>
                    <div className="uj-card-icon">{m.icon}</div>
                    <div className="uj-card-value">{(portal[m.key] ?? 0).toLocaleString()}</div>
                    <div className="uj-card-label">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
