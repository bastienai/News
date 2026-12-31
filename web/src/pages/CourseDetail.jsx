import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { catalogApi } from '../lib/api.js';
import { Loading, Progress, LevelChip, Empty, TYPE_ICON } from '../components/Bits.jsx';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => { catalogApi.course(id).then(setData).catch((e) => setErr(e.message)); }, [id]);

  if (err) return <Empty icon="🔍" title="未找到该课程" hint={err} action={<Link className="btn btn-primary" to="/languages">返回课程列表</Link>} />;
  if (!data) return <Loading text="正在加载课程…" />;

  const { course, lessons } = data;
  const done = lessons.filter((l) => l.status === 'completed').length;
  const progress = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const next = lessons.find((l) => l.status !== 'completed') || lessons[0];

  return (
    <div>
      <div className="card pad-lg">
        <Link to={`/languages/${course.language.code}`} className="small" style={{ color: 'var(--primary)' }}>← {course.language.flag} {course.language.name} 课程</Link>
        <div className="row between wrap mt" style={{ gap: 16 }}>
          <div className="row" style={{ gap: 12 }}>
            <LevelChip level={course.level} />
            <div>
              <h2 style={{ fontSize: 24 }}>{course.title}</h2>
              <div className="small muted">{course.levelName} · {lessons.length} 节课时 · 已完成 {done}</div>
            </div>
          </div>
          {next && (
            <Link to={`/lessons/${next.id}`} className="btn btn-primary">
              {done === 0 ? '▶ 开始学习' : progress === 100 ? '🔁 复习课程' : '▶ 继续学习'}
            </Link>
          )}
        </div>
        <p className="dim mt">{course.description}</p>
        <div className="mt" style={{ marginTop: 16, maxWidth: 420 }}>
          <div className="between small muted mb"><span>课程进度</span><span>{progress}%</span></div>
          <Progress value={progress} />
        </div>
      </div>

      <h3 className="mt-lg" style={{ fontSize: 18 }}>课时列表</h3>
      <div className="mt" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {lessons.map((l, idx) => (
          <div key={l.id} className={`lesson-item ${l.status === 'completed' ? 'done' : ''}`} style={{ cursor: 'pointer' }} onClick={() => navigate(`/lessons/${l.id}`)}>
            <div className={`lesson-dot ${l.status === 'completed' ? 'done' : ''}`}>{l.status === 'completed' ? '✅' : TYPE_ICON[l.type]}</div>
            <div className="grow" style={{ minWidth: 0 }}>
              <div className="row" style={{ gap: 8 }}>
                <span className="bold" style={{ fontSize: 15 }}>{idx + 1}. {l.title}</span>
                <span className="tag tag-sm">{l.typeLabel}</span>
              </div>
              <div className="small muted">{l.summary}</div>
            </div>
            <div className="row" style={{ gap: 12 }}>
              <span className="small muted">{l.durationMin} 分钟</span>
              {l.score != null ? <span className="tag tag-success tag-sm">{l.score} 分</span> : <span className="tag tag-primary tag-sm">+{l.xpReward} XP</span>}
              <span className="dim">›</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
