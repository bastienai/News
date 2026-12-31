import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { initSchema, get } from './db.js';
import authRoutes from './routes/auth.js';
import catalogRoutes from './routes/catalog.js';
import learningRoutes from './routes/learning.js';
import gamificationRoutes from './routes/gamification.js';
import communityRoutes from './routes/community.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

initSchema();

// 首次启动时自动写入种子数据
if (get('SELECT COUNT(*) AS c FROM languages').c === 0) {
  console.log('[server] 检测到空数据库，正在初始化种子数据…');
  await import('./seed.js');
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ ok: true, service: 'linguaflow', time: new Date().toISOString() }));

app.use('/api/auth', authRoutes);
app.use('/api', catalogRoutes);
app.use('/api', learningRoutes);
app.use('/api', gamificationRoutes);
app.use('/api', communityRoutes);

app.use('/api', (req, res) => res.status(404).json({ error: '接口不存在' }));

// 生产环境：托管前端构建产物
const distDir = path.join(__dirname, '..', '..', 'web', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.use((err, req, res, next) => {
  console.error('[error]', err);
  res.status(500).json({ error: '服务器内部错误' });
});

app.listen(PORT, () => {
  console.log(`[server] LinguaFlow API 已启动: http://localhost:${PORT}`);
});
