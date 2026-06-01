import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const handleLogout = () => {
  localStorage.removeItem('token');
  window.location.href = '/';
};

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏡' },
  { to: '/my-farms', label: 'My Farms', icon: '🌾' },
  { to: '/add-farm', label: 'Add Farm', icon: '➕' },
];

function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="sidebar-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle Sidebar"
      >
        {open ? '✕' : '☰'}
      </button>

      {/* Overlay */}
      <div
        className={`sidebar-overlay ${open ? 'open' : ''}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`sidebar ${open ? 'open' : ''}`}>
        {/* Logo */}
        <Link to="/dashboard" className="sidebar-logo" onClick={() => setOpen(false)}>
          <div className="sidebar-logo-icon">🌱</div>
          <div>
            <div className="sidebar-logo-text">AgriManage</div>
            <span className="sidebar-logo-sub">Farm Management</span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={location.pathname === item.to ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              <span className="nav-icon" style={{ fontSize: '18px' }}>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">🧑‍🌾</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">Farmer</div>
              <div className="sidebar-user-role">Farm Manager</div>
            </div>
          </div>
          <button className="nav-link btn btn-danger" style={{ width: '100%', marginTop: '4px' }} onClick={handleLogout}>
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
