import competencyMap from '../data/competencyMap.json';
import { Student, Preceptor } from './Characters';

const CONFETTI_COLORS = ['var(--coral)', 'var(--sun)', 'var(--mint)', 'var(--lavender)', 'var(--sky)', 'var(--rose)'];

function gradeFor(avg) {
  if (avg >= 80) return { letter: 'A', note: 'ยอดเยี่ยม! พร้อมเป็นเภสัชกรมืออาชีพ' };
  if (avg >= 65) return { letter: 'B', note: 'ดีมาก มีจุดแข็งชัดเจน' };
  if (avg >= 50) return { letter: 'C', note: 'ผ่าน แต่ยังมีเรื่องให้พัฒนาอีกหลายด้าน' };
  return { letter: 'D', note: 'ควรทบทวนระเบียบและข้อตกลงอีกครั้ง' };
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            animationDelay: `${(i % 10) * 0.25}s`,
            animationDuration: `${3 + (i % 4)}s`,
            width: 8 + (i % 3) * 4,
            height: 10 + (i % 4) * 3,
          }}
        />
      ))}
    </div>
  );
}

export default function ReportCard({ state, onRestart }) {
  const values = Object.values(state.stats);
  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  const grade = gradeFor(avg);

  return (
    <div className="report-screen">
      <Confetti />
      <div className="report-card">
        <div className="report-head">
          <div className="report-cast">
            <Preceptor mood="happy" />
            <Student mood="happy" />
          </div>
          <div className="report-title">
            <span className="stat-badge">ฝึกงานเสร็จสิ้น</span>
            <h1>รายงานผลการฝึกงาน</h1>
            <p>
              {state.playerName} · ฝึกงานครบ {state.day - 1} วัน · ตัดสินใจ {state.log.length} เหตุการณ์
            </p>
          </div>
          <div className={`grade-stamp grade-stamp--${grade.letter}`}>
            <span className="grade-letter">{grade.letter}</span>
            <span className="grade-avg">{avg}/100</span>
          </div>
        </div>
        <p className="report-note">{grade.note}</p>

        <section className="report-section">
          <h2>สรุปสมรรถนะ</h2>
          <ul className="report-competencies">
            {Object.entries(state.stats).map(([key, value], i) => (
              <li key={key} style={{ animationDelay: `${i * 120}ms` }}>
                <div className="report-comp-head">
                  <strong>{competencyMap[key]?.label ?? key}</strong>
                  <span className="report-comp-value">{value}</span>
                </div>
                <div className="stat-bar-track">
                  <div className="stat-bar-fill" style={{ width: `${value}%`, animationDelay: `${i * 120}ms` }} />
                </div>
                <p>{competencyMap[key]?.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="report-section">
          <h2>บันทึกการตัดสินใจ</h2>
          <ol className="report-log">
            {state.log.map((entry, index) => (
              <li key={`${entry.eventId}-${index}`}>
                <span className="report-log-day">
                  วันที่ {entry.day} · {entry.shift === 'morning' ? 'เช้า' : 'บ่าย'}
                </span>
                <strong>{entry.eventTitle}</strong>
                <p>เลือก: {entry.choiceText}</p>
              </li>
            ))}
          </ol>
        </section>

        <button className="btn btn--primary btn--big" onClick={onRestart}>
          🔁 เริ่มฝึกงานใหม่
        </button>
      </div>
    </div>
  );
}
