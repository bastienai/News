import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { catalogApi } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { Loading, TYPE_ICON, TYPE_LABEL, SpeakButton } from '../components/Bits.jsx';
import FlashCards from '../components/FlashCards.jsx';
import Quiz from '../components/Quiz.jsx';
import ListeningModule from '../components/ListeningModule.jsx';
import SpeakPractice from '../components/SpeakPractice.jsx';
import { stopSpeak } from '../lib/speech.js';

function GrammarView({ content, speechCode, onStart }) {
  return (
    <div>
      <div className="card mb">
        <h3 style={{ fontSize: 18 }}>📐 语法讲解</h3>
        <p className="dim mt">{content.explanation}</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {content.points.map((p, i) => (
          <div key={i} className="grammar-point">
            <div className="row between">
              <span className="rule">{p.rule}</span>
            </div>
            <div className="small muted mt" style={{ marginTop: 4 }}>{p.detail}</div>
            <div className="mt" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {p.examples.map((ex, j) => (
                <div key={j} className="ex row between" style={{ alignItems: 'flex-start', gap: 10 }}>
                  <div>
                    <div className="t">{ex.text}</div>
                    <div className="tr">{ex.translation}</div>
                  </div>
                  <SpeakButton text={ex.text} lang={speechCode} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="row mt-lg" style={{ justifyContent: 'flex-end' }}>
        <button className="btn btn-primary btn-lg" onClick={onStart}>开始练习 →</button>
      </div>
    </div>
  );
}

function ResultScreen({ score, xpGained, newAchievements, onRetry, next, onBackCourse }) {
  const navigate = useNavigate();
  const pass = score >= 60;
  return (
    <div className="card pad-lg" style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
      <div className="result-ring" style={{ '--p': score }}>
        <div className="val">{score}</div>
      </div>
      <h2 className="mt-lg" style={{ fontSize: 24 }}>{score >= 90 ? '🎉 太棒了！' : pass ? '👏 完成本课！' : '💪 继续努力！'}</h2>
      <p className="dim mt">
        {score >= 90 ? '你的表现非常出色，继续保持！' : pass ? '本节内容已掌握，可以进入下一节。' : '建议再复习一遍，巩固后效果更好。'}
      </p>

      <div className="row center mt-lg" style={{ justifyContent: 'center', gap: 26 }}>
        <div className="stat"><div className="stat-num" style={{ color: 'var(--accent)' }}>+{xpGained}</div><div className="stat-label">获得经验值</div></div>
        <div className="stat"><div className="stat-num" style={{ color: '#aab4ff' }}>{score}%</div><div className="stat-label">本课得分</div></div>
      </div>

      {newAchievements && newAchievements.length > 0 && (
        <div className="mt-lg" style={{ textAlign: 'left' }}>
          <div className="small muted mb">🏆 解锁新成就</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {newAchievements.map((a) => (
              <div key={a.code} className="row" style={{ gap: 10, padding: '10px 14px', borderRadius: 12, background: 'rgba(255,182,72,.1)', border: '1px solid rgba(255,182,72,.3)' }}>
                <span style={{ fontSize: 22 }}>{a.icon}</span>
                <div><div className="bold small">{a.title}</div><div className="small muted">{a.description}</div></div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="row mt-lg" style={{ gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn btn-ghost" onClick={onRetry}>🔁 再练一次</button>
        {next && <button className="btn btn-primary" onClick={() => navigate(`/lessons/${next.id}`)}>下一节：{next.title} →</button>}
        <button className="btn btn-ghost" onClick={onBackCourse}>返回课程</button>
      </div>
    </div>
  );
}

export default function LessonPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [phase, setPhase] = useState('learn');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    setData(null); setPhase('learn'); setResult(null);
    catalogApi.lesson(id).then(setData).catch((e) => setErr(e.message));
    return () => stopSpeak();
  }, [id]);

  const lesson = data?.lesson;
  const speechCode = data?.language?.speechCode || 'en-US';

  const finish = async (score) => {
    try {
      const res = await catalogApi.completeLesson(id, score);
      setResult({ score, xpGained: res.xpGained, newAchievements: res.newAchievements, next: data.neighbors.next });
      await refresh();
      if (res.newAchievements?.length) toast.success(`解锁新成就：${res.newAchievements.map((a) => a.title).join('、')}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      toast.error(e.message);
    }
  };

  const body = useMemo(() => {
    if (!lesson) return null;
    const c = lesson.content;
    switch (lesson.type) {
      case 'vocabulary':
        return phase === 'learn'
          ? <FlashCards items={c.items} speechCode={speechCode} onFinish={() => setPhase('quiz')} />
          : <Quiz questions={c.quiz} accentLabel="单词测验" onFinish={(correct, total) => finish(Math.round((correct / total) * 100))} />;
      case 'grammar':
        return phase === 'learn'
          ? <GrammarView content={c} speechCode={speechCode} onStart={() => setPhase('quiz')} />
          : <Quiz questions={c.exercises} accentLabel="语法练习" onFinish={(correct, total) => finish(Math.round((correct / total) * 100))} />;
      case 'listening':
        return <ListeningModule audioText={c.audioText} translation={c.translation} transcript={c.transcript} questionSet={c.questions} speechCode={speechCode} onFinish={(correct, total) => finish(Math.round((correct / total) * 100))} />;
      case 'speaking':
        return <SpeakPractice sentences={c.sentences} speechCode={speechCode} tip={c.tip} onFinish={(avg) => finish(avg)} />;
      default:
        return <div className="dim">暂不支持的课时类型。</div>;
    }
  }, [lesson, phase, speechCode, id]);

  if (err) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40 }}>🔍</div>
          <div className="mt">未找到该课时：{err}</div>
          <Link to="/" className="btn btn-primary mt">返回首页</Link>
        </div>
      </div>
    );
  }
  if (!data) return <Loading text="正在加载课时…" />;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="topbar">
        <div className="row" style={{ gap: 12, minWidth: 0 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/courses/${data.course.id}`)}>← 返回课程</button>
          <div style={{ minWidth: 0 }}>
            <div className="bold" style={{ fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {data.language.flag} {lesson.title}
            </div>
            <div className="topbar-sub">{data.course.title} · {TYPE_LABEL[lesson.type]}</div>
          </div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <span className="tag tag-primary">{TYPE_ICON[lesson.type]} {lesson.typeLabel}</span>
          <span className="tag">{lesson.durationMin} 分钟</span>
          <span className="tag tag-accent">+{lesson.xpReward} XP</span>
        </div>
      </div>

      <div className="content" style={{ maxWidth: 860, margin: '0 auto', width: '100%' }}>
        {result ? (
          <ResultScreen
            score={result.score}
            xpGained={result.xpGained}
            newAchievements={result.newAchievements}
            next={result.next}
            onRetry={() => { setResult(null); setPhase('learn'); }}
            onBackCourse={() => navigate(`/courses/${data.course.id}`)}
          />
        ) : (
          <>
            <div className="lesson-head">
              <h1 style={{ fontSize: 22 }}>{lesson.title}</h1>
              {lesson.summary && <span className="small muted">{lesson.summary}</span>}
            </div>
            {body}
          </>
        )}
      </div>
    </div>
  );
}
