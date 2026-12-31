import { useEffect, useState } from 'react';
import { learningApi } from '../lib/api.js';
import { Loading, Progress, StatCard, TYPE_ICON, formatDate } from '../components/Bits.jsx';

export default function ProgressPage() {
  const [data, setData] = useState(null);
  useEffect(() => { learningApi.progress().then(setData).catch(() => setData(false)); }, []);
  if (data === null) return <Loading text="正在汇总你的学习数据…" />;
  if (!data) return <div className="card">加载失败</div>;

  const { stats, byLanguage, byType, weekly, recent } = data;
  const maxWeekly = Math.max(1, ...weekly.map((d) => d.count));

  return (
    <div>
      <div className="grid grid-4">
        <StatCard icon="📚" num={stats.lessonsCompleted} label="已完成课时" sub={`共 ${stats.totalLessons} 节 · 完成度 ${Math.round((stats.lessonsCompleted / stats.totalLessons) * 100)}%`} />
        <StatCard icon="🔥" num={stats.streak} label="连续学习天数" color="#ffcf87" sub="每日学习保持连续" />
        <StatCard icon="⚡" num={stats.xp} label="累计经验值" color="#aab4ff" sub={`已完成 ${stats.coursesCompleted} 门课程`} />
        <StatCard icon="🎯" num={`${stats.avgScore}%`} label="平均得分" color="#7ce4d6" sub={`满分次数 ${stats.perfectScores}`} />
      </div>

      <div className="grid grid-2 mt-lg">
        <div className="card">
          <h3 style={{ fontSize: 17 }}>近 7 天学习量</h3>
          <div className="chart mt">
            {weekly.map((d) => (
              <div key={d.date} className="bar-wrap">
                <div className="bar" style={{ height: `${(d.count / maxWeekly) * 100}%`, opacity: d.count ? 1 : 0.25 }} title={`${d.count} 节`} />
                <span className="small muted">{d.date.slice(8)}日</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 17 }}>各题型掌握度</h3>
          {byType.length === 0 && <div className="dim small mt">完成课时后这里会显示你的题型掌握情况。</div>}
          <div className="mt" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {byType.map((t) => (
              <div key={t.type}>
                <div className="between small mb"><span>{TYPE_ICON[t.type]} {t.label} · {t.done} 节</span><span className="muted">{t.avgScore}%</span></div>
                <div className="bar-line"><span style={{ width: `${t.avgScore}%`, background: t.avgScore >= 85 ? 'var(--success)' : t.avgScore >= 60 ? 'var(--warn)' : 'var(--danger)' }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-lg">
        <h3 style={{ fontSize: 17 }}>各语言学习进度</h3>
        <div className="mt" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {byLanguage.map((l) => (
            <div key={l.code}>
              <div className="between small mb">
                <span>{l.flag} {l.name} · 已学 {l.done}/{l.total}</span>
                <span className="muted">{l.done > 0 ? `平均 ${l.avgScore}%` : '尚未开始'}</span>
              </div>
              <Progress value={l.progress} thin />
            </div>
          ))}
        </div>
      </div>

      <div className="card mt-lg">
        <h3 style={{ fontSize: 17 }}>最近学习记录</h3>
        {recent.length === 0 && <div className="dim small mt">暂无记录。</div>}
        <div className="mt" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {recent.map((r, i) => (
            <div key={i} className="row between">
              <div className="row" style={{ gap: 10, minWidth: 0 }}>
                <span>{r.flag}</span>
                <span className="grow" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</span>
                <span className="tag tag-sm">{r.typeLabel}</span>
              </div>
              <div className="row" style={{ gap: 10 }}>
                <span className="tag tag-sm tag-success">{r.score} 分</span>
                <span className="small muted">{formatDate(r.at)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
