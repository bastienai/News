import { useState } from 'react';
import { speak, recognizeOnce, similarity, canRecognize, stopSpeak } from '../lib/speech.js';

function SentenceRow({ sentence, index, speechCode, onScored }) {
  const [recording, setRecording] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const play = async () => {
    setPlaying(true);
    await speak(sentence.audioText || sentence.text, speechCode);
    setPlaying(false);
  };

  const record = async () => {
    setError('');
    setResult(null);
    setRecording(true);
    try {
      const { transcript } = await recognizeOnce(speechCode);
      if (!transcript) {
        setError('没有识别到语音，请再试一次并靠近麦克风。');
        onScored(index, 0, transcript);
      } else {
        const score = similarity(sentence.text, transcript);
        setResult({ transcript, score });
        onScored(index, score, transcript);
      }
    } catch (e) {
      setError(e.message || '语音识别失败');
    } finally {
      setRecording(false);
    }
  };

  const selfRate = (score) => {
    setResult({ transcript: '（自评）', score });
    onScored(index, score, '自评');
  };

  return (
    <div className="card" style={{ padding: 18 }}>
      <div className="row between" style={{ gap: 10 }}>
        <div className="grow">
          <div className="bold" style={{ fontSize: 16 }}>{sentence.text}</div>
          {sentence.reading && <div className="small" style={{ color: 'var(--accent)' }}>{sentence.reading}</div>}
          <div className="small muted mt" style={{ marginTop: 6 }}>{sentence.translation}</div>
        </div>
        <button className={`speak-btn ${playing ? 'playing' : ''}`} onClick={play} title="播放标准发音">🔊</button>
      </div>

      <div className="row mt" style={{ gap: 10, flexWrap: 'wrap' }}>
        {canRecognize ? (
          <button className={`btn btn-sm recording-btn ${recording ? 'live' : ''}`} onClick={record} disabled={recording}>
            {recording ? '🎙 正在聆听…' : '🎤 跟读录音'}
          </button>
        ) : (
          <span className="small muted">当前浏览器不支持语音识别，请使用下方自评：</span>
        )}
        <div className="row" style={{ gap: 8 }}>
          <span className="small muted">自评：</span>
          <button className="btn btn-ghost btn-sm" onClick={() => selfRate(100)}>流利</button>
          <button className="btn btn-ghost btn-sm" onClick={() => selfRate(80)}>一般</button>
          <button className="btn btn-ghost btn-sm" onClick={() => selfRate(60)}>再练</button>
        </div>
      </div>

      {error && <div className="explain no mt">{error}</div>}
      {result && (
        <div className={`explain mt ${result.score >= 80 ? 'ok' : result.score >= 60 ? 'ok' : 'no'}`}>
          识别结果：“{result.transcript}” · 相似度 <span className="bold">{result.score}%</span>
          {result.score >= 80 ? ' —— 发音很棒！' : result.score >= 60 ? ' —— 还不错，再跟读一遍会更自然。' : ' —— 建议放慢语速，逐词模仿。'}
        </div>
      )}
    </div>
  );
}

export default function SpeakPractice({ sentences, speechCode, tip, onFinish }) {
  const [scoreMap, setScoreMap] = useState({});

  const handleScored = (idx, score, transcript) => {
    setScoreMap((m) => ({ ...m, [idx]: score }));
  };

  const attempted = Object.keys(scoreMap).length;
  const total = sentences.length;

  const finish = () => {
    const scores = Object.values(scoreMap);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 60;
    stopSpeak();
    onFinish(avg);
  };

  return (
    <div>
      {tip && (
        <div className="card mb" style={{ background: 'rgba(108,125,255,.1)', borderColor: 'rgba(108,125,255,.3)', padding: 14 }}>
          <span className="small">💡 跟读技巧：{tip}</span>
        </div>
      )}
      <div className="between mb">
        <span className="tag tag-accent">已练习 {attempted}/{total} 句</span>
        <span className="small muted">点击 🔊 听标准发音，再点 🎤 跟读录音</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {sentences.map((s, idx) => (
          <SentenceRow key={idx} sentence={s} index={idx} speechCode={speechCode} onScored={handleScored} />
        ))}
      </div>
      <div className="row mt-lg" style={{ justifyContent: 'flex-end' }}>
        <button className="btn btn-primary btn-lg" onClick={finish}>完成口语练习</button>
      </div>
    </div>
  );
}
