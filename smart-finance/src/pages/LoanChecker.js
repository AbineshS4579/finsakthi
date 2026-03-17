import React, { useState } from 'react';
import Card from '../components/Card';
import VoiceButton from '../components/VoiceButton';
import { useSpeechRecognition, speak, stopSpeaking } from '../hooks/useVoice';

const BASE_URL = 'http://localhost:5000';

function LoanChecker() {
  const [form, setForm] = useState({ income: '', existingEmi: '', newEmi: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [activeField, setActiveField] = useState(null);

  const calcLocal = () => {
    const totalEmi = (parseFloat(form.existingEmi) || 0) + (parseFloat(form.newEmi) || 0);
    const ratio = form.income > 0 ? (totalEmi / parseFloat(form.income)) * 100 : 100;
    let status, advice;
    if (ratio < 35) { status = 'Ready'; advice = `Your total EMI burden is ${ratio.toFixed(1)} percent of income. You are eligible for a micro-loan. Apply with confidence.`; }
    else if (ratio <= 50) { status = 'Medium Risk'; advice = `Your EMI burden is ${ratio.toFixed(1)} percent of income. Try reducing existing EMIs before applying.`; }
    else { status = 'High Risk'; advice = `Your EMI burden is ${ratio.toFixed(1)} percent of income, which is above 50 percent. Focus on repaying existing loans first.`; }
    return { status, ratio: ratio.toFixed(1), advice };
  };

  const announceResult = (data) => {
    if (autoSpeak) speak(`Loan readiness result: ${data.status}. Your EMI ratio is ${data.ratio} percent. ${data.advice}`);
  };

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/micro-loan-check`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json(); setResult(data); announceResult(data);
    } catch { const data = calcLocal(); setResult(data); announceResult(data); }
    setLoading(false);
  };

  const { listening, supported, startListening, stopListening } =
    useSpeechRecognition({
      onResult: (text) => {
        const num = text.match(/(\d[\d,]*)/);
        if (num && activeField) {
          setForm(prev => ({ ...prev, [activeField]: num[1].replace(/,/g, '') }));
          speak(`Got it. Set to ${num[1]} rupees.`);
        }
      }
    });

  const startFieldVoice = (fieldName, prompt) => {
    setActiveField(fieldName);
    speak(prompt);
    setTimeout(() => startListening(), 1500);
  };

  const statusColor = result?.status === 'Ready' ? 'green' : result?.status === 'Medium Risk' ? 'amber' : 'red';

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>💰 Micro-Loan Readiness Check</h1>
            <p>Find out if you are ready to take a micro-loan safely</p>
          </div>
          <label className="toggle-label">
            <input type="checkbox" checked={autoSpeak} onChange={e => { setAutoSpeak(e.target.checked); if (!e.target.checked) stopSpeaking(); }} />
            <span className="toggle-slider"></span>
            <span>🔊 Read Results</span>
          </label>
        </div>
      </div>

      <div className="two-col-layout">
        <Card icon="📝" title="Enter Loan Details">
          <form onSubmit={handleSubmit} className="score-form">
            {[
              { name: 'income', label: 'Monthly Income (₹)', placeholder: 'e.g. 12000', prompt: 'Please say your monthly income.' },
              { name: 'existingEmi', label: 'Existing Monthly EMI (₹)', placeholder: 'e.g. 1500 (0 if none)', prompt: 'Please say your existing EMI amount. Say zero if none.' },
              { name: 'newEmi', label: 'New Loan EMI you plan to take (₹)', placeholder: 'e.g. 2000', prompt: 'Please say the EMI of the new loan you want.' },
            ].map(f => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <div className="input-voice-row">
                  <input type="number" name={f.name} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} className="form-input" placeholder={f.placeholder} min="0" required={f.name === 'income'} />
                  {supported && <VoiceButton listening={listening && activeField === f.name} onClick={() => startFieldVoice(f.name, f.prompt)} supported={supported} size="sm" />}
                </div>
              </div>
            ))}
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Checking...' : '🔍 Check Loan Readiness'}
            </button>
          </form>
          <div className="info-box">
            <h4>📌 What is EMI Ratio?</h4>
            <p>EMI Ratio = Total Monthly EMIs ÷ Monthly Income × 100</p>
            <p>Banks prefer this ratio to be below 35% for safe lending.</p>
          </div>
        </Card>

        {result && (
          <div className="result-panel">
            <Card icon="🏦" title="Loan Readiness Result">
              <div className={`loan-result loan-${statusColor}`}>
                <div className="loan-status-icon">{result.status === 'Ready' ? '✅' : result.status === 'Medium Risk' ? '⚠️' : '❌'}</div>
                <div className="loan-status-text">
                  <h3>{result.status}</h3>
                  <div className="emi-ratio-display"><span>EMI Burden</span><strong>{result.ratio}%</strong></div>
                </div>
              </div>
              <div className="ratio-bar-container">
                <div className="ratio-bar">
                  <div className="ratio-fill" style={{ width: `${Math.min(parseFloat(result.ratio), 100)}%`, background: statusColor === 'green' ? '#22C55E' : statusColor === 'amber' ? '#F59E0B' : '#EF4444' }}></div>
                  <div className="ratio-markers"><span style={{ left: '35%' }}>35%</span><span style={{ left: '50%' }}>50%</span></div>
                </div>
              </div>
              <div className="advice-box">
                <h4>💡 Advice</h4>
                <p>{result.advice}</p>
              </div>
              <button className="speak-result-btn" onClick={() => announceResult(result)}>🔊 Hear Result</button>
            </Card>
            <Card icon="📊" title="EMI Safety Guide">
              <div className="risk-guide">
                <div className="risk-level risk-green"><strong>Below 35%: Ready</strong><p>Safe zone. Proceed with loan application.</p></div>
                <div className="risk-level risk-amber"><strong>35%–50%: Medium Risk</strong><p>Borderline. Improve income or reduce EMI first.</p></div>
                <div className="risk-level risk-red"><strong>Above 50%: High Risk</strong><p>Avoid new loans. Focus on debt repayment.</p></div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoanChecker;
