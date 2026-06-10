import React, { useEffect, useRef, useState } from 'react';
import './Loader.css';

const GEAR_URL = 'https://res.cloudinary.com/dd5qqbptk/image/upload/v1781081343/Gemini_Generated_Image_go9o8kgo9o8kgo9o-Photoroom_vitpnm.png';

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    let current = 0;
    intervalRef.current = setInterval(() => {
      current += Math.random() * 4 + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(intervalRef.current);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 800);
        }, 400);
      }
      setProgress(Math.floor(current));
    }, 40);
    return () => clearInterval(intervalRef.current);
  }, [onComplete]);

  return (
    <div className={`loader${exiting ? ' loader--exit' : ''}`}>
      <div className="loader__bg-grid" />

      <div className="loader__content">
        {/* Spinning gear */}
        <div className="loader__gear-wrap">
          <img
            src={GEAR_URL}
            alt="Loading gear"
            className="loader__gear"
          />
          <div className="loader__gear-glow" />
        </div>

        {/* Brand */}
        <div className="loader__brand">
          <span className="loader__brand-label">Sri Krishna</span>
          <span className="loader__brand-sub">Industries</span>
        </div>

        {/* Progress bar */}
        <div className="loader__bar-wrap">
          <div className="loader__bar">
            <div className="loader__bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="loader__progress-row">
            <span className="loader__mono">INITIALIZING SYSTEMS</span>
            <span className="loader__mono loader__percent">{progress}%</span>
          </div>
        </div>

        {/* Ticker lines */}
        <div className="loader__tickers">
          <span className="loader__ticker">DRILLING</span>
          <span className="loader__ticker-dot" />
          <span className="loader__ticker">CHAMFERING</span>
          <span className="loader__ticker-dot" />
          <span className="loader__ticker">TAPPING</span>
          <span className="loader__ticker-dot" />
          <span className="loader__ticker">PRECISION</span>
        </div>
      </div>
    </div>
  );
}

export default Loader;