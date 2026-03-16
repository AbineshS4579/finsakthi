# 🌸 FinSakhi – Financial Literacy & Credit Readiness Evaluator for Women

A full-stack web application empowering rural and semi-urban women with financial literacy, credit simulation, micro-loan readiness checks, and government scheme guidance.

## 🎯 Supported Schemes
- **PMJDY** – Pradhan Mantri Jan Dhan Yojana
- **Mudra Yojana** – Pradhan Mantri Mudra Yojana (Shishu / Kishor / Tarun)
- **Stand-Up India** – For women entrepreneurs

## 🗂️ Project Structure
```
finsakhi/
├── server/                  ← Node.js + Express backend
│   ├── server.js
│   ├── data.json
│   └── package.json
└── smart-finance/           ← React frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Card.js
    │   ├── pages/
    │   │   ├── Profile.js       ← User onboarding
    │   │   ├── Dashboard.js     ← Main hub
    │   │   ├── Learning.js      ← Lessons + Quiz
    │   │   ├── CreditScore.js   ← Credit simulator
    │   │   ├── LoanChecker.js   ← Micro-loan readiness
    │   │   ├── GoalPlanner.js   ← Financial goal planner
    │   │   ├── SchemeRecommender.js ← Govt scheme finder
    │   │   └── Chatbot.js       ← Keyword chatbot
    │   ├── App.js
    │   └── App.css
    └── package.json
```

## 🚀 Setup Instructions

### 1. Backend Setup
```bash
cd server
npm install
node server.js
# → Server runs on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd smart-finance
npm install
npm start
# → App runs on http://localhost:3000
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/profile` | Save user profile |
| POST | `/api/credit-score` | Calculate credit score |
| POST | `/api/micro-loan-check` | Check loan readiness |
| POST | `/api/goal-planner` | Plan financial goal |
| GET | `/api/scheme/:occupation` | Get scheme recommendation |

## 🧮 Scoring Logic

### Credit Score (0–100)
| Condition | Points |
|-----------|--------|
| Savings > 20% of income | +40 |
| No existing loan | +30 |
| Stable income (≥ ₹5,000) | +20 |
| PMJDY account holder | +10 |

**Risk Levels:**
- ✅ **Low Risk**: Score ≥ 80 (Green)
- ⚠️ **Medium Risk**: Score 50–79 (Amber)  
- ❌ **High Risk**: Score < 50 (Red)

### Micro-Loan Readiness (EMI Ratio)
- **Ready**: Total EMI < 35% of income
- **Medium Risk**: EMI 35–50% of income
- **High Risk**: EMI > 50% of income

### Scheme Recommendations
| Occupation | Recommended Scheme |
|------------|-------------------|
| Student | Mudra Shishu (up to ₹50,000) |
| Salaried / Business | Mudra Kishor (₹50K–₹5L) |
| Self-employed / Entrepreneur | Stand-Up India (₹10L–₹1Cr) |
| No bank account | PMJDY |

## 💬 Chatbot Keywords
- `loan` → Loan information and micro-loan options
- `credit` → Credit score explanation
- `budget` → Budgeting tips (50-30-20 rule)
- `pmjdy` → Jan Dhan Yojana details
- `shg` → Self-Help Group information

## 🎨 Design System
- **Font**: Sora (headings) + Noto Sans (body)
- **Primary**: #2563EB | **Success**: #22C55E | **Warning**: #F59E0B | **Danger**: #EF4444
- **Fully responsive** – works on mobile, tablet, desktop
- **Zero external UI libraries** – plain CSS only

## 📱 Application Flow
```
Profile → Dashboard → Learning Module → Credit Score Simulator
       → Micro-Loan Check → Goal Planner → Scheme Recommender → Chatbot
```

## 🔧 Tech Stack
- **Frontend**: React 18, React Router DOM v6, Plain CSS
- **Backend**: Node.js, Express, CORS, JSON file storage
- **Logic**: Rule-based scoring (no ML/AI APIs)
