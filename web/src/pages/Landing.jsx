import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: '🎯', title: '分级课程体系', desc: 'A1 到 B1 的能力分级，覆盖英语、日语、韩语、西班牙语、法语，路径清晰、循序渐进。' },
  { icon: '🧩', title: '互动式学习模块', desc: '单词记忆、语法练习、口语跟读、听力训练四大模块，边学边练，即时反馈。' },
  { icon: '📈', title: '学习进度追踪', desc: '可视化你的学习轨迹、连续打卡天数与各题型掌握度，进步看得见。' },
  { icon: '🧭', title: '个性化学习路径', desc: '基于你的水平与薄弱项，智能推荐下一节最该学的课程。' },
  { icon: '💬', title: '社区交流', desc: '与全球学习者分享笔记、提问答疑，让学习不再孤单。' },
  { icon: '🏆', title: '成就激励', desc: '12 项成就徽章与实时排行榜，用游戏化机制点亮学习动力。' }
];

const LANGS = ['🇬🇧', '🇯🇵', '🇰🇷', '🇪🇸', '🇫🇷'];

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="row" style={{ gap: 11 }}>
          <div className="brand-logo">🌐</div>
          <div>
            <div className="brand-name">LinguaFlow</div>
            <div className="brand-sub">Learn · Flow · Grow</div>
          </div>
        </div>
        <div className="row" style={{ gap: 10 }}>
          <Link to="/login" className="btn btn-ghost">登录</Link>
          <Link to="/register" className="btn btn-primary">免费开始</Link>
        </div>
      </nav>

      <header className="hero">
        <span className="tag tag-accent">🌍 沉浸式多语种学习平台</span>
        <h1 className="mt">让每一种语言<br />都自然流进你的生活</h1>
        <p className="lead">
          从分级课程到互动练习，从进度追踪到社区激励，LinguaFlow 为你打造完整的语言学习闭环。
        </p>
        <div className="row center mt-lg" style={{ gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="btn btn-primary btn-lg">立即免费开始学习</Link>
          <Link to="/login" className="btn btn-ghost btn-lg">我已有账号</Link>
        </div>
        <div className="flag-strip">
          {LANGS.map((f) => <span key={f}>{f}</span>)}
        </div>
      </header>

      <section className="section">
        <div className="grid grid-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="card card-hover">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="mt" style={{ fontSize: 17 }}>{f.title}</h3>
              <p className="dim small mt">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="banner row between wrap" style={{ gap: 20 }}>
          <div>
            <h2 style={{ fontSize: 24 }}>现在就开启你的第一节课</h2>
            <p className="dim mt">注册即可解锁全部课程、学习追踪与社区功能。</p>
          </div>
          <Link to="/register" className="btn btn-primary btn-lg">免费注册 →</Link>
        </div>
      </section>

      <footer className="section" style={{ paddingTop: 0, textAlign: 'center' }}>
        <div className="muted small">© {new Date().getFullYear()} LinguaFlow · 多语种在线学习平台演示项目</div>
      </footer>
    </div>
  );
}
