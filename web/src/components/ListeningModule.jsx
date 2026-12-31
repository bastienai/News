import { useState } from 'react';
import { speak, stopSpeak } from '../lib/speech.js';
import Quiz from './Quiz.jsx';

export default function ListeningModule({ audioText, translation, transcript, questionSet, speechCode, onFinish }) {
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [started, setStarted] = useState(false);

  const play = async () => {
    setPlaying(true);
    await speak(audioText, speechCode);
    setPlaying(false);
  };

  return (
    <div>
      {!started ? (
        <div>
          <div className="card" style={{ textAlign: 'center', padding: 34 }}>
            <div style={{ fontSize: 42 }} className="mb">🎧</div>
            <h3 style={{ fontSize: 19 }}>听力训练</h3>
            <p className="dim small mt">先完整听 2-3 遍，抓住关键词，再尝试答题。可反复播放。</p>
            <div className="row center mt-lg" style={{ justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button className={`btn btn-primary btn-lg ${playing ? 'playing' : ''}`} onClick={play} disabled={playing}>
                {playing ? '🔊 播放中…' : '▶ 播放音频'}
              </button>
              <button className="btn btn-ghost" onClick={() => setShowTranscript((v) => !v)}>
                {showTranscript ? '隐藏原文' : '显示原文'}
              </button>
            </div>
          </div>

          {showTranscript && (
            <div className="card mt">
              <div className="between mb"><span className="bold">听力原文</span>
                <button className="btn btn-ghost btn-sm" onClick={() => setShowTranslation((v) => !v)}>{showTranslation ? '隐藏翻译' : '显示翻译'}</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {transcript.map((t, i) => (
                  <div key={i} className="transcript-line">
                    <div>{t.text}</div>
                    {showTranslation && <div className="small muted">{t.translation}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="row mt-lg" style={{ justifyContent: 'flex-end' }}>
            <button className="btn btn-primary btn-lg" onClick={() => { stopSpeak(); setStarted(true); }}>开始答题 →</button>
          </div>
        </div>
      ) : (
        <Quiz questions={questionSet} accentLabel="听力理解" onFinish={onFinish} />
      )}
    </div>
  );
}
