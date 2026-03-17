import React, { useState, useEffect } from 'react';
import Card from '../components/Card';

const BASE_URL = 'http://localhost:5000';

const allSchemes = {
  Student: {
    name: 'PM Mudra Yojana – Shishu',
    icon: '🎓',
    description: 'Loans up to ₹50,000 for students and micro-entrepreneurs starting their journey. No collateral required.',
    benefit: 'Loan up to ₹50,000',
    eligibility: 'Students, First-time borrowers',
    steps: ['Visit nearest bank or MFI', 'Fill Mudra loan application form', 'Submit KYC and business plan', 'Loan disbursed within 7–10 days'],
    color: 'blue',
  },
  Business: {
    name: 'PM Mudra Yojana – Kishor',
    icon: '🏪',
    description: 'Loans from ₹50,000 to ₹5 Lakh for established micro-businesses seeking to expand.',
    benefit: 'Loan ₹50,000 – ₹5 Lakh',
    eligibility: 'Small business owners',
    steps: ['Prepare a 2-year business plan', 'Visit any nationalized bank', 'Submit income proof and KYC', 'Await credit assessment'],
    color: 'green',
  },
  Entrepreneur: {
    name: 'Stand-Up India Scheme',
    icon: '🚀',
    description: 'Bank loans between ₹10 Lakh and ₹1 Crore for SC/ST and women entrepreneurs for greenfield enterprises.',
    benefit: 'Loan ₹10 Lakh – ₹1 Crore',
    eligibility: 'Women, SC/ST entrepreneurs',
    steps: ['Register on standupmitra.in', 'Get mentorship and training', 'Apply through SIDBI network', 'Loan approval for new enterprise'],
    color: 'purple',
  },
  NoBankAccount: {
    name: 'Pradhan Mantri Jan Dhan Yojana',
    icon: '🏦',
    description: 'Zero-balance savings account with RuPay Debit Card, ₹2 Lakh accident insurance, and ₹30,000 life cover.',
    benefit: 'Zero balance account + ₹2L insurance',
    eligibility: 'All Indian citizens',
    steps: ['Visit nearest bank branch', 'Carry Aadhaar and photo', 'Fill account opening form', 'Get RuPay debit card instantly'],
    color: 'amber',
  },
};

const occupationMap = {
  Student: 'Student',
  Salaried: 'Business',
  'Self-employed': 'Entrepreneur',
  Business: 'Business',
  Entrepreneur: 'Entrepreneur',
};

function SchemeRecommender({ profile }) {
  const [selectedOccupation, setSelectedOccupation] = useState(profile?.occupation || 'Student');
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchScheme = async (occ) => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/scheme/${occ}`);
      const data = await res.json();
      setScheme(data);
    } catch {
      const key = occupationMap[occ] || 'NoBankAccount';
      setScheme(allSchemes[key]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchScheme(selectedOccupation);
  }, [selectedOccupation]);

  const occupations = ['Student', 'Salaried', 'Self-employed', 'Business', 'Entrepreneur'];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🏛️ Scheme Recommender</h1>
        <p>Find the right government scheme based on your occupation and needs</p>
      </div>

      <Card icon="👤" title="Select Your Occupation">
        <div className="occupation-tabs">
          {occupations.map(occ => (
            <button
              key={occ}
              className={`occ-tab ${selectedOccupation === occ ? 'active' : ''}`}
              onClick={() => setSelectedOccupation(occ)}
            >
              {occ}
            </button>
          ))}
        </div>
      </Card>

      {loading && <div className="loading-state">🔍 Finding best scheme for you...</div>}

      {scheme && !loading && (
        <div className="scheme-details">
          <div className={`scheme-hero scheme-${allSchemes[occupationMap[selectedOccupation] || 'NoBankAccount']?.color || 'blue'}`}>
            <span className="scheme-hero-icon">{allSchemes[occupationMap[selectedOccupation] || 'NoBankAccount']?.icon || '🏛️'}</span>
            <div className="scheme-hero-text">
              <h2>{scheme.name}</h2>
              <p>{scheme.description}</p>
            </div>
            <div className="scheme-hero-badge">{scheme.benefit}</div>
          </div>

          <div className="scheme-info-grid">
            <Card icon="✅" title="Eligibility">
              <p className="scheme-eligibility">{scheme.eligibility}</p>
            </Card>
            <Card icon="🪜" title="How to Apply">
              <ol className="steps-list">
                {(allSchemes[occupationMap[selectedOccupation] || 'NoBankAccount']?.steps || []).map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </Card>
          </div>

          <Card icon="📋" title="All Available Schemes">
            <div className="all-schemes-grid">
              {Object.entries(allSchemes).map(([key, s]) => (
                <div key={key} className={`mini-scheme-card scheme-mini-${s.color}`}>
                  <span>{s.icon}</span>
                  <div>
                    <strong>{s.name}</strong>
                    <p>{s.benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

export default SchemeRecommender;
