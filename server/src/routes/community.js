import express from 'express';
import { all, get, run } from '../db.js';
import { requireAuth, optionalAuth } from '../auth.js';
import { checkAchievements } from '../engine.js';

const router = express.Router();

function shapePost(row, userId) {
  const likeCount = get('SELECT COUNT(*) AS c FROM post_likes WHERE post_id = ?', row.id).c;
  const commentCount = get('SELECT COUNT(*) AS c FROM comments WHERE post_id = ?', row.id).c;
  const liked = userId
    ? !!get('SELECT 1 AS x FROM post_likes WHERE post_id = ? AND user_id = ?', row.id, userId)
    : false;
  const lang = row.language_code ? get('SELECT flag, name FROM languages WHERE code = ?', row.language_code) : null;
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    topic: row.topic,
    createdAt: row.created_at,
    author: {
      id: row.user_id,
      username: row.username,
      displayName: row.display_name,
      avatar: row.avatar,
      xp: row.xp
    },
    language: lang ? { code: row.language_code, name: lang.name, flag: lang.flag } : null,
    likeCount,
    commentCount,
    liked,
    isMine: userId === row.user_id
  };
}

router.get('/community/posts', optionalAuth, (req, res) => {
  const { language, topic, sort } = req.query;
  let sql = `SELECT p.*, u.username, u.display_name, u.avatar, u.xp
               FROM posts p JOIN users u ON u.id = p.user_id WHERE 1=1`;
  const params = [];
  if (language) { sql += ' AND p.language_code = ?'; params.push(language); }
  if (topic) { sql += ' AND p.topic = ?'; params.push(topic); }
  sql += sort === 'hot'
    ? ` ORDER BY (SELECT COUNT(*) FROM post_likes pl WHERE pl.post_id = p.id) DESC, p.created_at DESC`
    : ` ORDER BY p.created_at DESC`;
  const rows = all(sql, ...params);
  res.json({ posts: rows.map((r) => shapePost(r, req.userId)) });
});

router.post('/community/posts', requireAuth, (req, res) => {
  const { title, content, topic, language } = req.body || {};
  if (!title || !content) return res.status(400).json({ error: '标题和内容不能为空' });
  if (String(title).length > 100) return res.status(400).json({ error: '标题不能超过 100 字' });
  const langOk = language && get('SELECT code FROM languages WHERE code = ?', language) ? language : null;
  const result = run(
    `INSERT INTO posts (user_id, language_code, topic, title, content, created_at)
     VALUES (?,?,?,?,?, datetime('now'))`,
    req.userId, langOk, topic || 'general', title, content
  );
  const newAchievements = checkAchievements(req.userId);
  const row = get(
    `SELECT p.*, u.username, u.display_name, u.avatar, u.xp FROM posts p JOIN users u ON u.id = p.user_id WHERE p.id = ?`,
    Number(result.lastInsertRowid)
  );
  res.json({
    post: shapePost(row, req.userId),
    newAchievements: newAchievements.map((a) => ({ code: a.code, title: a.title, icon: a.icon, description: a.description }))
  });
});

router.get('/community/posts/:id', optionalAuth, (req, res) => {
  const id = Number(req.params.id);
  const row = get(
    `SELECT p.*, u.username, u.display_name, u.avatar, u.xp FROM posts p JOIN users u ON u.id = p.user_id WHERE p.id = ?`, id
  );
  if (!row) return res.status(404).json({ error: '帖子不存在' });
  const comments = all(
    `SELECT c.*, u.username, u.display_name, u.avatar FROM comments c JOIN users u ON u.id = c.user_id
      WHERE c.post_id = ? ORDER BY c.created_at ASC`, id
  ).map((c) => ({
    id: c.id, content: c.content, createdAt: c.created_at,
    author: { id: c.user_id, username: c.username, displayName: c.display_name, avatar: c.avatar }
  }));
  res.json({ post: shapePost(row, req.userId), comments });
});

router.post('/community/posts/:id/like', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  if (!get('SELECT id FROM posts WHERE id = ?', id)) return res.status(404).json({ error: '帖子不存在' });
  const existing = get('SELECT 1 AS x FROM post_likes WHERE post_id = ? AND user_id = ?', id, req.userId);
  if (existing) run('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?', id, req.userId);
  else run('INSERT INTO post_likes (post_id, user_id) VALUES (?,?)', id, req.userId);
  const likeCount = get('SELECT COUNT(*) AS c FROM post_likes WHERE post_id = ?', id).c;
  res.json({ liked: !existing, likeCount });
});

router.post('/community/posts/:id/comments', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const { content } = req.body || {};
  if (!content || !String(content).trim()) return res.status(400).json({ error: '评论内容不能为空' });
  if (!get('SELECT id FROM posts WHERE id = ?', id)) return res.status(404).json({ error: '帖子不存在' });
  const result = run(
    `INSERT INTO comments (post_id, user_id, content, created_at) VALUES (?,?,?, datetime('now'))`,
    id, req.userId, String(content).trim()
  );
  const c = get(
    `SELECT c.*, u.username, u.display_name, u.avatar FROM comments c JOIN users u ON u.id = c.user_id WHERE c.id = ?`,
    Number(result.lastInsertRowid)
  );
  res.json({
    comment: {
      id: c.id, content: c.content, createdAt: c.created_at,
      author: { id: c.user_id, username: c.username, displayName: c.display_name, avatar: c.avatar }
    }
  });
});

export default router;
