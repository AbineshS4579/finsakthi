import { useState, useEffect, useRef, useCallback } from 'react';

export const LANGUAGES = [
  { code: 'en-IN', label: 'English', flag: '🇮🇳' },
  { code: 'hi-IN', label: 'हिंदी',   flag: '🇮🇳' },
  { code: 'ta-IN', label: 'தமிழ்',   flag: '🇮🇳' },
];

// Regional keyword → English for command parsing
const KEYWORD_MAP = {
  // Hindi
  'डैशबोर्ड':'dashboard','क्रेडिट स्कोर':'credit score',
  'ऋण':'loan','लोन':'loan','लक्ष्य':'goal','बचत':'savings',
  'ईएमआई':'emi','योजना':'schemes','चैटबॉट':'chatbot',
  'सीखना':'learning','रोकें':'stop','दोहराएं':'repeat',
  'जमा करें':'submit','मदद':'help',
  // Tamil
  'கடன்':'loan','கிரெடிட்':'credit','சேமிப்பு':'savings',
  'இலக்கு':'goal','திட்டம்':'schemes','நிறுத்து':'stop',
  'மீண்டும்':'repeat','உதவி':'help',

};

export function translateToEnglish(text) {
  let r = text;
  for (const [k, v] of Object.entries(KEYWORD_MAP)) {
    r = r.replace(new RegExp(k, 'g'), v);
  }
  return r;
}

export function speak(text, lang = 'en-IN') {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/[\u{1F300}-\u{1FAFF}]/gu, '').replace(/[🌸📊💰🎯🏛️💬📚✅⚠️❌→•⭐🛡️👭💎👧👴🌾⛑️🏥🚀🏆🏭💪🌱📈🧮🎤🔊]/g, '');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang   = lang;
  utter.rate   = 0.9;
  utter.pitch  = 1.05;
  utter.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const langCode = lang.split('-')[0];
  const preferred = voices.find(v =>
    (v.name.toLowerCase().includes('female') ||
     v.name.toLowerCase().includes('zira')   ||
     v.name.toLowerCase().includes('heera')  ||
     v.name.toLowerCase().includes('raveena') ||
     v.name.toLowerCase().includes('samantha')) &&
    v.lang.startsWith(langCode)
  ) || voices.find(v => v.lang.startsWith(langCode));
  if (preferred) utter.voice = preferred;
  window.speechSynthesis.speak(utter);
}

export function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

export function useSpeechRecognition({ onResult, onEnd, lang = 'en-IN' } = {}) {
  const [listening,  setListening]  = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported,  setSupported]  = useState(false);
  const recRef      = useRef(null);
  const onResultRef = useRef(onResult);
  const onEndRef    = useRef(onEnd);
  const langRef     = useRef(lang);

  useEffect(() => { onResultRef.current = onResult; }, [onResult]);
  useEffect(() => { onEndRef.current    = onEnd;    }, [onEnd]);
  useEffect(() => { langRef.current     = lang;     }, [lang]);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setSupported(false); return; }
    setSupported(true);
    const rec = new SR();
    rec.continuous      = false;
    rec.interimResults  = true;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t; else interim += t;
      }
      setTranscript(final || interim);
      if (final && onResultRef.current) {
        const english = translateToEnglish(final.trim());
        onResultRef.current(english, final.trim());
      }
    };
    rec.onend   = () => { setListening(false); if (onEndRef.current) onEndRef.current(); };
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    return () => rec.abort();
  }, []);

  const startListening = useCallback(() => {
    if (!recRef.current || listening) return;
    stopSpeaking();
    setTranscript('');
    recRef.current.lang = langRef.current;
    try { recRef.current.start(); setListening(true); } catch {}
  }, [listening]);

  const stopListening = useCallback(() => {
    if (recRef.current && listening) { recRef.current.stop(); setListening(false); }
  }, [listening]);

  return { listening, transcript, supported, startListening, stopListening };
}

export function parseVoiceCommand(text) {
  const t = text.toLowerCase().trim();
  if (t.includes('dashboard'))                                 return { action: 'navigate', target: '/dashboard' };
  if (t.includes('learning') || t.includes('lesson'))         return { action: 'navigate', target: '/learning' };
  if (t.includes('credit score') || t.includes('credit'))     return { action: 'navigate', target: '/credit-score' };
  if (t.includes('loan') || t.includes('micro loan'))         return { action: 'navigate', target: '/loan-checker' };
  if (t.includes('emi'))                                       return { action: 'navigate', target: '/emi-calculator' };
  if (t.includes('goal') || t.includes('planner'))            return { action: 'navigate', target: '/goal-planner' };
  if (t.includes('smart') || t.includes('recommend'))         return { action: 'navigate', target: '/smart-recommender' };
  if (t.includes('scheme') || t.includes('government'))       return { action: 'navigate', target: '/schemes' };
  if (t.includes('chat') || t.includes('chatbot'))            return { action: 'navigate', target: '/chatbot' };
  if (t.includes('submit') || t.includes('calculate'))        return { action: 'submit' };
  if (t.includes('stop') || t.includes('quiet'))              return { action: 'stop_speaking' };
  if (t.includes('repeat') || t.includes('say again'))        return { action: 'repeat' };
  if (t.includes('start quiz'))                                return { action: 'start_quiz' };
  const numMatch = t.match(/(\d[\d,]*)/);
  if (numMatch) return { action: 'input_number', value: numMatch[1].replace(/,/g, '') };
  return { action: 'unknown', raw: text };
}
