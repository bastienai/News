import { useState } from 'react';

const KEYS = ['A', 'B', 'C', 'D', 'E'];

export default function Quiz({ questions, onFinish, accentLabel = '练习' }) {
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);

  const q = questions[i];
  const total = questions.length;
  const isLast = i === total - 1;

  const submit = () => {
    if (selected == null) return;
    setSubmitted(true);
    if (selected === q.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (isLast) {
      onFinish(correct, total);
      return;
    }
    setI(i + 1);
    setSelected(null);
    setSubmitted(false);
  };

  return (
    <div>
      <div className="between mb">
        <span className="tag tag-primary">{accentLabel} · 第 {i + 1}/{total} 题</span>
        <span className="small muted">答对 {correct} 题</span>
      </div>
      <div className="mb" style={{ height: 6, borderRadius: 999, background: '#131731', overflow: 'hidden' }}>
        <div style={{ width: `${(i / total) * 100}%`, height: '100%', background: 'var(--grad)', transition: '.3s' }} />
      </div>

      <h3 style={{ fontSize: 20, marginTop: 18 }}>{q.question}</h3>

      <div className="mt-lg" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {q.options.map((opt, idx) => {
          let cls = 'option';
          if (submitted) {
            if (idx === q.answer) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          } else if (idx === selected) cls += ' selected';
          return (
            <button key={idx} className={cls} disabled={submitted} onClick={() => setSelected(idx)}>
              <span className="key">{KEYS[idx]}</span>
              <span className="grow">{opt}</span>
              {submitted && idx === q.answer && <span>✅</span>}
              {submitted && idx === selected && idx !== q.answer && <span>❌</span>}
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className={`explain ${selected === q.answer ? 'ok' : 'no'}`}>
          {selected === q.answer ? '✅ 回答正确！' : `❌ 正确答案是 ${KEYS[q.answer]}。`} {q.explanation}
        </div>
      )}

      <div className="row mt-lg" style={{ justifyContent: 'flex-end' }}>
        {!submitted ? (
          <button className="btn btn-primary btn-lg" disabled={selected == null} onClick={submit}>提交答案</button>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={next}>{isLast ? '完成练习' : '下一题 →'}</button>
        )}
      </div>
    </div>
  );
}
