import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/dashboard',         label: 'Dashboard',   icon: '🏠' },
  { path: '/learning',          label: 'Learn',       icon: '📚' },
  { path: '/credit-score',      label: 'Credit',      icon: '📊' },
  { path: '/loan-checker',      label: 'Loan',        icon: '💰' },
  { path: '/emi-calculator',    label: 'EMI Calc',    icon: '🧮' },
  { path: '/goal-planner',      label: 'Goals',       icon: '🎯' },
  { path: '/schemes',           label: 'Schemes',     icon: '🏛️' },
  { path: '/smart-recommender', label: 'Smart Match', icon: '⭐' },
  { path: '/chatbot',           label: 'Chat',        icon: '💬' },
];

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🌸</span>
        <span className="brand-text">FinSakhi</span>
        <span className="brand-sub">Financial Literacy Portal</span>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? '✕' : '☰'}
      </button>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map(item => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''} ${item.path === '/smart-recommender' ? 'nav-link-star' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export default Navbar;
