import { useEffect, useMemo, useState } from 'react';
import { SPEAKERS, speakerForCategory } from './Characters';

const CATEGORY_LABELS = {
  onboarding: 'ปฐมนิเทศ',
  regulation: 'ระเบียบ/ข้อตกลง',
  incident: 'อุบัติการณ์',
  ethics: 'จริยธรรม',
};

const CHOICE_KEYS = ['ก', 'ข', 'ค', 'ง', 'จ'];

function segment(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function useTypewriter(text, speed = 16) {
  const chars = useMemo(() => segment(text), [text]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= chars.length) {
          clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(timer);
  }, [chars, speed]);

  return {
    shown: chars.slice(0, count).join(''),
    done: count >= chars.length,
    skip: () => setCount(chars.length),
  };
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function scoreChoice(choice) {
  const sum = (obj = {}) => Object.values(obj).reduce((a, b) => a + b, 0);
  return sum(choice.effects?.stats) + sum(choice.effects?.relationships);
}

export default function EventDialog({ event, onResolved }) {
  const [selectedChoice, setSelectedChoice] = useState(null);
  const typed = useTypewriter(event.context);
  const choices = useMemo(() => shuffle(event.choices), [event.choices]);

  const speakerKey = speakerForCategory(event.category);
  const speaker = SPEAKERS[speakerKey];
  const SpeakerArt = speaker.Component;
  const StudentArt = SPEAKERS.student.Component;

  const verdict = selectedChoice ? scoreChoice(selectedChoice) : 0;
  const verdictKind = !selectedChoice ? null : verdict > 0 ? 'good' : verdict < 0 ? 'bad' : 'neutral';
  const npcMood = verdictKind === 'good' ? 'happy' : verdictKind === 'bad' ? 'worried' : 'neutral';
  const studentMood = verdictKind === 'good' ? 'happy' : verdictKind === 'bad' ? 'worried' : typed.done ? 'neutral' : 'surprised';

  function handleContinue() {
    onResolved(selectedChoice);
    setSelectedChoice(null);
  }

  return (
    <div className="event-stage" key={event.id}>
      <div className="event-cast">
        <div className="cast cast--student">
          <StudentArt mood={studentMood} />
        </div>
        <div className="cast cast--npc">
          <SpeakerArt mood={npcMood} />
          <span className="cast-name" style={{ background: speaker.color }}>
            {speaker.name}
          </span>
        </div>
      </div>

      <div className={`event-dialog ${selectedChoice ? 'is-feedback' : ''}`}>
        <div className="event-dialog-head">
          <span className={`event-category event-category--${event.category}`}>
            {CATEGORY_LABELS[event.category] ?? event.category}
          </span>
          <h2>{event.title}</h2>
        </div>

        {!selectedChoice ? (
          <>
            <p className="event-context" onClick={typed.skip}>
              {typed.shown}
              {!typed.done && <span className="caret" />}
            </p>
            <div className={`event-choices ${typed.done ? 'is-ready' : ''}`}>
              <p className="event-prompt">คุณจะทำอย่างไร?</p>
              {choices.map((choice, i) => (
                <button
                  key={choice.id}
                  className="choice"
                  style={{ animationDelay: `${i * 90}ms` }}
                  disabled={!typed.done}
                  onClick={() => setSelectedChoice(choice)}
                >
                  <span className="choice-key">{CHOICE_KEYS[i] ?? i + 1}</span>
                  <span>{choice.text}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className={`event-feedback event-feedback--${verdictKind}`}>
            <div className="feedback-verdict">
              {verdictKind === 'good' && '✅ ทำได้ดีมาก!'}
              {verdictKind === 'bad' && '⚠️ ระวัง! ควรทบทวน'}
              {verdictKind === 'neutral' && '💡 พอใช้ได้'}
            </div>
            <p className="feedback-choice">คุณเลือก: {selectedChoice.text}</p>
            <p className="feedback-text">{selectedChoice.feedback}</p>
            {event.sourceRef && <p className="event-source">📎 อ้างอิง: {event.sourceRef}</p>}
            <button className="btn btn--primary" onClick={handleContinue}>
              ไปต่อ →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
