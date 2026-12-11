'use client';

import { useEffect, useState } from 'react';

const businessIntroduction =
  'Hello and welcome to SAWP Steel. We manufacture and supply MS wire, prestressed concrete wire, galvanized wires, and wire nails for manufacturers, distributors, and construction projects. Tell us the product and quantity you need. Our sales team is ready to help. Tap WhatsApp or request a quote to get started.';

export default function BusinessIntroButton() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function toggleIntroduction() {
    if (!('speechSynthesis' in window)) return;

    const speech = window.speechSynthesis;
    if (isSpeaking) {
      speech.cancel();
      setIsSpeaking(false);
      return;
    }

    speech.cancel();
    const introduction = new SpeechSynthesisUtterance(businessIntroduction);
    introduction.lang = 'en-IN';
    introduction.rate = 0.94;
    introduction.onend = () => setIsSpeaking(false);
    introduction.onerror = () => setIsSpeaking(false);
    speech.speak(introduction);
    setIsSpeaking(true);
  }

  return (
    <button
      className="business-intro-control"
      type="button"
      onClick={toggleIntroduction}
      aria-label={isSpeaking ? 'Stop business introduction' : 'Play business introduction'}
      aria-pressed={isSpeaking}
      title={isSpeaking ? 'Stop introduction' : 'Play business introduction'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {isSpeaking ? (
          <path d="M7 7h10v10H7z" />
        ) : (
          <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.1 5.3a1 1 0 0 1 0 1.7l-9.1 5.3a1 1 0 0 1-1.6-.9z" />
        )}
      </svg>
      <span>{isSpeaking ? 'Stop introduction' : 'Play introduction'}</span>
    </button>
  );
}
