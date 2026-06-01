import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

const tips = [
  "💧 Water your crops early morning to reduce evaporation.",
  "🌱 Crop rotation improves soil health and reduces pests.",
  "☀️ Track seasonal patterns to optimize planting schedules.",
  "🧪 Test your soil regularly for the best yield outcomes.",
  "🌾 Harvesting at peak maturity maximizes nutrition and price.",
];

function Dashboard() {
  const [tipIndex, setTipIndex] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(i => (i + 1) % tips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const hour = time.getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const stats = [
    { label: 'Total Farms', value: '—', icon: '🌾', color: 'green', trend: 'View in My Farms' },
    { label: 'Today\'s Date', value: time.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }), icon: '📅', color: 'gold', trend: time.toLocaleDateString('en-IN', { weekday: 'long' }) },
    { label: 'Season', value: 'Kharif', icon: '🌦️', color: 'blue', trend: 'Jun – Nov' },
    { label: 'Tip of Day', value: '💡', icon: '🧠', color: 'green', trend: 'See below' },
  ];

  return (
    <>
      <div className="page-bg" />
      <div className="app-layout">
        <Navbar />
        <main className="main-content">

          {/* Welcome Card */}
          <div className="welcome-card">
            <div className="welcome-greeting">🌤️ {greeting}</div>
            <h1 className="welcome-title">Welcome to AgriManage 🌱</h1>
            <p className="welcome-sub">
              Your complete farm management platform. Track your farms, monitor crops, and grow smarter.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div
                className={`stat-card ${s.color}`}
                key={s.label}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`stat-icon ${s.color}`}>{s.icon}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-trend">{s.trend}</div>
              </div>
            ))}
          </div>

          {/* Tip Banner */}
          <div
            className="card card-glow-green mb-32"
            style={{
              background: 'rgba(34,197,94,0.06)',
              borderColor: 'var(--accent-green-border)',
              transition: 'all 0.5s ease',
            }}
          >
            <div style={{ fontSize: '13px', color: 'var(--accent-green)', fontWeight: '600', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              💡 Farmer's Tip
            </div>
            <p style={{ fontSize: '15px', color: 'var(--text-primary)', fontWeight: '500' }}>
              {tips[tipIndex]}
            </p>
          </div>

          {/* Page Title */}
          <div className="page-header mb-16" style={{ marginBottom: '16px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              Quick Actions
            </h2>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <Link to="/add-farm" className="quick-action-card" style={{ animationDelay: '0.1s' }}>
              <div className="quick-action-icon">➕</div>
              <div className="quick-action-label">Add New Farm</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Register a farm</div>
            </Link>
            <Link to="/my-farms" className="quick-action-card" style={{ animationDelay: '0.2s' }}>
              <div className="quick-action-icon">🌾</div>
              <div className="quick-action-label">My Farms</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>View & manage</div>
            </Link>
            <div className="quick-action-card" style={{ animationDelay: '0.3s', cursor: 'default' }}>
              <div className="quick-action-icon">📊</div>
              <div className="quick-action-label">Analytics</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Coming soon</div>
            </div>
            <div className="quick-action-card" style={{ animationDelay: '0.4s', cursor: 'default' }}>
              <div className="quick-action-icon">🌦️</div>
              <div className="quick-action-label">Weather</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Coming soon</div>
            </div>
          </div>

        </main>
      </div>
    </>
  );
}

export default Dashboard;