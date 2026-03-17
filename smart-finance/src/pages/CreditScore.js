import React, { useState } from 'react';
import Card from '../components/Card';
import VoiceButton from '../components/VoiceButton';
import { useSpeechRecognition, speak, stopSpeaking } from '../hooks/useVoice';

const BASE_URL = 'http://localhost:5000';

function CreditScore() {
  const [form, setForm] = useState({ income: '', emi: '', savings: '', pmjdy: 'no', existingLoan: 'no' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [activeField, setActiveField] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const calcLocal = () => {
    const { income, savings, pmjdy, existingLoan } = form;
    let score = 0; const suggestions = [];
    const savingsRate = income > 0 ? (savings / income) * 100 : 0;
    if (savingsRate > 20) score += 40; else suggestions.push('Try to save more than 20% of your monthly income.');
    if (existingLoan === 'no') score += 30; else suggestions.push('Clearing existing loans will significantly improve your credit readiness.');
    if (income >= 5000) score += 20; else suggestions.push('Building a stable income source will strengthen your credit profile.');
    if (pmjdy === 'yes') score += 10; else suggestions.push('Opening a PMJDY account will help establish your banking history.');
    if (suggestions.length === 0) suggestions.push('Excellent! Keep maintaining your financial discipline.');
    const riskLevel = score >= 80 ? 'Low' : score >= 50 ? 'Medium' : 'High';
    return { score, riskLevel, suggestions };
  };

  const announceResult = (data) => {
    const msg = `Your credit score is ${data.score} out of 100. Risk level is ${data.riskLevel}. ${data.suggestions[0]}`;
    if (autoSpeak) speak(msg);
  };

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/credit-score`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json(); setResult(data); announceResult(data);
    } catch { const data = calcLocal(); setResult(data); announceResult(data); }
    setLoading(false);
  };

  // Voice input for fields
  const { listening, transcript, supported, startListening, stopListening } =
    useSpeechRecognition({
      onResult: (text) => {
        const num = text.match(/(\d[\d,]*)/);
        if (num && activeField) {
          setForm(prev => ({ ...prev, [activeField]: num[1].replace(/,/g, '') }));
          speak(`Got it. ${activeField} set to ${num[1]}`);
        } else if (text.toLowerCase().includes('yes')) {
          if (activeField === 'pmjdy') { setForm(p => ({ ...p, pmjdy: 'yes' })); speak('PMJDY set to yes.'); }
          if (activeField === 'existingLoan') { setForm(p => ({ ...p, existingLoan: 'yes' })); speak('Existing loan set to yes.'); }
        } else if (text.toLowerCase().includes('no')) {
          if (activeField === 'pmjdy') { setForm(p => ({ ...p, pmjdy: 'no' })); speak('PMJDY set to no.'); }
          if (activeField === 'existingLoan') { setForm(p => ({ ...p, existingLoan: 'no' })); speak('Existing loan set to no.'); }
        }
      }
    });

  const startFieldVoice = (fieldName, prompt) => {
    setActiveField(fieldName);
    speak(prompt);
    setTimeout(() => startListening(), 1500);
  };

  const scoreColor = result ? (result.score >= 80 ? 'green' : result.score >= 50 ? 'amber' : 'red') : '';

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>📊 Credit Score Simulator</h1>
            <p>Understand your credit readiness — type or speak your details</p>
          </div>
          <label className="toggle-label">
            <input type="checkbox" checked={autoSpeak} onChange={e => { setAutoSpeak(e.target.checked); if (!e.target.checked) stopSpeaking(); }} />
            <span className="toggle-slider"></span>
            <span>🔊 Read Results</span>
          </label>
        </div>
      </div>

      <div className="two-col-layout">
        <Card icon="📝" title="Enter Your Financial Details">
          <form onSubmit={handleSubmit} className="score-form">
            <div className="form-group">
              <label className="form-label">Monthly Income (₹)</label>
              <div className="input-voice-row">
                <input type="number" name="income" value={form.income} onChange={handleChange} className="form-input" placeholder="e.g. 15000" required min="0" />
                {supported && <VoiceButton listening={listening && activeField === 'income'} onClick={() => startFieldVoice('income', 'Please say your monthly income amount.')} supported={supported} size="sm" />}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Monthly EMI Payments (₹)</label>
              <div className="input-voice-row">
                <input type="number" name="emi" value={form.emi} onChange={handleChange} className="form-input" placeholder="e.g. 2000" min="0" />
                {supported && <VoiceButton listening={listening && activeField === 'emi'} onClick={() => startFieldVoice('emi', 'Please say your monthly EMI amount.')} supported={supported} size="sm" />}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Monthly Savings (₹)</label>
              <div className="input-voice-row">
                <input type="number" name="savings" value={form.savings} onChange={handleChange} className="form-input" placeholder="e.g. 3000" required min="0" />
                {supported && <VoiceButton listening={listening && activeField === 'savings'} onClick={() => startFieldVoice('savings', 'Please say your monthly savings amount.')} supported={supported} size="sm" />}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">PMJDY Account?</label>
                <div className="radio-group">
                  {['yes', 'no'].map(v => (
                    <label key={v} className={`radio-card ${form.pmjdy === v ? 'selected' : ''}`}>
                      <input type="radio" name="pmjdy" value={v} checked={form.pmjdy === v} onChange={handleChange} />
                      <span>{v === 'yes' ? '✅ Yes' : '❌ No'}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Existing Loan?</label>
                <div className="radio-group">
                  {['yes', 'no'].map(v => (
                    <label key={v} className={`radio-card ${form.existingLoan === v ? 'selected' : ''}`}>
                      <input type="radio" name="existingLoan" value={v} checked={form.existingLoan === v} onChange={handleChange} />
                      <span>{v === 'yes' ? '✅ Yes' : '❌ No'}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Calculating...' : '🔍 Simulate Credit Score'}
            </button>
          </form>
          <div className="scoring-legend">
            <h4>Scoring Breakdown</h4>
            <div className="legend-items">
              <div className="legend-item"><span className="legend-points">+40</span> Savings &gt; 20% of income</div>
              <div className="legend-item"><span className="legend-points">+30</span> No existing loan</div>
              <div className="legend-item"><span className="legend-points">+20</span> Stable income (≥ ₹5,000)</div>
              <div className="legend-item"><span className="legend-points">+10</span> PMJDY account holder</div>
            </div>
          </div>
        </Card>

        {result && (
          <div className="result-panel">
            <Card icon="🎯" title="Your Credit Score Result">
              <div className={`score-display score-${scoreColor}`}>
                <div className="score-circle">
                  <span className="score-number">{result.score}</span>
                  <span className="score-max">/100</span>
                </div>
                <div className="score-gauge">
                  <div className="gauge-fill" style={{ width: `${result.score}%`, background: scoreColor === 'green' ? '#22C55E' : scoreColor === 'amber' ? '#F59E0B' : '#EF4444' }}></div>
                </div>
                <div className={`risk-badge risk-${scoreColor}`}>
                  {result.riskLevel === 'Low' ? '✅' : result.riskLevel === 'Medium' ? '⚠️' : '❌'} {result.riskLevel} Risk
                </div>
                <button className="speak-result-btn" onClick={() => announceResult(result)}>🔊 Hear Result</button>
              </div>
              <div className="suggestions-list">
                <h4>💡 Personalized Suggestions</h4>
                {result.suggestions.map((s, i) => (
                  <div key={i} className="suggestion-item"><span className="suggestion-bullet">→</span> {s}</div>
                ))}
              </div>
            </Card>
            <Card icon="📈" title="Risk Level Guide">
              <div className="risk-guide">
                <div className="risk-level risk-green"><strong>80–100: Low Risk</strong><p>Excellent credit readiness. High loan approval chances.</p></div>
                <div className="risk-level risk-amber"><strong>50–79: Medium Risk</strong><p>Good standing. Minor improvements can boost eligibility.</p></div>
                <div className="risk-level risk-red"><strong>0–49: High Risk</strong><p>Focus on savings and clearing loans before applying.</p></div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreditScore;
