'use client';

import {useEffect, useState} from 'react';
import styles from './ResonanceCard.module.css';

type Pulse = {
  id: number;
  label: string;
  delay: number;
};

const pulses: Pulse[] = [
  {id: 1, label: 'Echo', delay: 0},
  {id: 2, label: 'Flux', delay: 120},
  {id: 3, label: 'Drift', delay: 240}
];

export function ResonanceCard() {
  const [activePulse, setActivePulse] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActivePulse((prev) => (prev + 1) % pulses.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className={styles.card}>
      <div className={styles.innerGlow} />
      <div className={styles.content}>
        <h2>KÑÑ Pulse</h2>
        <p>
          An ambient signal shaped by layered harmonics, tracing the liminal space between
          noise and narrative.
        </p>
        <div className={styles.pulseTrack}>
          {pulses.map((pulse, index) => (
            <span
              key={pulse.id}
              className={`${styles.pulseDot} ${index === activePulse ? styles.active : ''}`}
              style={{animationDelay: `${pulse.delay}ms`}}
            >
              {pulse.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
