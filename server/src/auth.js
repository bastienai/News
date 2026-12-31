import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'linguaflow-dev-secret-change-me';
const EXPIRES = '30d';

export function signToken(user) {
  return jwt.sign({ uid: user.id, username: user.username }, SECRET, { expiresIn: EXPIRES });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

function readToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) return header.slice(7);
  if (req.query && req.query.token) return String(req.query.token);
  return null;
}

/** 必须登录 */
export function requireAuth(req, res, next) {
  const payload = verifyToken(readToken(req));
  if (!payload) return res.status(401).json({ error: '未登录或登录已过期' });
  req.userId = payload.uid;
  next();
}

/** 可选登录：有 token 则解析，无则放行 */
export function optionalAuth(req, res, next) {
  const payload = verifyToken(readToken(req));
  if (payload) req.userId = payload.uid;
  next();
}
