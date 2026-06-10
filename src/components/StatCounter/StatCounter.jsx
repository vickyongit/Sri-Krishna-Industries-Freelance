import React, { useState, useEffect, useRef } from 'react';

function StatCounter({ end, suffix = '', prefix = '', duration = 2000, label, sublabel }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const animate = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end, duration]);

  return (
    <div ref={ref} className="stat-counter">
      <div className="stat-counter__value">
        <span className="stat-counter__prefix">{prefix}</span>
        <span className="stat-counter__num">{count}</span>
        <span className="stat-counter__suffix">{suffix}</span>
      </div>
      <div className="stat-counter__label">{label}</div>
      {sublabel && <div className="stat-counter__sublabel">{sublabel}</div>}
    </div>
  );
}

export default StatCounter;