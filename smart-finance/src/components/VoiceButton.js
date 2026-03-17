import React from 'react';

function VoiceButton({ listening, onClick, supported, size = 'md', label = '' }) {
  if (!supported) return null;

  return (
    <button
      className={`voice-btn voice-btn-${size} ${listening ? 'voice-listening' : ''}`}
      onClick={onClick}
      title={listening ? 'Listening... click to stop' : 'Click to speak'}
      aria-label={listening ? 'Stop voice input' : 'Start voice input'}
      type="button"
    >
      <span className="voice-btn-icon">
        {listening ? (
          <span className="voice-waves">
            <span></span><span></span><span></span><span></span><span></span>
          </span>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2H3v2a9 9 0 0 0 8 8.94V23h2v-2.06A9 9 0 0 0 21 12v-2h-2z"/>
          </svg>
        )}
      </span>
      {label && <span className="voice-btn-label">{listening ? 'Listening...' : label}</span>}
    </button>
  );
}

export default VoiceButton;
