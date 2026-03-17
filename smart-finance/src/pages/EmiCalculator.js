import React, { useState } from 'react';
import Card from '../components/Card';
import { speak, stopSpeaking } from '../hooks/useVoice';

function EmiCalculator() {
  const [form, setForm] = useState({ principal: '', rate: '', tenure: '', tenureType: 'months' });
  const [result, setResult] = useState(null);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [schedule, setSchedule] = useState([]);
  const [showSchedule, setShowSchedule] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const calculate = () => {
    const P = parseFloat(form.principal);
    const annualRate = parseFloat(form.rate);
    const months = form.tenureType === 'years' ? parseFloat(form.tenure) * 12 : parseFloat(form.tenure);
    if (!P || !annualRate || !months) return;

    const r = annualRate / 12 / 100;
    const emi = r === 0 ? P / months : (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - P;

    // Build amortization schedule
    let balance = P;
    const sched = [];
    for (let i = 1; i <= Math.min(months, 24); i++) {
      const interest = balance * r;
      const principal = emi - interest;
      balance -= principal;
      sched.push({
        month: i,
        emi: emi.toFixed(0),
        principal: principal.toFixed(0),
        interest: interest.toFixed(0),
        balance: Math.max(0, balance).toFixed(0),
      });
    }

    setResult({ emi: emi.toFixed(2), totalPayment: totalPayment.toFixed(2), totalInterest: totalInterest.toFixed(2), months, principal: P });
    setSchedule(sched);

    if (autoSpeak) {
      speak(`Your EMI is ${Math.round(emi)} rupees per month. Total payment over ${months} months is ${Math.round(totalPayment)} rupees. Total interest paid is ${Math.round(totalInterest)} rupees.`);
    }
  };

  const percentage = result ? ((result.totalInterest / result.totalPayment) * 100).toFixed(1) : 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>🧮 EMI Calculator</h1>
            <p>Calculate your monthly installment and see full repayment breakdown</p>
          </div>
          <label className="toggle-label">
            <input type="checkbox" checked={autoSpeak} onChange={e => { setAutoSpeak(e.target.checked); if (!e.target.checked) stopSpeaking(); }} />
            <span className="toggle-slider"></span>
            <span>🔊 Read Results</span>
          </label>
        </div>
      </div>

      <div className="two-col-layout">
        <Card icon="🧮" title="Loan Details">
          <div className="emi-form">
            <div className="form-group">
              <label className="form-label">Loan Amount (₹)</label>
              <input type="number" name="principal" value={form.principal} onChange={handleChange} className="form-input" placeholder="e.g. 100000" min="0" />
              <input type="range" min="1000" max="1000000" step="1000" value={form.principal || 1000} onChange={e => setForm({ ...form, principal: e.target.value })} className="range-slider" />
              <div className="range-labels"><span>₹1,000</span><span>₹10,00,000</span></div>
            </div>

            <div className="form-group">
              <label className="form-label">Annual Interest Rate (%)</label>
              <input type="number" name="rate" value={form.rate} onChange={handleChange} className="form-input" placeholder="e.g. 12" min="0" max="50" step="0.1" />
              <input type="range" min="1" max="30" step="0.5" value={form.rate || 1} onChange={e => setForm({ ...form, rate: e.target.value })} className="range-slider" />
              <div className="range-labels"><span>1%</span><span>30%</span></div>
            </div>

            <div className="form-group">
              <label className="form-label">Loan Tenure</label>
              <div className="tenure-row">
                <input type="number" name="tenure" value={form.tenure} onChange={handleChange} className="form-input" placeholder="e.g. 24" min="1" />
                <select name="tenureType" value={form.tenureType} onChange={handleChange} className="form-select tenure-select">
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary btn-full" onClick={calculate}>
              🧮 Calculate EMI
            </button>
          </div>

          <div className="loan-presets">
            <p className="preset-label">Quick Presets (Mudra Loan)</p>
            <div className="preset-chips">
              {[
                { label: 'Shishu ₹50K', p: 50000, r: 10, t: 36 },
                { label: 'Kishor ₹2L', p: 200000, r: 11, t: 48 },
                { label: 'Tarun ₹5L', p: 500000, r: 12, t: 60 },
              ].map(pr => (
                <button key={pr.label} className="preset-chip"
                  onClick={() => { setForm({ principal: pr.p, rate: pr.r, tenure: pr.t, tenureType: 'months' }); }}>
                  {pr.label}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {result && (
          <div className="result-panel">
            <Card icon="📊" title="EMI Breakdown">
              <div className="emi-result-hero">
                <div className="emi-main-amount">
                  <span className="emi-label">Monthly EMI</span>
                  <span className="emi-amount">₹{Number(result.emi).toLocaleString('en-IN')}</span>
                </div>
                <div className="emi-donut-container">
                  <svg viewBox="0 0 120 120" className="emi-donut">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#E5E7EB" strokeWidth="16" />
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#2563EB" strokeWidth="16"
                      strokeDasharray={`${(result.principal / result.totalPayment) * 314} 314`}
                      strokeDashoffset="78.5" strokeLinecap="round" />
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#EF4444" strokeWidth="16"
                      strokeDasharray={`${(result.totalInterest / result.totalPayment) * 314} 314`}
                      strokeDashoffset={`${78.5 - (result.principal / result.totalPayment) * 314}`}
                      strokeLinecap="round" />
                    <text x="60" y="56" textAnchor="middle" fontSize="11" fill="#6B7280">Interest</text>
                    <text x="60" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">{percentage}%</text>
                  </svg>
                </div>
              </div>

              <div className="emi-stats-grid">
                <div className="emi-stat emi-stat-blue">
                  <span className="emi-stat-label">Principal</span>
                  <strong>₹{Number(result.principal).toLocaleString('en-IN')}</strong>
                </div>
                <div className="emi-stat emi-stat-red">
                  <span className="emi-stat-label">Total Interest</span>
                  <strong>₹{Number(result.totalInterest).toLocaleString('en-IN')}</strong>
                </div>
                <div className="emi-stat emi-stat-green">
                  <span className="emi-stat-label">Total Payment</span>
                  <strong>₹{Number(result.totalPayment).toLocaleString('en-IN')}</strong>
                </div>
                <div className="emi-stat emi-stat-amber">
                  <span className="emi-stat-label">Tenure</span>
                  <strong>{result.months} months</strong>
                </div>
              </div>

              <button className="speak-result-btn" onClick={() => speak(`Your EMI is ${Math.round(result.emi)} rupees per month. Total interest is ${Math.round(result.totalInterest)} rupees.`)}>
                🔊 Hear Result
              </button>

              <button className="btn btn-outline btn-full schedule-toggle-btn" onClick={() => setShowSchedule(!showSchedule)}>
                {showSchedule ? '▲ Hide' : '▼ Show'} Repayment Schedule
              </button>
            </Card>

            {showSchedule && (
              <Card icon="📅" title="Repayment Schedule (First 24 months)">
                <div className="schedule-table-wrap">
                  <table className="schedule-table">
                    <thead>
                      <tr><th>Month</th><th>EMI</th><th>Principal</th><th>Interest</th><th>Balance</th></tr>
                    </thead>
                    <tbody>
                      {schedule.map(row => (
                        <tr key={row.month}>
                          <td>{row.month}</td>
                          <td>₹{Number(row.emi).toLocaleString('en-IN')}</td>
                          <td className="td-blue">₹{Number(row.principal).toLocaleString('en-IN')}</td>
                          <td className="td-red">₹{Number(row.interest).toLocaleString('en-IN')}</td>
                          <td>₹{Number(row.balance).toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default EmiCalculator;
