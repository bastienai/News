import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { communityApi } from '../lib/api.js';
import { useToast } from '../components/Toast.jsx';
import { Loading, Empty, formatDate } from '../components/Bits.jsx';

export default function PostDetail() {
  const { id } = useParams();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => { communityApi.post(id).then(setData).catch(() => setData(false)); }, [id]);

  if (data === null) return <Loading text="正在加载帖子…" />;
  if (!data) return <Empty icon="🔍" title="帖子不存在" action={<Link className="btn btn-primary" to="/community">返回社区</Link>} />;

  const { post, comments } = data;

  const like = async () => {
    const res = await communityApi.like(post.id);
    setData({ ...data, post: { ...post, liked: res.liked, likeCount: res.likeCount } });
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setBusy(true);
    try {
      const res = await communityApi.comment(post.id, comment.trim());
      setData({ ...data, comments: [...comments, res.comment], post: { ...post, commentCount: post.commentCount + 1 } });
      setComment('');
      toast.success('评论已发布');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ maxWidth: 820 }}>
      <Link to="/community" className="small" style={{ color: 'var(--primary)' }}>← 返回社区</Link>

      <div className="card pad-lg mt">
        <div className="row between" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 12 }}>
            <div className="avatar">{post.author.avatar}</div>
            <div>
              <div className="bold">{post.author.displayName || post.author.username}</div>
              <div className="small muted">{formatDate(post.createdAt)} · {post.author.xp} XP</div>
            </div>
          </div>
          <div className="row" style={{ gap: 8 }}>
            {post.language && <span className="tag">{post.language.flag} {post.language.name}</span>}
            <span className="tag tag-primary">{post.topic}</span>
          </div>
        </div>

        <h2 className="mt-lg" style={{ fontSize: 23 }}>{post.title}</h2>
        <div className="post-body mt" style={{ fontSize: 15.5, lineHeight: 1.8 }}>{post.content}</div>

        <div className="row mt-lg" style={{ gap: 16 }}>
          <button className={`icon-btn ${post.liked ? 'active' : ''}`} onClick={like}>{post.liked ? '❤️' : '🤍'} {post.likeCount} 点赞</button>
          <span className="icon-btn">💬 {comments.length} 评论</span>
        </div>
      </div>

      <div className="card mt">
        <h3 style={{ fontSize: 17 }} className="mb">评论 ({comments.length})</h3>
        <form onSubmit={submitComment} className="mb">
          <textarea className="textarea" style={{ minHeight: 80 }} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="友善地发表你的看法或解答…" />
          <div className="row mt" style={{ justifyContent: 'flex-end' }}>
            <button className="btn btn-primary btn-sm" disabled={busy || !comment.trim()}>{busy ? '发送中…' : '发表评论'}</button>
          </div>
        </form>

        {comments.length === 0 ? (
          <div className="dim small">还没有评论，来抢沙发吧～</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {comments.map((c) => (
              <div key={c.id} className="row" style={{ gap: 12, alignItems: 'flex-start', padding: '10px 0', borderTop: '1px solid var(--border)' }}>
                <div className="avatar avatar-sm">{c.author.avatar}</div>
                <div className="grow">
                  <div className="row between">
                    <span className="bold small">{c.author.displayName || c.author.username}</span>
                    <span className="small muted">{formatDate(c.createdAt)}</span>
                  </div>
                  <div className="mt" style={{ marginTop: 4 }}>{c.content}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
