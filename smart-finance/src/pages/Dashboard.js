import React from 'react';
import { Link } from 'react-router-dom';

const modules = [
  { path: '/learning',          icon: '👩‍📚', title: 'Financial Learning',    desc: 'Lessons on budget, EMI & credit with quiz',           color: 'blue'   },
  { path: '/credit-score',      icon: '👩‍💻', title: 'Credit Score Simulator',desc: 'Simulate your credit score and get suggestions',      color: 'green'  },
  { path: '/loan-checker',      icon: '👩‍🌾', title: 'Micro-Loan Readiness',  desc: 'Check if you are ready for a micro-loan safely',      color: 'amber'  },
  { path: '/emi-calculator',    icon: '👩‍🏫', title: 'EMI Calculator',        desc: 'Calculate EMI with full repayment schedule',          color: 'purple' },
  { path: '/goal-planner',      icon: '🎯', title: 'Financial Goal Planner',desc: 'Know your savings timeline for any goal',             color: 'teal'   },
  { path: '/schemes',           icon: '🏛️', title: 'Scheme Finder',         desc: 'Find government schemes by your occupation',          color: 'rose'   },
  { path: '/smart-recommender', icon: '⭐', title: 'Smart Scheme Matcher',  desc: 'Real insurance & schemes matched to your credit score',color: 'star'   },
  { path: '/chatbot',           icon: '💬', title: 'FinSakhi Chatbot',      desc: 'Ask questions by typing or speaking',                 color: 'sky'    },
];

function Dashboard({ profile }) {
  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="dashboard-welcome">
          <h1>{greeting()}, {profile?.name}! 🌸</h1>
          <p>Welcome to your Financial Literacy Portal. Where would you like to start today?</p>
        </div>
        <div className="profile-summary">
          <div className="profile-chip">
            <span className="chip-icon">👤</span>
            <div>
              <strong>{profile?.occupation}</strong>
              <span>₹{Number(profile?.monthlyIncome).toLocaleString('en-IN')}/month</span>
            </div>
          </div>
          <div className={`pmjdy-badge ${profile?.pmjdy === 'yes' ? 'active' : 'inactive'}`}>
            {profile?.pmjdy === 'yes' ? '✅ PMJDY Member' : '⚠️ No PMJDY Account'}
          </div>
        </div>
      </div>

      {/* Profile stats */}
      <div className="stats-row">
        {[
          { label: 'Age Group',     value: profile?.ageGroup,                               icon: '🗓️' },
          { label: 'Occupation',    value: profile?.occupation,                              icon: '💼' },
          { label: 'Existing Loan', value: profile?.existingLoan === 'yes' ? 'Yes' : 'No',  icon: '🏦' },
          { label: 'PMJDY Status',  value: profile?.pmjdy === 'yes' ? 'Active' : 'Inactive',icon: '🏧' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <span className="stat-icon">{s.icon}</span>
            <div className="stat-info">
              <span className="stat-label">{s.label}</span>
              <strong className="stat-value">{s.value}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Smart Recommender Banner */}
      <Link to="/smart-recommender" className="featured-banner">
        <div className="featured-banner-left">
          <span className="featured-new-badge">✨ FEATURED</span>
          <h2>⭐ Smart Scheme &amp; Insurance Matcher</h2>
          <p>Enter your details and instantly get real government schemes, insurance policies and savings plans — matched to your credit score with official links.</p>
          <span className="featured-cta">Explore Now →</span>
        </div>
        <div className="featured-banner-icons">
          <span>🏛️</span><span>🛡️</span><span>💰</span><span>📋</span>
        </div>
      </Link>

      {/* All tools grid */}
      <h2 className="section-title">Your Financial Tools</h2>
      <div className="modules-grid">
        {modules.filter(m => m.path !== '/smart-recommender').map(mod => (
          <Link to={mod.path} key={mod.path} className={`module-card module-${mod.color}`}>
            <span className="module-icon">{mod.icon}</span>
            <div className="module-info">
              <h3>{mod.title}</h3>
              <p>{mod.desc}</p>
            </div>
            <span className="module-arrow">→</span>
          </Link>
        ))}
      </div>

      {/* Quick tips */}
      <div className="dashboard-tips">
        <h3>💡 Quick Financial Tips</h3>
        <div className="tips-row">
          <div className="tip-item">💰 Save at least 20% of your income every month</div>
          <div className="tip-item">📊 Keep EMI below 35% of income for loan safety</div>
          <div className="tip-item">🏦 Open a PMJDY account for better loan eligibility</div>
          <div className="tip-item">👭 Join a Self-Help Group for collective savings</div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
