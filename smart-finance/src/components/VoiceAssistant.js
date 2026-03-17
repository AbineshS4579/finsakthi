import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSpeechRecognition, speak, stopSpeaking, parseVoiceCommand, LANGUAGES } from '../hooks/useVoice';

const HELP_TEXT = 'Voice commands: Say dashboard, learning, credit score, loan, EMI, goal, schemes, smart recommender, or chatbot to navigate. Say submit to submit. Say stop to stop speaking. Say repeat to replay last message.';

function VoiceAssistant() {
  const navigate = useNavigate();
  const [open, setOpen]           = useState(false);
  const [lang, setLang]           = useState('en-IN');
  const [messages, setMessages]   = useState([
    { id: 1, type: 'bot', text: 'Namaste! I am FinSakhi. Select your language and tap the mic to speak a command!' }
  ]);
  const [lastSpoken, setLastSpoken] = useState('');
  const messagesEndRef = useRef(null);
  const lastSpokenRef  = useRef(lastSpoken);

  useEffect(() => { lastSpokenRef.current = lastSpoken; }, [lastSpoken]);

  const addMessage = useCallback((text, type = 'bot') => {
    setMessages(prev => [...prev, { id: Date.now(), type, text }]);
    if (type === 'bot') { setLastSpoken(text); speak(text, lang); }
  }, [lang]);

  const handleVoiceResult = useCallback((englishText, originalText) => {
    addMessage(originalText || englishText, 'user');
    const cmd = parseVoiceCommand(englishText);
    const pageNames = {
      '/dashboard': 'Dashboard', '/learning': 'Learning',
      '/credit-score': 'Credit Score', '/loan-checker': 'Loan Checker',
      '/emi-calculator': 'EMI Calculator', '/goal-planner': 'Goal Planner',
      '/schemes': 'Scheme Finder', '/smart-recommender': 'Smart Recommender',
      '/chatbot': 'Chatbot',
    };
    switch (cmd.action) {
      case 'navigate':
        addMessage(`Opening ${pageNames[cmd.target]}...`);
        setTimeout(() => navigate(cmd.target), 800);
        break;
      case 'submit':
        const btn = document.querySelector('.btn-primary');
        if (btn) { addMessage('Submitting now.'); setTimeout(() => btn.click(), 700); }
        else addMessage('Please fill the form first, then say submit.');
        break;
      case 'stop_speaking':
        stopSpeaking(); addMessage('Stopped.'); break;
      case 'repeat':
        if (lastSpokenRef.current) speak(lastSpokenRef.current, lang);
        addMessage('Repeating...'); break;
      case 'start_quiz':
        addMessage('Starting quiz...');
        const q = document.querySelector('.quiz-intro .btn');
        if (q) setTimeout(() => q.click(), 700); break;
      case 'input_number':
        addMessage(`Number ${cmd.value} heard. Please tap the input field to enter it.`); break;
      default:
        const t = englishText.toLowerCase();
        if (t.includes('pmjdy') || t.includes('jan dhan'))
          addMessage('PMJDY gives a zero-balance account with RuPay card, 2 lakh rupee accident cover and 30 thousand life cover. Visit any bank with Aadhaar card.');
        else if (t.includes('mudra'))
          addMessage('Mudra Yojana: Shishu up to 50 thousand, Kishor up to 5 lakh, Tarun up to 10 lakh rupees. No collateral for Shishu.');
        else if (t.includes('emi'))
          addMessage('EMI is monthly loan repayment. Keep EMI below 35 percent of income. Use the EMI Calculator page.');
        else if (t.includes('credit'))
          addMessage('Credit score shows repayment reliability. Above 80 is low risk. Save regularly and open PMJDY to improve.');
        else if (t.includes('budget') || t.includes('saving'))
          addMessage('50-30-20 rule: 50 percent needs, 30 percent wants, save 20 percent monthly.');
        else if (t.includes('stand up'))
          addMessage('Stand Up India: loans 10 lakh to 1 crore for women entrepreneurs. Visit standupmitra.in');
        else if (t.includes('help'))
          addMessage(HELP_TEXT);
        else
          addMessage(`You said: "${originalText || englishText}". Say help for all commands, or ask about loans, credit, or schemes.`);
    }
  }, [addMessage, navigate, lang]);

  const { listening, transcript, supported, startListening, stopListening } =
    useSpeechRecognition({ onResult: handleVoiceResult, lang });

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { if (open && messages.length === 1) speak(messages[0].text, lang); }, [open]); // eslint-disable-line

  if (!supported) return null;

  return (
    <>
      <button className={`va-trigger ${open ? 'va-trigger-open' : ''} ${listening ? 'va-trigger-listening' : ''}`}
        onClick={() => setOpen(!open)} aria-label="Voice Assistant">
        {listening
          ? <span className="va-waves"><span/><span/><span/></span>
          : <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>
            </svg>}
        <span className="va-trigger-label">{listening ? 'सुन...' : '🌸 Voice'}</span>
      </button>

      {open && (
        <div className="va-panel">
          <div className="va-panel-header">
            <div className="va-header-left">
              <span className="va-header-icon">🌸</span>
              <div>
                <strong>FinSakhi Voice</strong>
                <span>{listening ? '🔴 Listening...' : '● ' + (LANGUAGES.find(l => l.code === lang)?.label || 'English')}</span>
              </div>
            </div>
            <div className="va-header-actions">
              <button onClick={stopSpeaking} className="va-icon-btn">⏹</button>
              <button onClick={() => setOpen(false)} className="va-icon-btn">✕</button>
            </div>
          </div>

          <div className="va-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`va-message va-message-${msg.type}`}>
                {msg.type === 'bot' && <span className="va-msg-avatar">🌸</span>}
                <div className="va-msg-bubble">
                  <p>{msg.text}</p>
                  {msg.type === 'bot' && <button className="va-replay-btn" onClick={() => speak(msg.text, lang)}>🔊</button>}
                </div>
                {msg.type === 'user' && <span className="va-msg-avatar">🎤</span>}
              </div>
            ))}
            {listening && (
              <div className="va-message va-message-user">
                <div className="va-msg-bubble va-interim">
                  <span className="va-dot-anim"><span/><span/><span/></span>
                  {transcript && <p style={{marginTop:4}}>{transcript}</p>}
                </div>
                <span className="va-msg-avatar">🎤</span>
              </div>
            )}
            <div ref={messagesEndRef}/>
          </div>

          <div className="va-quick-commands">
            <p className="va-quick-label">Quick commands</p>
            <div className="va-chips">
              {['Dashboard','Credit Score','EMI','Goal','Smart Recommender','Help'].map(cmd => (
                <button key={cmd} className="va-chip" onClick={() => handleVoiceResult(cmd.toLowerCase(), cmd)}>{cmd}</button>
              ))}
            </div>
          </div>

          <div className="va-panel-footer">
            <div className="va-lang-row">
              {LANGUAGES.map(l => (
                <button key={l.code} className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                  onClick={() => setLang(l.code)} title={l.label}>{l.label}</button>
              ))}
            </div>
            <button className={`va-mic-btn ${listening ? 'va-mic-active' : ''}`}
              onClick={listening ? stopListening : startListening}>
              {listening
                ? <><span className="va-mic-waves"><span/><span/><span/><span/></span>Stop Listening</>
                : <><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>
                  </svg>Tap to Speak</>
              }
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default VoiceAssistant;
