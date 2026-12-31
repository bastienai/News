import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { catalogApi, communityApi } from '../lib/api.js';
import { useToast } from '../components/Toast.jsx';
import { Loading, Empty, formatDate } from '../components/Bits.jsx';

const TOPICS = ['英语', '日语', '韩语', '西语', '法语', '经验分享', '学习方法', 'general'];

function CreateModal({ langs, onClose, onCreated }) {
  const toast = useToast();
  const [form, setForm] = useState({ title: '', content: '', topic: '经验分享', language: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await communityApi.createPost({ ...form, language: form.language || undefined });
      toast.success('发布成功！');
      onCreated(res);
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-mask" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ fontSize: 20 }}>发布新帖子</h2>
        <p className="dim small mt mb">分享你的学习心得、提问或交流经验。</p>
        <form onSubmit={submit}>
          <div className="field">
            <label>标题</label>
            <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="一句话概括你的话题" maxLength={100} />
          </div>
          <div className="field">
            <label>内容</label>
            <textarea className="textarea" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="详细描述你的问题或想法…" />
          </div>
          <div className="grid grid-2" style={{ gap: 12 }}>
            <div className="field">
              <label>主题标签</label>
              <select className="select" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label>关联语言（可选）</label>
              <select className="select" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                <option value="">不指定</option>
                {langs.map((l) => <option key={l.code} value={l.code}>{l.flag} {l.name}</option>)}
              </select>
            </div>
          </div>
          <div className="row mt" style={{ justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>取消</button>
            <button className="btn btn-primary" disabled={busy || !form.title || !form.content}>{busy ? '发布中…' : '发布'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Community() {
  const toast = useToast();
  const [posts, setPosts] = useState(null);
  const [langs, setLangs] = useState([]);
  const [filter, setFilter] = useState({ language: '', sort: 'new' });
  const [showCreate, setShowCreate] = useState(false);

  const load = () => {
    setPosts(null);
    communityApi.posts(filter).then((d) => setPosts(d.posts)).catch((e) => { toast.error(e.message); setPosts([]); });
  };

  useEffect(() => { load(); }, [filter]);
  useEffect(() => { catalogApi.languages().then((d) => setLangs(d.languages)).catch(() => {}); }, []);

  const like = async (e, post) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await communityApi.like(post.id);
      setPosts((ps) => ps.map((p) => (p.id === post.id ? { ...p, liked: res.liked, likeCount: res.likeCount } : p)));
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div>
      <div className="between wrap mb" style={{ gap: 12 }}>
        <div className="tabs">
          <button className={`tab ${!filter.language ? 'active' : ''}`} onClick={() => setFilter({ ...filter, language: '' })}>全部</button>
          {langs.map((l) => (
            <button key={l.code} className={`tab ${filter.language === l.code ? 'active' : ''}`} onClick={() => setFilter({ ...filter, language: l.code })}>{l.flag} {l.name}</button>
          ))}
        </div>
        <div className="row" style={{ gap: 10 }}>
          <div className="tabs">
            <button className={`tab ${filter.sort === 'new' ? 'active' : ''}`} onClick={() => setFilter({ ...filter, sort: 'new' })}>最新</button>
            <button className={`tab ${filter.sort === 'hot' ? 'active' : ''}`} onClick={() => setFilter({ ...filter, sort: 'hot' })}>最热</button>
          </div>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>✏️ 发帖</button>
        </div>
      </div>

      {posts === null ? <Loading text="正在加载社区动态…" /> : posts.length === 0 ? (
        <Empty icon="💬" title="还没有帖子" hint="成为第一个分享学习心得的同学吧！" action={<button className="btn btn-primary" onClick={() => setShowCreate(true)}>发布第一条帖子</button>} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {posts.map((p) => (
            <Link to={`/community/${p.id}`} key={p.id} className="card card-hover post-card">
              <div className="row between" style={{ gap: 12 }}>
                <div className="row" style={{ gap: 10 }}>
                  <div className="avatar avatar-sm">{p.author.avatar}</div>
                  <div>
                    <div className="bold small">{p.author.displayName || p.author.username}</div>
                    <div className="small muted">{formatDate(p.createdAt)}</div>
                  </div>
                </div>
                <div className="row" style={{ gap: 8 }}>
                  {p.language && <span className="tag tag-sm">{p.language.flag} {p.language.name}</span>}
                  <span className="tag tag-primary tag-sm">{p.topic}</span>
                </div>
              </div>
              <div className="post-title mt">{p.title}</div>
              <div className="post-body mt" style={{ marginTop: 6 }}>{p.content.length > 160 ? p.content.slice(0, 160) + '…' : p.content}</div>
              <div className="row mt" style={{ gap: 16, marginTop: 14 }}>
                <button className={`icon-btn ${p.liked ? 'active' : ''}`} onClick={(e) => like(e, p)}>
                  {p.liked ? '❤️' : '🤍'} {p.likeCount}
                </button>
                <span className="icon-btn">💬 {p.commentCount}</span>
                <span className="small muted" style={{ marginLeft: 'auto' }}>查看详情 →</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {showCreate && (
        <CreateModal
          langs={langs}
          onClose={() => setShowCreate(false)}
          onCreated={(res) => setPosts((ps) => [res.post, ...(ps || [])])}
        />
      )}
    </div>
  );
}
