import React, { useState, useCallback } from 'react';
import Card from '../components/Card';
import { speak, stopSpeaking } from '../hooks/useVoice';

const lessons = [
  {
    id: 'budget',
    icon: '💰',
    title: 'Budget Basics',
    content: `A budget is a plan for how you will spend and save your money each month. 
    
The 50-30-20 rule is a simple guide:
• 50% for needs (food, rent, bills)
• 30% for wants (clothes, entertainment)
• 20% for savings and loan repayments

Creating a monthly budget helps you avoid overspending, build savings, and prepare for emergencies. Start by writing down all your income sources and then all your regular expenses. The difference is what you can save!`,
    audioText: `A budget is a plan for how you will spend and save your money each month. 
    The 50-30-20 rule is a simple guide. 
    50 percent for needs like food, rent, and bills. 
    30 percent for wants like clothes and entertainment. 
    20 percent for savings and loan repayments. 
    Creating a monthly budget helps you avoid overspending, build savings, and prepare for emergencies.`,
    keyPoint: 'Save at least 20% of your monthly income',
  },
  {
    id: 'emi',
    icon: '🏦',
    title: 'EMI Understanding',
    content: `EMI (Equated Monthly Installment) is the fixed monthly payment you make to repay a loan. It includes both the principal amount and the interest.

EMI Formula: EMI = [P × r × (1+r)^n] / [(1+r)^n - 1]
Where: P = Principal, r = Monthly interest rate, n = Number of months

Important rules:
• Keep total EMI below 35% of your income
• Higher credit score = lower interest rate = lower EMI
• Paying on time improves your credit history
• Missing payments increases the total loan cost`,
    audioText: `EMI stands for Equated Monthly Installment. It is the fixed monthly payment you make to repay a loan, and it includes both the principal amount and the interest. 
    Important rules to remember: 
    Keep your total EMI below 35 percent of your income. 
    A higher credit score means a lower interest rate, which means a lower EMI. 
    Always pay on time to improve your credit history. 
    Missing payments increases the total loan cost.`,
    keyPoint: 'Total EMIs should not exceed 35% of your monthly income',
  },
  {
    id: 'credit',
    icon: '📊',
    title: 'Credit Awareness',
    content: `A credit score measures your creditworthiness — how reliably you repay debts. In India, CIBIL score ranges from 300 to 900.

Factors affecting credit score:
• Payment history (35%) — Always pay on time
• Credit utilization (30%) — Don't use too much of your limit
• Length of credit history (15%) — Older accounts are better
• New credit (10%) — Don't apply for many loans at once
• Credit mix (10%) — Mix of loans and credit cards

Even without a formal credit score, having a PMJDY account, regular savings, and SHG membership helps lenders evaluate you for micro-loans.`,
    audioText: `A credit score measures how reliably you repay debts. In India, the CIBIL score ranges from 300 to 900. 
    The main factors are: Payment history at 35 percent, so always pay on time. 
    Credit utilization at 30 percent, so don't use too much of your limit. 
    Length of credit history at 15 percent, so older accounts are better. 
    Even without a formal credit score, having a PMJDY account, regular savings, and SHG membership helps lenders evaluate you for micro-loans.`,
    keyPoint: 'Pay on time and maintain a savings habit to build credit trust',
  },
];

const quizQuestions = [
  {
    id: 1,
    question: 'In the 50-30-20 rule, what percentage should you save?',
    options: ['10%', '20%', '30%', '50%'],
    answer: '20%',
    explanation: 'The 50-30-20 rule recommends saving 20% of your income for savings and debt repayment.',
  },
  {
    id: 2,
    question: 'What should be the maximum percentage of income for total EMIs?',
    options: ['20%', '25%', '35%', '60%'],
    answer: '35%',
    explanation: 'Keeping total EMI below 35% of income is considered safe for loan repayment.',
  },
];

