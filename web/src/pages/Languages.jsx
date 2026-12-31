import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { catalogApi } from '../lib/api.js';
import { Loading, Progress, Empty } from '../components/Bits.jsx';

export default function Languages() {
  const [langs, setLangs] = useState(null);
  useEffect(() => { catalogApi.languages().then((d) => setLangs(d.languages)).catch(() => setLangs([])); }, []);

  if (!langs) return <Loading text="正在加载课程体系…" />;
  if (!langs.length) return <Empty icon="🌐" title="暂无语言课程" />;

  return (
    <div>
      <p className="dim mb">选择一门语言开始学习。每种语言都按 A1 / A2 / B1 分级，循序渐进。</p>
      <div className="grid grid-3">
        {langs.map((l) => (
          <Link key={l.code} to={`/languages/${l.code}`} className="card card-hover lang-card">
            <div className="row between">
              <div className="lang-flag">{l.flag}</div>
              {l.progress > 0 && <span className="tag tag-success">{l.progress}%</span>}
            </div>
            <div className="mt">
              <div className="lang-name">{l.name}</div>
              <div className="lang-native">{l.nativeName}</div>
            </div>
            <p className="dim small mt" style={{ minHeight: 40 }}>{l.description}</p>
            <div className="row small muted mt"><span>📚 {l.courseCount} 门课程</span><span>·</span><span>🎯 {l.lessonCount} 节课时</span></div>
            <div className="mt" style={{ marginTop: 14 }}>
              <Progress value={l.progress} thin />
              <div className="small muted mt" style={{ marginTop: 6 }}>已学 {l.learnedCount}/{l.lessonCount}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
