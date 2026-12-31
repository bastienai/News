import { useState } from 'react';
import { speak, stopSpeak } from '../lib/speech.js';

export default function FlashCards({ items, speechCode, onFinish }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());
  const [playing, setPlaying] = useState(false);

  const card = items[i];
  const isLast = i === items.length - 1;

  const play = async () => {
    setPlaying(true);
    await speak(card.audioText || card.word, speechCode);
    setPlaying(false);
  };

  const go = (dir) => {
    setFlipped(false);
    setI((v) => Math.min(items.length - 1, Math.max(0, v + dir)));
  };

  const next = () => {
    if (isLast) {
      stopSpeak();
      onFinish(known.size, items.length);
      return;
    }
    setFlipped(false);
    setI(i + 1);
  };

  const toggleKnown = () => {
    setKnown((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i); else n.add(i);
      return n;
    });
  };

  return (
    <div>
      <div className="between mb">
        <span className="tag tag-primary">单词记忆 · {i + 1}/{items.length}</span>
        <span className="small muted">已标记掌握 {known.size} 个 · 点击卡片翻面</span>
      </div>
      <div className="mb" style={{ height: 6, borderRadius: 999, background: '#131731', overflow: 'hidden' }}>
        <div style={{ width: `${((i + 1) / items.length) * 100}%`, height: '100%', background: 'var(--grad)', transition: '.3s' }} />
      </div>

      <div className="flashcard" onClick={() => setFlipped((f) => !f)}>
        {!flipped ? (
          <div>
            <div className="word">{card.word}</div>
            {card.reading && <div className="reading">{card.reading}</div>}
            <div className="hint">点击卡片查看释义 →</div>
          </div>
        ) : (
          <div>
            <div className="mean">{card.meaning}</div>
            <div className="example">
              {card.example}
              <div style={{ color: 'var(--text-mute)', fontStyle: 'normal', marginTop: 6 }}>{card.exampleTranslation}</div>
            </div>
            <div className="hint">点击卡片返回单词</div>
          </div>
        )}
      </div>

      <div className="row between mt-lg" style={{ gap: 12 }}>
        <button className="btn btn-ghost" onClick={() => go(-1)} disabled={i === 0}>← 上一个</button>
        <div className="row" style={{ gap: 10 }}>
          <button className={`speak-btn ${playing ? 'playing' : ''}`} onClick={play} title="朗读单词">🔊</button>
          <button className={`btn btn-ghost btn-sm ${known.has(i) ? 'btn-primary' : ''}`} onClick={toggleKnown}>
            {known.has(i) ? '✓ 已掌握' : '标记掌握'}
          </button>
        </div>
        <button className="btn btn-primary" onClick={next}>{isLast ? '开始测验 →' : '下一个 →'}</button>
      </div>
    </div>
  );
}
