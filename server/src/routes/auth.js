import express from 'express';
import bcrypt from 'bcryptjs';
import { get, run } from '../db.js';
import { signToken, requireAuth } from '../auth.js';
import { levelFromXp, touchStreak } from '../engine.js';

const router = express.Router();

const AVATARS = ['🦊', '🐼', '🦁', '🐧', '🐨', '🐯', '🦉', '🐸', '🐙', '🦄'];

export function publicUser(user) {
  if (!user) return null;
  const lv = levelFromXp(user.xp);
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    displayName: user.display_name,
    avatar: user.avatar,
    bio: user.bio,
    xp: user.xp,
    streak: user.streak,
    activeLanguage: user.active_language,
    createdAt: user.created_at,
    level: lv.level,
    levelProgress: lv.progress,
    xpToNext: Math.max(0, lv.nextCeil - user.xp)
  };
}

router.post('/register', (req, res) => {
  const { username, email, password, activeLanguage } = req.body || {};
  if (!username || !email || !password) {
    return res.status(400).json({ error: '用户名、邮箱和密码均为必填项' });
  }
  if (!/^[\w.\-]{3,20}$/.test(username)) {
    return res.status(400).json({ error: '用户名需为 3-20 位字母、数字或下划线' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: '密码至少需要 6 位' });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: '邮箱格式不正确' });
  }
  if (get('SELECT id FROM users WHERE username = ?', username)) {
    return res.status(409).json({ error: '该用户名已被注册' });
  }
  if (get('SELECT id FROM users WHERE email = ?', email)) {
    return res.status(409).json({ error: '该邮箱已被注册' });
  }
  const lang = activeLanguage && get('SELECT code FROM languages WHERE code = ?', activeLanguage)
    ? activeLanguage : 'en';
  const avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
  const result = run(
    `INSERT INTO users (username,email,password_hash,display_name,avatar,xp,streak,last_active,active_language,bio)
     VALUES (?,?,?,?,?,0,1,date('now'),?,?)`,
    username, email, bcrypt.hashSync(password, 10), username, avatar, lang, ''
  );
  const user = get('SELECT * FROM users WHERE id = ?', Number(result.lastInsertRowid));
  res.json({ token: signToken(user), user: publicUser(user) });
});

router.post('/login', (req, res) => {
  const { account, password } = req.body || {};
  if (!account || !password) return res.status(400).json({ error: '请输入账号和密码' });
  const user = get('SELECT * FROM users WHERE username = ? OR email = ?', account, account);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: '账号或密码错误' });
  }
  touchStreak(user.id);
  const fresh = get('SELECT * FROM users WHERE id = ?', user.id);
  res.json({ token: signToken(fresh), user: publicUser(fresh) });
});

router.get('/me', requireAuth, (req, res) => {
  const user = get('SELECT * FROM users WHERE id = ?', req.userId);
  if (!user) return res.status(404).json({ error: '用户不存在' });
  res.json({ user: publicUser(user) });
});

router.patch('/me', requireAuth, (req, res) => {
  const { displayName, bio, avatar, activeLanguage } = req.body || {};
  const user = get('SELECT * FROM users WHERE id = ?', req.userId);
  if (!user) return res.status(404).json({ error: '用户不存在' });
  run(
    `UPDATE users SET display_name = ?, bio = ?, avatar = ?, active_language = ? WHERE id = ?`,
    displayName ?? user.display_name,
    bio ?? user.bio,
    avatar ?? user.avatar,
    activeLanguage ?? user.active_language,
    req.userId
  );
  const fresh = get('SELECT * FROM users WHERE id = ?', req.userId);
  res.json({ user: publicUser(fresh) });
});

export default router;
