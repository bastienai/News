import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { authApi, catalogApi, gameApi } from '../lib/api.js';
import { Avatar, Progress, Loading } from '../components/Bits.jsx';

const AVATARS = ['🦊', '🐼', '🦁', '🐧', '🐨', '🐯', '🦉', '🐸', '🐙', '🦄', '🐳', '🦋'];

export default function Profile() {
  const { user, setUser } = useAuth();
  const toast = useToast();
  const [langs, setLangs] = useState([]);
  const [achievements, setAchievements] = useState(null);
  const [form, setForm] = useState({ displayName: user?.displayName || '', bio: user?.bio || '', avatar: user?.avatar || '🦊', activeLanguage: user?.activeLanguage || 'en' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    catalogApi.languages().then((d) => setLangs(d.languages)).catch(() => {});
    gameApi.achievements().then(setAchievements).catch(() => {});
  }, []);

  if (!user) return <Loading />;

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await authApi.updateProfile(form);
      setUser(res.user);
      toast.success('资料已保存');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-2" style={{ alignItems: 'start' }}>
      <div className="card pad-lg">
        <div className="row" style={{ gap: 16 }}>
          <Avatar user={{ avatar: form.avatar }} size="avatar-xl" />
          <div>
            <h2 style={{ fontSize: 22 }}>{user.displayName || user.username}</h2>
            <div className="small muted">@{user.username} · {user.email}</div>
            <div className="row mt" style={{ gap: 8, marginTop: 8 }}>
              <span className="tag tag-primary">Lv.{user.level}</span>
              <span className="tag tag-warn">🔥 {user.streak} 天</span>
              <span className="tag tag-success">⚡ {user.xp} XP</span>
            </div>
          </div>
        </div>

        <div className="mt-lg">
          <div className="between small muted mb"><span>等级进度</span><span>距下一级还需 {user.xpToNext} XP</span></div>
          <Progress value={user.levelProgress} />
        </div>

        <form className="mt-lg" onSubmit={save}>
          <div className="field">
            <label>昵称</label>
            <input className="input" value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} />
          </div>
          <div className="field">
            <label>个人简介</label>
            <textarea className="textarea" style={{ minHeight: 80 }} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="介绍一下你自己，或写下学习目标…" />
          </div>
          <div className="field">
            <label>选择头像</label>
            <div className="row wrap" style={{ gap: 8 }}>
              {AVATARS.map((a) => (
                <button key={a} type="button" className={`avatar ${form.avatar === a ? '' : ''}`} style={{ borderColor: form.avatar === a ? 'var(--primary)' : 'var(--border)', boxShadow: form.avatar === a ? '0 0 0 2px rgba(108,125,255,.4)' : 'none' }} onClick={() => setForm({ ...form, avatar: a })}>
                  {a}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label>正在学习</label>
            <select className="select" value={form.activeLanguage} onChange={(e) => setForm({ ...form, activeLanguage: e.target.value })}>
              {langs.map((l) => <option key={l.code} value={l.code}>{l.flag} {l.name} · {l.nativeName}</option>)}
            </select>
          </div>
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? '保存中…' : '保存修改'}</button>
        </form>
      </div>

      <div className="card pad-lg">
        <h3 style={{ fontSize: 18 }}>🏆 我的成就</h3>
        {!achievements ? <Loading /> : (
          <>
            <div className="between mt">
              <span className="dim small">已解锁 {achievements.unlockedCount} / {achievements.total}</span>
              <span className="small muted">{Math.round((achievements.unlockedCount / achievements.total) * 100)}%</span>
            </div>
            <div className="mt" style={{ marginTop: 8 }}><Progress value={(achievements.unlockedCount / achievements.total) * 100} /></div>
            <div className="grid grid-4 mt-lg" style={{ gap: 12 }}>
              {achievements.achievements.filter((a) => a.unlocked).map((a) => (
                <div key={a.code} className="ach-card" title={a.title}>
                  <div className="ach-icon" style={{ fontSize: 30 }}>{a.icon}</div>
                  <div className="small mt" style={{ marginTop: 6 }}>{a.title}</div>
                </div>
              ))}
            </div>
            {achievements.unlockedCount === 0 && <div className="dim small mt-lg">还没有解锁成就，完成第一节课即可点亮「启程者」🏅</div>}

            <h3 className="mt-lg" style={{ fontSize: 18 }}>📅 学习概览</h3>
            <div className="grid grid-2 mt" style={{ gap: 12 }}>
              <div className="card" style={{ padding: 14 }}><div className="stat"><div className="stat-num" style={{ fontSize: 22, color: '#aab4ff' }}>{user.streak}</div><div className="stat-label">连续学习天数</div></div></div>
              <div className="card" style={{ padding: 14 }}><div className="stat"><div className="stat-num" style={{ fontSize: 22, color: 'var(--accent)' }}>{user.xp}</div><div className="stat-label">累计经验值</div></div></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
