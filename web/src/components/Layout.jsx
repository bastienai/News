import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Avatar, Progress } from './Bits.jsx';

const NAV = [
  { to: '/', label: '学习中心', icon: '🏠', end: true },
  { to: '/languages', label: '语言课程', icon: '📚' },
  { to: '/progress', label: '学习进度', icon: '📈' },
  { to: '/achievements', label: '成就排行', icon: '🏆' },
  { to: '/community', label: '学习社区', icon: '💬' },
  { to: '/profile', label: '个人中心', icon: '👤' }
];

const TITLES = {
  '/': ['学习中心', '欢迎回来，继续保持你的学习节奏'],
  '/languages': ['语言课程', '选择一门语言，开启分级学习'],
  '/progress': ['学习进度', '追踪你的学习轨迹与薄弱环节'],
  '/achievements': ['成就排行', '解锁成就，与全球学习者同台竞技'],
  '/community': ['学习社区', '分享经验、答疑解惑、共同进步'],
  '/profile': ['个人中心', '管理你的资料与学习偏好']
};

export default function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const base = '/' + (location.pathname.split('/')[1] || '');
  const [title, sub] = TITLES[base] || TITLES['/'];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">🌐</div>
          <div>
            <div className="brand-name">LinguaFlow</div>
            <div className="brand-sub">Learn · Flow · Grow</div>
          </div>
        </div>
        <div className="nav-section">学习</div>
        {NAV.slice(0, 5).map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="ico">{n.icon}</span>{n.label}
          </NavLink>
        ))}
        <div className="nav-section">账户</div>
        {NAV.slice(5).map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <span className="ico">{n.icon}</span>{n.label}
          </NavLink>
        ))}
        <div className="sidebar-foot">
          <div className="card" style={{ padding: 14 }}>
            <div className="row" style={{ gap: 10 }}>
              <Avatar user={user} size="avatar-sm" />
              <div className="grow" style={{ minWidth: 0 }}>
                <div className="bold" style={{ fontSize: 13.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.displayName || user?.username}
                </div>
                <div className="small muted">Lv.{user?.level} · {user?.xp} XP</div>
              </div>
            </div>
            <div className="mt" style={{ marginTop: 10 }}>
              <Progress value={user?.levelProgress || 0} thin />
            </div>
            <button className="btn btn-ghost btn-sm btn-block mt" style={{ marginTop: 12 }} onClick={() => { logout(); navigate('/login'); }}>
              退出登录
            </button>
          </div>
        </div>
      </aside>

      <div className="main">
        <div className="topbar">
          <div className="row" style={{ gap: 12 }}>
            <button className="menu-btn btn btn-ghost btn-sm" onClick={() => setOpen((o) => !o)} style={{ display: undefined }}>☰</button>
            <div>
              <h1>{title}</h1>
              <div className="topbar-sub">{sub}</div>
            </div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <span className="tag tag-warn">🔥 {user?.streak || 0} 天</span>
            <span className="tag tag-primary">⚡ {user?.xp || 0} XP</span>
            <Avatar user={user} size="avatar-sm" />
          </div>
        </div>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
