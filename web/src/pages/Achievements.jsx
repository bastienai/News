import { useEffect, useState } from 'react';
import { gameApi } from '../lib/api.js';
import { Loading, Progress } from '../components/Bits.jsx';

export default function Achievements() {
  const [data, setData] = useState(null);
  const [board, setBoard] = useState(null);
  const [tab, setTab] = useState('achievements');

  useEffect(() => {
    gameApi.achievements().then(setData).catch(() => setData(false));
    gameApi.leaderboard().then(setBoard).catch(() => setBoard(false));
  }, []);

  if (data === null) return <Loading text="正在加载成就…" />;
  if (!data) return <div className="card">加载失败</div>;

  const { achievements, unlockedCount, total } = data;

  return (
    <div>
      <div className="tabs mb">
        <button className={`tab ${tab === 'achievements' ? 'active' : ''}`} onClick={() => setTab('achievements')}>🏆 成就徽章</button>
        <button className={`tab ${tab === 'leaderboard' ? 'active' : ''}`} onClick={() => setTab('leaderboard')}>📊 学习排行榜</button>
      </div>

      {tab === 'achievements' && (
        <>
          <div className="banner mb">
            <div className="between wrap" style={{ gap: 14 }}>
              <div>
                <h3 style={{ fontSize: 19 }}>已解锁 {unlockedCount} / {total} 个成就</h3>
                <p className="dim small mt">完成课时、坚持打卡、参与社区，都能点亮新的徽章。</p>
              </div>
              <div className="stat"><div className="stat-num" style={{ color: '#ffcf87' }}>{Math.round((unlockedCount / total) * 100)}%</div><div className="stat-label">收集进度</div></div>
            </div>
            <div className="mt" style={{ marginTop: 14 }}><Progress value={(unlockedCount / total) * 100} /></div>
          </div>

          <div className="grid grid-4">
            {achievements.map((a) => (
              <div key={a.code} className={`card ach-card ${a.unlocked ? 'unlocked' : 'locked'}`}>
                <div className="ach-icon">{a.unlocked ? a.icon : '🔒'}</div>
                <div className="bold mt" style={{ fontSize: 15 }}>{a.title}</div>
                <div className="small muted mt" style={{ minHeight: 38 }}>{a.description}</div>
                {a.unlocked ? (
                  <span className="tag tag-warn tag-sm mt">已解锁</span>
                ) : (
                  <div className="mt" style={{ marginTop: 10 }}>
                    <div className="bar-line"><span style={{ width: `${Math.min(100, (a.current / a.target) * 100)}%`, background: 'var(--grad)' }} /></div>
                    <div className="small muted mt" style={{ marginTop: 6 }}>{a.current} / {a.target}</div>
                  </div>
                )}
                {a.xpReward > 0 && <div className="small" style={{ color: 'var(--accent)', marginTop: 8 }}>+{a.xpReward} XP</div>}
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'leaderboard' && (
        <div className="card">
          <h3 style={{ fontSize: 18 }}>⚡ 经验值排行榜</h3>
          {board?.myRank && <div className="small muted mt">你当前排名第 <span className="bold" style={{ color: 'var(--primary)' }}>{board.myRank}</span> 位</div>}
          {!board ? <Loading /> : (
            <div className="mt-lg" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {board.leaderboard.map((u) => (
                <div key={u.id} className={`rank-row ${u.isMe ? 'me' : ''}`}>
                  <div className={`rank-no ${u.rank <= 3 ? `rank-${u.rank}` : ''}`}>{u.rank}</div>
                  <div className="avatar">{u.avatar}</div>
                  <div className="grow" style={{ minWidth: 0 }}>
                    <div className="bold" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {u.displayName || u.username} {u.isMe && <span className="tag tag-primary tag-sm">我</span>}
                    </div>
                    <div className="small muted">@{u.username}{u.activeLanguage ? ` · 学习中` : ''}</div>
                  </div>
                  <div className="row" style={{ gap: 14 }}>
                    <span className="tag tag-warn tag-sm">🔥 {u.streak}</span>
                    <span className="bold" style={{ color: 'var(--accent)' }}>{u.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
