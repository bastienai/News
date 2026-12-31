import { useState } from 'react';
import { speak, stopSpeak } from '../lib/speech.js';

export const TYPE_ICON = { vocabulary: '📇', grammar: '📐', speaking: '🎤', listening: '🎧' };
export const TYPE_LABEL = { vocabulary: '单词记忆', grammar: '语法练习', speaking: '口语跟读', listening: '听力训练' };

export function Loading({ text }) {
  return (
    <div className="loading-wrap">
      <div style={{ textAlign: 'center' }}>
        <div className="spinner" />
        {text && <div className="muted small">{text}</div>}
      </div>
    </div>
  );
}

export function Empty({ icon = '🗂️', title, hint, action }) {
  return (
    <div className="empty">
      <div className="big">{icon}</div>
      <div className="bold" style={{ fontSize: 16, color: 'var(--text-dim)' }}>{title}</div>
      {hint && <div className="small mt">{hint}</div>}
      {action && <div className="mt">{action}</div>}
    </div>
  );
}

export function Progress({ value = 0, thin }) {
  return (
    <div className={`progress-bar ${thin ? 'progress-thin' : ''}`}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Tag({ children, kind = '', className = '' }) {
  return <span className={`tag ${kind ? `tag-${kind}` : ''} ${className}`}>{children}</span>;
}

export function LevelChip({ level }) {
  return <span className={`level-chip level-${level}`}>{level}</span>;
}

export function Avatar({ user, size = '' }) {
  return <div className={`avatar ${size}`}>{user?.avatar || '🙂'}</div>;
}

export function SpeakButton({ text, lang = 'en-US', rate, title = '朗读', className = '' }) {
  const [playing, setPlaying] = useState(false);
  const onClick = async (e) => {
    e.stopPropagation();
    setPlaying(true);
    await speak(text, lang, rate ? { rate } : undefined);
    setPlaying(false);
  };
  return (
    <button className={`speak-btn ${playing ? 'playing' : ''} ${className}`} onClick={onClick} title={title} type="button">
      🔊
    </button>
  );
}

export function GlobalSpeak() {
  return (
    <button className="btn btn-ghost btn-sm" onClick={stopSpeak} type="button">
      ⏹ 停止朗读
    </button>
  );
}

export function StatCard({ icon, num, label, sub, color }) {
  return (
    <div className="card">
      <div className="row between">
        <div className="stat">
          <div className="stat-num" style={color ? { color } : undefined}>{num}</div>
          <div className="stat-label">{label}</div>
        </div>
        <div className="feature-icon">{icon}</div>
      </div>
      {sub && <div className="small muted mt">{sub}</div>}
    </div>
  );
}

export function formatDate(s) {
  if (!s) return '';
  const d = new Date(s.includes('T') ? s : s.replace(' ', 'T') + 'Z');
  if (Number.isNaN(d.getTime())) return s;
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return '刚刚';
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} 天前`;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
