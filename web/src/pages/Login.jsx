import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';

export function AuthShell({ title, subtitle, children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 430 }}>
        <Link to="/welcome" className="row center" style={{ gap: 11, marginBottom: 22, justifyContent: 'center' }}>
          <div className="brand-logo">🌐</div>
          <div className="brand-name" style={{ fontSize: 20 }}>LinguaFlow</div>
        </Link>
        <div className="card pad-lg">
          <h2 style={{ fontSize: 24 }}>{title}</h2>
          <p className="dim small mt" style={{ marginBottom: 22 }}>{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ account: '', password: '' });
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await login(form);
      toast.success(`欢迎回来，${user.displayName || user.username}！`);
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const fillDemo = () => setForm({ account: 'demo', password: 'demo123' });

  return (
    <AuthShell title="登录" subtitle="继续你的语言学习之旅">
      <form onSubmit={onSubmit}>
        <div className="field">
          <label>用户名或邮箱</label>
          <input className="input" value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} placeholder="请输入用户名或邮箱" autoFocus />
        </div>
        <div className="field">
          <label>密码</label>
          <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="请输入密码" />
        </div>
        <button className="btn btn-primary btn-block btn-lg" disabled={busy}>
          {busy ? '登录中…' : '登录'}
        </button>
      </form>
      <div className="row between mt" style={{ gap: 10 }}>
        <button className="btn btn-ghost btn-sm" type="button" onClick={fillDemo}>使用演示账号</button>
        <Link to="/register" className="small" style={{ color: 'var(--primary)' }}>还没有账号？去注册</Link>
      </div>
      <div className="mt" style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
        <div className="small muted">演示账号：<span className="dim">demo / demo123</span></div>
      </div>
    </AuthShell>
  );
}
