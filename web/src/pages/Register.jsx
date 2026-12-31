import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { catalogApi } from '../lib/api.js';
import { AuthShell } from './Login.jsx';

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', activeLanguage: 'en' });
  const [langs, setLangs] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    catalogApi.languages().then((d) => setLangs(d.languages)).catch(() => {});
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await register(form);
      toast.success(`注册成功，欢迎加入 LinguaFlow，${user.displayName}！`);
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="创建账号" subtitle="免费注册，解锁全部课程与学习工具">
      <form onSubmit={onSubmit}>
        <div className="field">
          <label>用户名</label>
          <input className="input" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="3-20 位字母、数字或下划线" autoFocus />
        </div>
        <div className="field">
          <label>邮箱</label>
          <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        </div>
        <div className="field">
          <label>密码</label>
          <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="至少 6 位" />
        </div>
        <div className="field">
          <label>想学的语言</label>
          <select className="select" value={form.activeLanguage} onChange={(e) => setForm({ ...form, activeLanguage: e.target.value })}>
            {langs.map((l) => <option key={l.code} value={l.code}>{l.flag} {l.name} · {l.nativeName}</option>)}
          </select>
        </div>
        <button className="btn btn-primary btn-block btn-lg" disabled={busy}>
          {busy ? '注册中…' : '注册并开始学习'}
        </button>
      </form>
      <div className="row center mt" style={{ justifyContent: 'center' }}>
        <Link to="/login" className="small" style={{ color: 'var(--primary)' }}>已有账号？去登录</Link>
      </div>
    </AuthShell>
  );
}
