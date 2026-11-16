import { useEffect, useRef, useState } from 'react';
import competencyMap from '../data/competencyMap.json';

const STAT_ICONS = {
  academicKnowledge: '📚',
  attentiveness: '🔍',
  communication: '💬',
  professionalism: '🩺',
  confidence: '💪',
};

const REL_META = {
  preceptor: { label: 'พี่เภสัชกร', icon: '👩‍⚕️' },
  nurseTeam: { label: 'ทีมพยาบาล', icon: '👩‍⚕️' },
  patients: { label: 'ผู้ป่วย', icon: '🧑‍🦳' },
};

function Bar({ label, icon, value, tone = 'teal' }) {
  const prev = useRef(value);
  const [delta, setDelta] = useState(null);

  useEffect(() => {
    const diff = value - prev.current;
    prev.current = value;
    if (diff === 0) return;
    setDelta(diff);
    const timer = setTimeout(() => setDelta(null), 1300);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className={`stat-bar stat-bar--${tone}`}>
      <div className="stat-bar-header">
        <span className="stat-bar-label">
          {icon && <span className="stat-bar-icon">{icon}</span>}
          {label}
        </span>
        <span className="stat-bar-value">
          {value}
          {delta != null && (
            <span key={delta + value} className={`stat-delta ${delta > 0 ? 'is-up' : 'is-down'}`}>
              {delta > 0 ? `+${delta}` : delta}
            </span>
          )}
        </span>
      </div>
      <div className="stat-bar-track">
        <div className="stat-bar-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function EnergyMeter({ value }) {
  const cells = 5;
  const filled = Math.round((value / 100) * cells);
  return (
    <div className="energy">
      <span className="energy-label">⚡ พลังงาน</span>
      <div className="energy-cells">
        {Array.from({ length: cells }, (_, i) => (
          <span key={i} className={`energy-cell ${i < filled ? 'is-on' : ''}`} />
        ))}
      </div>
    </div>
  );
}

export default function StatPanel({ state }) {
  return (
    <aside className="stat-panel">
      <div className="stat-card stat-card--player">
        <div className="stat-player-name">
          <span className="stat-badge">นศภ.</span>
          <h2>{state.playerName}</h2>
        </div>
        <EnergyMeter value={state.energy} />
      </div>

      <section className="stat-card">
        <h3>สมรรถนะ</h3>
        {Object.entries(state.stats).map(([key, value]) => (
          <Bar key={key} icon={STAT_ICONS[key]} label={competencyMap[key]?.label ?? key} value={value} />
        ))}
      </section>

      <section className="stat-card">
        <h3>ความสัมพันธ์</h3>
        {Object.entries(state.relationships).map(([key, value]) => (
          <Bar key={key} icon={REL_META[key]?.icon} label={REL_META[key]?.label ?? key} value={value} tone="coral" />
        ))}
      </section>
    </aside>
  );
}
