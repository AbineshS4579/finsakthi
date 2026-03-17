import React, { useState } from 'react';
import Card from '../components/Card';
import VoiceButton from '../components/VoiceButton';
import { useSpeechRecognition, speak, stopSpeaking } from '../hooks/useVoice';

const BASE_URL = 'http://localhost:5000';

function GoalPlanner() {
  const [form, setForm] = useState({ income: '', monthlySavings: '', goalAmount: '', goalType: 'Business' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [activeField, setActiveField] = useState(null);

  const calcLocal = () => {
    const months = form.monthlySavings > 0 ? Math.ceil(form.goalAmount / form.monthlySavings) : null;
    const schemeMap = { Business: 'Pradhan Mantri Mudra Yojana', Education: 'Vidya Lakshmi Education Loan Scheme', Emergency: 'PMJDY Overdraft Facility' };
    const schemeSuggestion = schemeMap[form.goalType] || 'PMJDY';
    const advice = !months ? 'Please start saving a portion of your income each month.'
      : months <= 6 ? `You can reach your goal in ${months} months! Stay consistent.`
      : months <= 24 ? `Your goal is achievable in ${months} months.`
      : `It will take ${months} months. Try to increase your savings rate.`;
    return { monthsRequired: months, schemeSuggestion, advice };
  };

  const announceResult = (data) => {
    if (autoSpeak) {
      const msg = data.monthsRequired
        ? `Your financial goal plan is ready. You need ${data.monthsRequired} months to reach your goal. Recommended scheme: ${data.schemeSuggestion}. ${data.advice}`
        : `Please set a monthly savings amount to calculate your goal timeline.`;
      speak(msg);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/goal-planner`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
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
          speak(`Set to ${num[1]} rupees.`);
        }
        const t = text.toLowerCase();
        if (t.includes('business')) { setForm(p => ({ ...p, goalType: 'Business' })); speak('Goal type set to Business.'); }
        else if (t.includes('education')) { setForm(p => ({ ...p, goalType: 'Education' })); speak('Goal type set to Education.'); }
        else if (t.includes('emergency')) { setForm(p => ({ ...p, goalType: 'Emergency' })); speak('Goal type set to Emergency.'); }
      }
    });

  const startFieldVoice = (fieldName, prompt) => {
    setActiveField(fieldName);
    speak(prompt);
    setTimeout(() => startListening(), 1500);
  };

  const goalIcons = { Business: '🏪', Education: '🎓', Emergency: '🏥' };

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>🎯 Financial Goal Planner</h1>
            <p>Set your financial goal — type or speak your details</p>
          </div>
          <label className="toggle-label">
            <input type="checkbox" checked={autoSpeak} onChange={e => { setAutoSpeak(e.target.checked); if (!e.target.checked) stopSpeaking(); }} />
            <span className="toggle-slider"></span>
            <span>🔊 Read Results</span>
          </label>
        </div>
      </div>

      <div className="two-col-layout">
        <Card icon="📝" title="Plan Your Goal">
          <form onSubmit={handleSubmit} className="score-form">
            {[
              { name: 'income', label: 'Monthly Income (₹)', placeholder: 'e.g. 15000', prompt: 'Please say your monthly income.' },
              { name: 'monthlySavings', label: 'Monthly Savings (₹)', placeholder: 'e.g. 3000', prompt: 'How much do you save each month?' },
              { name: 'goalAmount', label: 'Goal Amount (₹)', placeholder: 'e.g. 50000', prompt: 'How much money do you want to save as your goal?' },
            ].map(f => (
              <div className="form-group" key={f.name}>
                <label className="form-label">{f.label}</label>
                <div className="input-voice-row">
                  <input type="number" name={f.name} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} className="form-input" placeholder={f.placeholder} required min="1" />
                  {supported && <VoiceButton listening={listening && activeField === f.name} onClick={() => startFieldVoice(f.name, f.prompt)} supported={supported} size="sm" />}
                </div>
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Goal Type <span className="voice-hint">{supported ? '(or say "business", "education", "emergency")' : ''}</span></label>
              <div className="goal-type-group">
                {['Business', 'Education', 'Emergency'].map(g => (
                  <label key={g} className={`goal-type-card ${form.goalType === g ? 'selected' : ''}`}>
                    <input type="radio" name="goalType" value={g} checked={form.goalType === g} onChange={e => setForm({ ...form, goalType: e.target.value })} />
                    <span className="goal-icon">{goalIcons[g]}</span>
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Planning...' : '🎯 Plan My Goal'}
            </button>
          </form>
        </Card>

        {result && (
          <div className="result-panel">
            <Card icon="📅" title="Your Goal Timeline">
              <div className="goal-result">
                <div className="timeline-display">
                  <div className="timeline-icon">{goalIcons[form.goalType]}</div>
                  <div className="timeline-info">
                    <h3>{form.goalType} Goal</h3>
                    <div className="goal-amount-display">₹{Number(form.goalAmount).toLocaleString('en-IN')}</div>
                  </div>
                </div>
                {result.monthsRequired ? (
                  <div className="months-display">
                    <div className="months-number">{result.monthsRequired}</div>
                    <div className="months-label">months to achieve</div>
                    <div className="years-calc">{result.monthsRequired > 12 ? `(~${(result.monthsRequired / 12).toFixed(1)} years)` : '(less than 1 year)'}</div>
                  </div>
                ) : (
                  <div className="months-display"><div className="months-label">Start saving first!</div></div>
                )}
                <div className="scheme-recommendation">
                  <h4>🏛️ Recommended Scheme</h4>
                  <div className="scheme-pill">{result.schemeSuggestion}</div>
                </div>
                <div className="advice-box">
                  <h4>💡 Action Advice</h4>
                  <p>{result.advice}</p>
                </div>
                <button className="speak-result-btn" onClick={() => announceResult(result)}>🔊 Hear Result</button>
                {result.monthsRequired && (
                  <div className="savings-breakdown">
                    <h4>📊 Savings Breakdown</h4>
                    <div className="breakdown-row"><span>Monthly Savings</span><strong>₹{Number(form.monthlySavings).toLocaleString('en-IN')}</strong></div>
                    <div className="breakdown-row"><span>Goal Amount</span><strong>₹{Number(form.goalAmount).toLocaleString('en-IN')}</strong></div>
                    <div className="breakdown-row highlight"><span>Time Required</span><strong>{result.monthsRequired} months</strong></div>
                    <div className="breakdown-row"><span>Savings Rate</span><strong>{((form.monthlySavings / form.income) * 100).toFixed(1)}%</strong></div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default GoalPlanner;
