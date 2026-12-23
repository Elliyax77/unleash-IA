import React, { useState, useEffect } from 'react';
import './FlipClock.css';

function computeLeft(targetDate) {
  const diff = Date.parse(targetDate) - Date.now();
  if (!Number.isFinite(diff) || diff <= 0) {
    return { active: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    active: true,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

const FlipClock = ({ targetDate, className = '' }) => {
  const [left, setLeft] = useState(() => computeLeft(targetDate));

  useEffect(() => {
    setLeft(computeLeft(targetDate));
    const id = setInterval(() => setLeft(computeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (!left.active) return null;

  const units = [
    { value: pad(left.days), label: 'Días' },
    { value: pad(left.hours), label: 'Horas' },
    { value: pad(left.minutes), label: 'Min' },
    { value: pad(left.seconds), label: 'Seg' },
  ];

  return (
    <div className={`clock ${className}`} role="timer" aria-live="off">
      {units.map((u) => (
        <div key={u.label} className="clock-cell">
          <span className="clock-num mono">{u.value}</span>
          <span className="clock-label">{u.label}</span>
        </div>
      ))}
    </div>
  );
};

export default FlipClock;
