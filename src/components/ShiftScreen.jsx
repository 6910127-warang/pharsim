import StatPanel from './StatPanel';
import EventDialog from './EventDialog';
import Scene from './Scene';
import { Student } from './Characters';
import { TOTAL_DAYS } from '../engine/timeEngine';

const SHIFT_LABEL = { morning: 'เวรเช้า', afternoon: 'เวรบ่าย' };
const SHIFT_ICON = { morning: '☀️', afternoon: '🌤️' };

export default function ShiftScreen({ state, currentEvent, onResolveChoice, onAdvance }) {
  return (
    <div className="shift-screen">
      <header className="hud">
        <div className="hud-day">
          <span className="hud-day-num">วันที่ {state.day}</span>
          <span className="hud-day-total">/ {TOTAL_DAYS}</span>
        </div>
        <div className="hud-shift">
          {SHIFT_ICON[state.shift]} {SHIFT_LABEL[state.shift]}
        </div>
        <div className="hud-progress">
          <div className="hud-progress-fill" style={{ width: `${((state.day - 1) / TOTAL_DAYS) * 100}%` }} />
        </div>
      </header>

      <div className="shift-body">
        <StatPanel state={state} />

        <main className="shift-main">
          <div className="scene-wrap">
            <Scene shift={state.shift} />
          </div>

          {currentEvent ? (
            <EventDialog key={currentEvent.id} event={currentEvent} onResolved={onResolveChoice} />
          ) : (
            <div className="shift-idle">
              <div className="shift-idle-art">
                <Student mood="happy" />
              </div>
              <div className="shift-idle-card">
                <h2>เวรนี้สงบดี</h2>
                <p>ไม่มีสถานการณ์พิเศษเกิดขึ้น ใช้เวลานี้ทบทวนความรู้แล้วไปต่อ</p>
                <button className="btn btn--primary" onClick={onAdvance}>
                  ไปเวรถัดไป →
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      <div className="day-banner" key={`${state.day}-${state.shift}`} aria-hidden="true">
        <span className="day-banner-icon">{SHIFT_ICON[state.shift]}</span>
        <strong>วันที่ {state.day}</strong>
        <span>{SHIFT_LABEL[state.shift]}</span>
      </div>
    </div>
  );
}
