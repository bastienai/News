import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { catalogApi, learningApi, gameApi } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Loading, Progress, StatCard, TYPE_ICON, formatDate } from '../components/Bits.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    Promise.all([
      learningApi.recommendations(),
      learningApi.progress(),
      catalogApi.languages(),
      gameApi.overview().catch(() => null)
    ])
      .then(([reco, prog, langs, overview]) =>
        setState({ loading: false, reco, prog, langs: langs.languages, overview })
      )
      .catch((e) => setState({ loading: false, error: e.message }));
  }, []);

  if (state.loading) return <Loading text="正在准备你的学习空间…" />;
  if (state.error) return <div className="card">加载失败：{state.error}</div>;

  const { reco, prog, langs } = state;
  const { stats, weekly, recent } = prog;
  const activeLangs = langs.filter((l) => l.learnedCount > 0).slice(0, 4);
  const goal = reco.dailyGoal;
  const goalPct = Math.min(100, Math.round((goal.completed / goal.target) * 100));

  return (
    <div>
      {/* 顶部问候 + 每日目标 */}
      <div className="banner">
        <div className="row between wrap" style={{ gap: 20 }}>
          <div>
            <h2 style={{ fontSize: 24 }}>你好，{user?.displayName || user?.username} 👋</h2>
            <p className="dim mt">
              今日目标已完成 <span className="bold" style={{ color: 'var(--accent)' }}>{goal.completed}/{goal.target}</span> 节
              {goal.remaining > 0 ? `，还差 ${goal.remaining} 节就达标啦，加油！` : '，太棒了，今天已达标 🎉'}
            </p>
            <div className="mt" style={{ maxWidth: 360 }}>
              <Progress value={goalPct} />
            </div>
          </div>
          <div className="row" style={{ gap: 26 }}>
            <div className="stat"><div className="stat-num" style={{ color: '#ffcf87' }}>🔥 {stats.streak}</div><div className="stat-label">连续学习（天）</div></div>
            <div className="stat"><div className="stat-num" style={{ color: '#aab4ff' }}>⚡ {stats.xp}</div><div className="stat-label">累计经验值</div></div>
            <div className="stat"><div className="stat-num" style={{ color: '#7ce4d6' }}>Lv.{user?.level}</div><div className="stat-label">当前等级</div></div>
          </div>
        </div>
      </div>

      {/* 关键数据 */}
      <div className="grid grid-4 mt-lg">
        <StatCard icon="📚" num={stats.lessonsCompleted} label="已完成课时" sub={`全部共 ${stats.totalLessons} 节`} />
        <StatCard icon="🎯" num={`${stats.avgScore}%`} label="平均得分" sub="所有已完成课时" />
        <StatCard icon="🌍" num={stats.languagesTried} label="学习中语言" sub={`共 ${langs.length} 种可选`} />
        <StatCard icon="🏅" num={stats.coursesCompleted} label="完成课程" sub="整门课程学完" />
      </div>

      {/* 个性化推荐 */}
      <div className="between mt-lg">
        <h3 style={{ fontSize: 19 }}>🧭 为你推荐的学习路径</h3>
        <Link to="/languages" className="btn btn-ghost btn-sm">浏览全部课程</Link>
      </div>
      <div className="grid grid-2 mt">
        {reco.recommendations.length === 0 && (
          <div className="card dim">太厉害了，你已完成所有推荐内容！可以去探索新的语言。</div>
        )}
        {reco.recommendations.map((r) => (
          <div key={`${r.tag}-${r.lessonId}`} className="card card-hover" style={{ cursor: 'pointer' }} onClick={() => navigate(`/lessons/${r.lessonId}`)}>
            <div className="row between">
              <span className={`tag ${r.tag === 'review' ? 'tag-warn' : r.tag === 'explore' ? 'tag-accent' : 'tag-primary'}`}>
                {r.tag === 'continue' ? '继续学习' : r.tag === 'review' ? '强化练习' : r.tag === 'explore' ? '探索新语种' : '完成课程'}
              </span>
              <span className="small muted">{r.durationMin} 分钟 · +{r.xpReward} XP</span>
            </div>
            <div className="row mt" style={{ gap: 12 }}>
              <div className="lang-flag" style={{ fontSize: 26 }}>{r.language.flag}</div>
              <div className="grow" style={{ minWidth: 0 }}>
                <div className="bold" style={{ fontSize: 15.5 }}>{TYPE_ICON[r.type]} {r.title}</div>
                <div className="small muted">{r.language.name} · {r.courseTitle}</div>
              </div>
            </div>
            <div className="small dim mt" style={{ fontStyle: 'italic' }}>💡 {r.reason}</div>
          </div>
        ))}
      </div>

      {/* 继续学习 + 最近活动 */}
      <div className="grid grid-2 mt-lg">
        <div className="card">
          <div className="between mb"><h3 style={{ fontSize: 17 }}>📖 我的语言</h3><Link to="/languages" className="small" style={{ color: 'var(--primary)' }}>全部 →</Link></div>
          {activeLangs.length === 0 && <div className="dim small">还没有开始学习，去选一门语言吧！</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {activeLangs.map((l) => (
              <Link key={l.code} to={`/languages/${l.code}`} className="row" style={{ gap: 12 }}>
                <div className="lang-flag" style={{ fontSize: 24 }}>{l.flag}</div>
                <div className="grow">
                  <div className="between"><span className="bold small">{l.name}</span><span className="small muted">{l.learnedCount}/{l.lessonCount}</span></div>
                  <div className="mt" style={{ marginTop: 6 }}><Progress value={l.progress} thin /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="between mb"><h3 style={{ fontSize: 17 }}>🕘 最近学习</h3><Link to="/progress" className="small" style={{ color: 'var(--primary)' }}>详细进度 →</Link></div>
          {recent.length === 0 && <div className="dim small">暂无学习记录，完成第一节课程后会显示在这里。</div>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recent.slice(0, 5).map((r, i) => (
              <div key={i} className="row between">
                <div className="row" style={{ gap: 10, minWidth: 0 }}>
                  <span>{r.flag}</span>
                  <span className="grow" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</span>
                </div>
                <div className="row" style={{ gap: 10 }}>
                  <span className="tag tag-sm">{r.score}分</span>
                  <span className="small muted">{formatDate(r.at)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-lg">
            <div className="small muted mb">近 7 天学习量</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 70 }}>
              {weekly.map((d) => {
                const max = Math.max(1, ...weekly.map((x) => x.count));
                return (
                  <div key={d.date} title={`${d.date}: ${d.count} 节`} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                    <div style={{ height: `${(d.count / max) * 100}%`, minHeight: 4, borderRadius: 6, background: d.count ? 'var(--grad)' : '#232a47' }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
