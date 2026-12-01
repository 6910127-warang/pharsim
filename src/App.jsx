import { useMemo, useState } from 'react';
import './App.css';

import { createInitialState } from './state/gameState';
import { advanceShift, isGameOver, TOTAL_DAYS } from './engine/timeEngine';
import { selectEvent } from './engine/eventSelector';
import { resolveChoice } from './engine/choiceResolver';
import { saveGame, loadGame, clearSave } from './engine/saveSystem';
import { sendResponse, TELEMETRY_ENABLED } from './engine/telemetry';

import onboardingScenarios from './data/scenarios/onboarding.json';
import regulationScenarios from './data/scenarios/regulations.json';
import incidentScenarios from './data/scenarios/incidents.json';
import ethicsScenarios from './data/scenarios/ethics.json';

import ShiftScreen from './components/ShiftScreen';
import ReportCard from './components/ReportCard';
import { Student, Preceptor, Nurse, Patient } from './components/Characters';

const ALL_SCENARIOS = [
  ...onboardingScenarios,
  ...regulationScenarios,
  ...incidentScenarios,
  ...ethicsScenarios,
];

function pickEventForState(state) {
  return selectEvent(ALL_SCENARIOS, state);
}

function StartScreen({ onStart }) {
  const [name, setName] = useState('');

  function submit(e) {
    e.preventDefault();
    onStart(name.trim() || 'นักศึกษาฝึกงาน');
  }

  return (
    <div className="start-screen">
      <div className="start-pills" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="pill" style={{ left: `${8 + i * 12}%`, animationDelay: `${i * 0.4}s` }} />
        ))}
      </div>

      <div className="start-cast">
        <div className="start-cast-item" style={{ animationDelay: '0s' }}>
          <Nurse mood="happy" />
        </div>
        <div className="start-cast-item start-cast-item--hero" style={{ animationDelay: '0.2s' }}>
          <Student mood="happy" />
        </div>
        <div className="start-cast-item" style={{ animationDelay: '0.4s' }}>
          <Preceptor mood="happy" />
        </div>
        <div className="start-cast-item" style={{ animationDelay: '0.6s' }}>
          <Patient mood="happy" />
        </div>
      </div>

      <form className="start-card" onSubmit={submit}>
        <span className="stat-badge">💊 เกมจำลองสถานการณ์</span>
        <h1>นักศึกษาฝึกงาน<br />เภสัชกรรม</h1>
        <p className="start-sub">รพ.เชียงรายประชานุเคราะห์ · ฝึกงาน {TOTAL_DAYS} วัน</p>
        <p className="start-desc">
          ตัดสินใจในสถานการณ์จริงจากระเบียบ ข้อตกลง และอุบัติการณ์ที่เคยเกิดขึ้น
          แล้วดูว่าคุณจะเติบโตเป็นเภสัชกรแบบไหน
        </p>
        <label className="start-field">
          <span>ชื่อของคุณ</span>
          <input
            type="text"
            placeholder="เช่น น้องมิ้นต์"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            autoFocus
          />
        </label>
        <button type="submit" className="btn btn--primary btn--big">
          เริ่มฝึกงาน →
        </button>
        {TELEMETRY_ENABLED && (
          <p className="start-privacy">
            🔒 ผลการตัดสินใจจะถูกส่งแบบไม่ระบุชื่อ (ไม่เก็บชื่อของคุณ) เพื่อสรุปภาพรวมการเรียนรู้ของกลุ่ม
          </p>
        )}
      </form>
    </div>
  );
}

export default function App() {
  const savedGame = useMemo(() => loadGame(), []);

  const [gameState, setGameState] = useState(savedGame);
  const [currentEvent, setCurrentEvent] = useState(() =>
    savedGame ? pickEventForState(savedGame) : null
  );

  function handleStart(name) {
    const initialState = createInitialState(name);
    setGameState(initialState);
    setCurrentEvent(pickEventForState(initialState));
    saveGame(initialState);
  }

  function handleResolveChoice(choice) {
    const updatedState = resolveChoice(gameState, currentEvent, choice);
    setGameState(updatedState);
    saveGame(updatedState);
    sendResponse(updatedState, currentEvent, choice);
    setCurrentEvent(null);
  }

  function handleAdvance() {
    const nextState = advanceShift(gameState);
    setGameState(nextState);
    saveGame(nextState);
    setCurrentEvent(isGameOver(nextState) ? null : pickEventForState(nextState));
  }

  function handleRestart() {
    clearSave();
    setGameState(null);
    setCurrentEvent(null);
  }

  if (!gameState) {
    return <StartScreen onStart={handleStart} />;
  }

  if (isGameOver(gameState)) {
    return <ReportCard state={gameState} onRestart={handleRestart} />;
  }

  return (
    <ShiftScreen
      state={gameState}
      currentEvent={currentEvent}
      onResolveChoice={handleResolveChoice}
      onAdvance={handleAdvance}
    />
  );
}
