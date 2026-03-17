const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

function readData() {
  if (!fs.existsSync(DATA_FILE)) return { profiles: [], creditScores: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// POST /api/profile
app.post('/api/profile', (req, res) => {
  const data = readData();
  const profile = { ...req.body, id: Date.now(), createdAt: new Date().toISOString() };
  data.profiles.push(profile);
  writeData(data);
  res.json({ success: true, profile });
});

// POST /api/credit-score
app.post('/api/credit-score', (req, res) => {
  const { income, emi, savings, pmjdy, existingLoan } = req.body;
  let score = 0;
  const suggestions = [];

  const savingsRate = income > 0 ? (savings / income) * 100 : 0;
  if (savingsRate > 20) {
    score += 40;
  } else {
    suggestions.push('Try to save more than 20% of your monthly income to improve your credit score.');
  }

  if (!existingLoan || existingLoan === 'no') {
    score += 30;
  } else {
    suggestions.push('Clearing existing loans will significantly improve your credit readiness.');
  }

  if (income >= 5000) {
    score += 20;
  } else {
    suggestions.push('Building a stable income source will strengthen your credit profile.');
  }

  if (pmjdy === 'yes') {
    score += 10;
  } else {
    suggestions.push('Opening a PMJDY account will help establish your banking history and improve eligibility.');
  }

  let riskLevel;
  if (score >= 80) riskLevel = 'Low';
  else if (score >= 50) riskLevel = 'Medium';
  else riskLevel = 'High';

  if (suggestions.length === 0) suggestions.push('Excellent! Keep maintaining your financial discipline.');

  res.json({ score, riskLevel, suggestions });
});

// POST /api/micro-loan-check
app.post('/api/micro-loan-check', (req, res) => {
  const { income, existingEmi, newEmi } = req.body;
  const totalEmi = (parseFloat(existingEmi) || 0) + (parseFloat(newEmi) || 0);
  const ratio = income > 0 ? (totalEmi / income) * 100 : 100;

  let status, advice;
  if (ratio < 35) {
    status = 'Ready';
    advice = `Your total EMI burden is ${ratio.toFixed(1)}% of income (below 35%). You are eligible for micro-loan. Apply with confidence through your nearest bank or SHG.`;
  } else if (ratio <= 50) {
    status = 'Medium Risk';
    advice = `Your EMI burden is ${ratio.toFixed(1)}% of income. This is manageable but borderline. Try reducing existing EMIs or increasing income before applying.`;
  } else {
    status = 'High Risk';
    advice = `Your EMI burden is ${ratio.toFixed(1)}% of income (above 50%). It is risky to take a new loan now. Focus on repaying existing loans first.`;
  }

  res.json({ status, ratio: ratio.toFixed(1), advice });
});

// POST /api/goal-planner
app.post('/api/goal-planner', (req, res) => {
  const { income, monthlySavings, goalAmount, goalType } = req.body;
  const months = monthlySavings > 0 ? Math.ceil(goalAmount / monthlySavings) : null;

  const schemeMap = {
    Business: 'Pradhan Mantri Mudra Yojana (Kishor/Tarun)',
    Education: 'Vidya Lakshmi Education Loan Scheme',
    Emergency: 'PMJDY Overdraft Facility',
    default: 'Pradhan Mantri Jan Dhan Yojana'
  };

  const schemeSuggestion = schemeMap[goalType] || schemeMap.default;
  let advice = '';

  if (!months) {
    advice = 'Please start saving a portion of your income each month. Even small amounts add up over time.';
  } else if (months <= 6) {
    advice = `You can reach your ${goalType} goal in ${months} months! Stay consistent and avoid unnecessary expenses.`;
  } else if (months <= 24) {
    advice = `Your goal is achievable in ${months} months. Consider if ${schemeSuggestion} can supplement your savings.`;
  } else {
    advice = `It will take ${months} months at current savings. Try to increase your savings rate or explore ${schemeSuggestion} for faster achievement.`;
  }

  res.json({ monthsRequired: months, schemeSuggestion, advice });
});

// GET /api/scheme/:occupation
app.get('/api/scheme/:occupation', (req, res) => {
  const { occupation } = req.params;
  const schemes = {
    Student: {
      name: 'PM Mudra Yojana – Shishu',
      description: 'Loans up to ₹50,000 for students and micro-entrepreneurs starting their journey. No collateral required.',
      benefit: 'Loan up to ₹50,000',
      eligibility: 'Students, First-time borrowers',
      link: 'https://mudra.org.in'
    },
    Business: {
      name: 'PM Mudra Yojana – Kishor',
      description: 'Loans from ₹50,000 to ₹5 Lakh for established micro-businesses seeking to expand.',
      benefit: 'Loan ₹50,000 – ₹5 Lakh',
      eligibility: 'Small business owners',
      link: 'https://mudra.org.in'
    },
    Entrepreneur: {
      name: 'Stand-Up India Scheme',
      description: 'Bank loans between ₹10 Lakh and ₹1 Crore for SC/ST and women entrepreneurs for greenfield enterprises.',
      benefit: 'Loan ₹10 Lakh – ₹1 Crore',
      eligibility: 'Women, SC/ST entrepreneurs',
      link: 'https://standupmitra.in'
    },
    NoBankAccount: {
      name: 'Pradhan Mantri Jan Dhan Yojana',
      description: 'Zero-balance savings account with RuPay Debit Card, ₹2 Lakh accident insurance, and ₹30,000 life cover.',
      benefit: 'Zero balance account + insurance',
      eligibility: 'All Indian citizens',
      link: 'https://pmjdy.gov.in'
    }
  };

  const occupationMap = {
    Student: 'Student',
    Salaried: 'Business',
    'Self-employed': 'Entrepreneur',
    Business: 'Business',
    Entrepreneur: 'Entrepreneur'
  };

  const key = occupationMap[occupation] || 'NoBankAccount';
  res.json(schemes[key] || schemes.NoBankAccount);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
