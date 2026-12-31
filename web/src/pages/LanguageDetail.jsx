import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { catalogApi } from '../lib/api.js';
import { Loading, Progress, LevelChip, Empty, TYPE_ICON } from '../components/Bits.jsx';

export default function LanguageDetail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    setData(null);
    catalogApi.language(code).then(setData).catch((e) => setErr(e.message));
  }, [code]);

  if (err) return <Empty icon="🔍" title="未找到该语言" hint={err} action={<Link className="btn btn-primary" to="/languages">返回课程列表</Link>} />;
  if (!data) return <Loading text="正在加载课程…" />;

  const { language, courses } = data;

  return (
    <div>
      <div className="card pad-lg" style={{ borderColor: `${language.accent}55` }}>
        <div className="row between wrap" style={{ gap: 16 }}>
          <div className="row" style={{ gap: 16 }}>
            <div className="lang-flag" style={{ fontSize: 52 }}>{language.flag}</div>
            <div>
              <h2 style={{ fontSize: 26 }}>{language.name} · {language.nativeName}</h2>
              <p className="dim mt">{language.description}</p>
            </div>
          </div>
          <Link to="/languages" className="btn btn-ghost btn-sm">← 全部语言</Link>
        </div>
      </div>

      <div className="mt-lg" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {courses.map((course) => (
          <div key={course.id} className="card">
            <div className="between wrap" style={{ gap: 12 }}>
              <div className="row" style={{ gap: 12 }}>
                <LevelChip level={course.level} />
                <div>
                  <div className="bold" style={{ fontSize: 17 }}>{course.title}</div>
                  <div className="small muted">{course.levelName} · {course.lessonCount} 节课时 · 已完成 {course.completedCount}</div>
                </div>
              </div>
              <div className="row" style={{ gap: 12, minWidth: 180 }}>
                <div className="grow"><Progress value={course.progress} thin /></div>
                <Link to={`/courses/${course.id}`} className="btn btn-ghost btn-sm">查看</Link>
              </div>
            </div>
            <p className="dim small mt">{course.description}</p>

            <div className="mt" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {course.lessons.map((l, idx) => (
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
        ))}
      </div>
    </div>
  );
}
