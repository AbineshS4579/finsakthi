import React, { useState, useEffect, useRef } from 'react';
import { useSpeechRecognition, speak, stopSpeaking } from '../hooks/useVoice';
import VoiceButton from '../components/VoiceButton';

const responses = {
  loan: {
    keywords: ['loan', 'borrow', 'mudra', 'emi', 'repay', 'debt'],
    reply: `Loans for Women in India. A loan is money borrowed from a bank that you repay with interest over time. Micro-Loan Options: Mudra Shishu gives up to 50,000 rupees with no collateral. Mudra Kishor gives 50,000 to 5 lakh rupees. Stand-Up India gives 10 lakh to 1 crore rupees. Tips: Ensure total EMI stays below 35 percent of income. Have a PMJDY account for better eligibility.`,
  },
  credit: {
    keywords: ['credit', 'score', 'cibil', 'rating', 'creditworthiness'],
    reply: `Understanding Credit Score. A credit score measures how reliably you repay debts. How to build credit: Open a PMJDY account, make regular deposits, repay loans on time, and join a Self-Help Group. Our score is based on savings rate worth 40 points, no existing loan worth 30 points, stable income worth 20 points, and PMJDY account worth 10 points. A score of 80 or more means Low Risk.`,
  },
  budget: {
    keywords: ['budget', 'save', 'savings', 'spend', 'money', 'expense', 'income'],
    reply: `Smart Budgeting Tips. Use the 50-30-20 Rule: Spend 50 percent on needs like food and rent, 30 percent on wants, and save 20 percent every month. Practical tips: Track every expense, set a savings goal before spending, use PMJDY overdraft for emergencies, and join a Self-Help Group to save collectively.`,
  },
  pmjdy: {
    keywords: ['pmjdy', 'jan dhan', 'account', 'bank account'],
    reply: `Pradhan Mantri Jan Dhan Yojana offers a zero balance savings account with RuPay Debit Card, 2 lakh rupees accident insurance, 30 thousand rupees life insurance, and overdraft facility up to 10 thousand rupees. To open: Visit nearest bank branch with your Aadhaar card and photograph.`,
  },
  shg: {
    keywords: ['shg', 'self help', 'group', 'mahila', 'collective'],
    reply: `Self-Help Groups are communities of women who save together and support each other financially. Benefits include collective savings, group loans at lower interest rates, financial literacy training, and priority access to government schemes. Ask at your local panchayat or NABARD office to find or start a Self-Help Group.`,
  },
  default: {
    keywords: [],
    reply: `Hello! I am FinSakhi, your financial assistant. I can help you with loans, credit scores, budgeting tips, PMJDY details, and Self-Help Group information. Type or speak your question!`,
  },
};

function getBotReply(input) {
  const lower = input.toLowerCase();
  for (const key of Object.keys(responses)) {
    if (key === 'default') continue;
    if (responses[key].keywords.some(k => lower.includes(k))) return responses[key].reply;
  }
  return responses.default.reply;
}

const quickReplies = ['Tell me about loans', 'How to improve credit?', 'Budgeting tips', 'What is PMJDY?', 'What is SHG?'];

function Chatbot() {
  const [messages, setMessages] = useState([{
    id: 1, sender: 'bot',
    text: `Hello! I am FinSakhi. I am here to help you understand financial concepts, loans, savings, and government schemes. Type your question or use the microphone to speak!`,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }]);
  const [input, setInput] = useState('');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { if (autoSpeak) speak(messages[0].text); }, []);

  const sendMessage = (text) => {
    const userMsg = { id: Date.now(), sender: 'user', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    const replyText = getBotReply(text);
    const botMsg = { id: Date.now() + 1, sender: 'bot', text: replyText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
    if (autoSpeak) speak(replyText);
  };

  const handleSubmit = e => { e.preventDefault(); if (input.trim()) sendMessage(input.trim()); };

  const { listening, transcript, supported, startListening, stopListening } =
    useSpeechRecognition({ onResult: (text) => sendMessage(text) });

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>💬 FinSakhi Chatbot</h1>
            <p>Ask questions by typing or speaking — answers read aloud automatically</p>
          </div>
          <label className="toggle-label">
            <input type="checkbox" checked={autoSpeak} onChange={e => { setAutoSpeak(e.target.checked); if (!e.target.checked) stopSpeaking(); }} />
            <span className="toggle-slider"></span>
            <span>🔊 Auto-Speak</span>
          </label>
        </div>
      </div>

      <div className="chatbot-container">
        <div className="chat-sidebar">
          <h4>Quick Questions</h4>
          {quickReplies.map(q => (
            <button key={q} className="quick-reply-btn" onClick={() => sendMessage(q)}>{q}</button>
          ))}
          <div className="chat-topics">
            <h4>Topics I Know</h4>
            {['💰 Loans', '📊 Credit Score', '💵 Budgeting', '🏦 PMJDY', '👭 SHG'].map(t => (
              <div key={t} className="topic-tag">{t}</div>
            ))}
          </div>
          {supported && (
            <div className="voice-sidebar-section">
              <h4>🎤 Voice Mode</h4>
              <VoiceButton listening={listening} onClick={listening ? stopListening : startListening} supported={supported} size="lg" label="Speak Question" />
              {listening && transcript && <p className="interim-transcript">{transcript}</p>}
            </div>
          )}
        </div>

        <div className="chat-main">
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
                {msg.sender === 'bot' && <div className="avatar bot-avatar">🌸</div>}
                <div className={`message-bubble ${msg.sender}`}>
                  <div className="message-content"><p>{msg.text}</p></div>
                  <div className="message-footer">
                    <span className="message-time">{msg.time}</span>
                    {msg.sender === 'bot' && (
                      <button className="speak-msg-btn" onClick={() => speak(msg.text)} title="Read aloud">🔊</button>
                    )}
                  </div>
                </div>
                {msg.sender === 'user' && <div className="avatar user-avatar">👤</div>}
              </div>
            ))}
            {listening && (
              <div className="message-wrapper user">
                <div className="message-bubble user listening-bubble">
                  <span className="va-dot-anim"><span></span><span></span><span></span></span>
                  {transcript && <p>{transcript}</p>}
                </div>
                <div className="avatar user-avatar">🎤</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSubmit} className="chat-input-form">
            {supported && <VoiceButton listening={listening} onClick={listening ? stopListening : startListening} supported={supported} size="md" />}
            <input type="text" value={listening ? transcript : input} onChange={e => setInput(e.target.value)} className="chat-input" placeholder={listening ? 'Listening...' : 'Ask about loans, credit, budget, PMJDY...'} readOnly={listening} />
            <button type="submit" className="chat-send-btn" disabled={!input.trim() && !transcript}>Send ➤</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