function AudioButton({ text, lang = 'en-IN', label = 'Listen' }) {
  const [playing, setPlaying] = useState(false);

  const handlePlay = useCallback(() => {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
    } else {
      setPlaying(true);
      speak(text, lang);
      // Estimate duration and reset button state
      const wordCount = text.split(' ').length;
      const estimatedMs = (wordCount / 2.5) * 1000; // ~2.5 words/sec at rate 0.9
      setTimeout(() => setPlaying(false), estimatedMs + 500);
    }
  }, [playing, text, lang]);

  return (
    <button
      className={`audio-btn ${playing ? 'audio-playing' : ''}`}
      onClick={handlePlay}
      title={playing ? 'Stop audio' : `Listen to ${label}`}
      aria-label={playing ? 'Stop audio' : `Listen to ${label}`}
    >
      {playing ? (
        <>
          <span className="audio-icon">⏹</span>
          <span className="audio-waves">
            <span /><span /><span />
          </span>
          Stop
        </>
      ) : (
        <>
          <span className="audio-icon">🔊</span> {label}
        </>
      )}
    </button>
  );
}

function Learning() {
  const [activeLesson, setActiveLesson] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [audioLang, setAudioLang] = useState('en-IN');

  const score = quizQuestions.filter(q => answers[q.id] === q.answer).length;

  const handleAnswer = (qId, option) => {
    if (!submitted) setAnswers({ ...answers, [qId]: option });
  };

  const handleLessonToggle = (lessonId) => {
    stopSpeaking();
    setActiveLesson(activeLesson === lessonId ? null : lessonId);
  };

  const langOptions = [
    { code: 'en-IN', label: '🇮🇳 English' },
    { code: 'hi-IN', label: '🇮🇳 हिंदी' },
    { code: 'ta-IN', label: '🇮🇳 தமிழ்' },
  ];

  return (
    <div className="page-container">
      {/* Inline styles for audio-specific elements */}
      <style>{`
        .audio-lang-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 18px;
          background: var(--surface, #f8f9fa);
          border-radius: 12px;
          padding: 10px 14px;
        }
        .audio-lang-bar label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary, #666);
          margin-right: 4px;
        }
        .lang-chip {
          padding: 4px 12px;
          border-radius: 20px;
          border: 1.5px solid var(--border, #ddd);
          background: white;
          cursor: pointer;
          font-size: 0.8rem;
          transition: all 0.2s;
        }
        .lang-chip.active {
          background: var(--primary, #6c63ff);
          color: white;
          border-color: var(--primary, #6c63ff);
        }
        .audio-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 20px;
          border: 1.5px solid var(--primary, #6c63ff);
          background: white;
          color: var(--primary, #6c63ff);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          margin-top: 10px;
          transition: all 0.2s;
        }
        .audio-btn:hover {
          background: var(--primary, #6c63ff);
          color: white;
        }
        .audio-btn.audio-playing {
          background: #ff4757;
          border-color: #ff4757;
          color: white;
        }
        .audio-icon { font-size: 1rem; }
        .audio-waves {
          display: inline-flex;
          align-items: flex-end;
          gap: 2px;
          height: 14px;
        }
        .audio-waves span {
          width: 3px;
          background: white;
          border-radius: 2px;
          animation: wave 0.8s infinite ease-in-out;
        }
        .audio-waves span:nth-child(1) { height: 6px; animation-delay: 0s; }
        .audio-waves span:nth-child(2) { height: 12px; animation-delay: 0.15s; }
        .audio-waves span:nth-child(3) { height: 8px; animation-delay: 0.3s; }
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.8); }
        }
        .lesson-audio-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }
        .key-point {
          margin-top: 14px;
          background: var(--accent-light, #f0edff);
          border-left: 4px solid var(--primary, #6c63ff);
          padding: 10px 14px;
          border-radius: 0 8px 8px 0;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }
      `}</style>

      <div className="page-header">
        <h1>📚 Financial Learning Module</h1>
        <p>Build your financial knowledge with lessons and quizzes</p>
      </div>

      {/* Audio Language Selector */}
      <div className="audio-lang-bar">
        <label>🔊 Audio Language:</label>
        {langOptions.map(l => (
          <button
            key={l.code}
            className={`lang-chip ${audioLang === l.code ? 'active' : ''}`}
            onClick={() => { stopSpeaking(); setAudioLang(l.code); }}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="lessons-grid">
        {lessons.map(lesson => (
          <div
            key={lesson.id}
            className={`lesson-card ${activeLesson === lesson.id ? 'lesson-active' : ''}`}
            onClick={() => handleLessonToggle(lesson.id)}
          >
            <div className="lesson-header">
              <span className="lesson-icon">{lesson.icon}</span>
              <h3>{lesson.title}</h3>
              <span className="lesson-toggle">{activeLesson === lesson.id ? '▲' : '▼'}</span>
            </div>
            {activeLesson === lesson.id && (
              <div className="lesson-content" onClick={e => e.stopPropagation()}>
                <p className="lesson-text">{lesson.content}</p>
                <div className="lesson-audio-row">
                  <div className="key-point">
                    <span className="key-point-icon">💡</span>
                    <span><strong>Key Point:</strong> {lesson.keyPoint}</span>
                  </div>
                  <AudioButton
                    text={lesson.audioText}
                    lang={audioLang}
                    label={`Listen to ${lesson.title}`}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="quiz-section">
        <Card icon="🧠" title="Knowledge Quiz">
          {!quizStarted ? (
            <div className="quiz-intro">
              <p>Test your understanding with a quick 2-question quiz!</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="btn btn-primary" onClick={() => setQuizStarted(true)}>
                  Start Quiz
                </button>
                <AudioButton
                  text="Welcome to the Knowledge Quiz! You will be asked 2 questions about financial basics. Choose the correct option for each question and then submit your answers."
                  lang={audioLang}
                  label="Quiz Instructions"
                />
              </div>
            </div>
          ) : (
            <div className="quiz-body">
              {quizQuestions.map((q, idx) => (
                <div key={q.id} className="question-block">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <p className="question-text" style={{ margin: 0 }}>Q{idx + 1}. {q.question}</p>
                    <AudioButton
                      text={`Question ${idx + 1}. ${q.question}. The options are: ${q.options.join(', ')}.`}
                      lang={audioLang}
                      label="Read Question"
                    />
                  </div>
                  <div className="options-grid">
                    {q.options.map(opt => {
                      let cls = 'option-btn';
                      if (answers[q.id] === opt) cls += ' selected';
                      if (submitted && opt === q.answer) cls += ' correct';
                      if (submitted && answers[q.id] === opt && opt !== q.answer) cls += ' wrong';
                      return (
                        <button key={opt} className={cls} onClick={() => handleAnswer(q.id, opt)}>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <p className="explanation" style={{ margin: 0 }}>{q.explanation}</p>
                      <AudioButton
                        text={q.explanation}
                        lang={audioLang}
                        label="Explanation"
                      />
                    </div>
                  )}
                </div>
              ))}

              {!submitted && Object.keys(answers).length === quizQuestions.length && (
                <button className="btn btn-primary" onClick={() => setSubmitted(true)}>
                  Submit Answers
                </button>
              )}

              {submitted && (
                <div className={`quiz-result ${score === 2 ? 'result-success' : score === 1 ? 'result-warning' : 'result-danger'}`}>
                  <span className="result-icon">{score === 2 ? '🎉' : score === 1 ? '👍' : '📖'}</span>
                  <strong>You scored {score}/{quizQuestions.length}</strong>
                  <p>{score === 2 ? 'Excellent! You understand financial basics.' : score === 1 ? 'Good effort! Review the lessons again.' : 'Keep learning! Read the lessons above.'}</p>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginTop: '10px' }}>
                    <button className="btn btn-outline" onClick={() => { stopSpeaking(); setAnswers({}); setSubmitted(false); setQuizStarted(false); }}>
                      Retake Quiz
                    </button>
                    <AudioButton
                      text={`You scored ${score} out of ${quizQuestions.length}. ${score === 2 ? 'Excellent! You understand financial basics.' : score === 1 ? 'Good effort! Review the lessons again.' : 'Keep learning! Read the lessons above.'}`}
                      lang={audioLang}
                      label="Hear Result"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default Learning;
