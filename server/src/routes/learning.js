import express from 'express';
import { all, get, run } from '../db.js';
import { requireAuth } from '../auth.js';
import { checkAchievements, computeStats, touchStreak } from '../engine.js';
import { publicUser } from './auth.js';

const router = express.Router();

const TYPE_LABEL = {
  vocabulary: '单词记忆', grammar: '语法练习', speaking: '口语跟读', listening: '听力训练'
};

router.post('/lessons/:id/complete', requireAuth, (req, res) => {
  const lessonId = Number(req.params.id);
  const lesson = get('SELECT * FROM lessons WHERE id = ?', lessonId);
  if (!lesson) return res.status(404).json({ error: '课时不存在' });

  const rawScore = Number(req.body?.score);
  const score = Number.isFinite(rawScore) ? Math.max(0, Math.min(100, Math.round(rawScore))) : 100;

  const existing = get('SELECT * FROM progress WHERE user_id = ? AND lesson_id = ?', req.userId, lessonId);
  let xpGained = 0;

  if (existing) {
    const best = Math.max(existing.score, score);
    run(
      `UPDATE progress SET score = ?, attempts = attempts + 1, status = 'completed', updated_at = datetime('now')
        WHERE user_id = ? AND lesson_id = ?`,
      best, req.userId, lessonId
    );
  } else {
    run(
      `INSERT INTO progress (user_id, lesson_id, status, score, attempts, updated_at)
       VALUES (?, ?, 'completed', ?, 1, datetime('now'))`,
      req.userId, lessonId, score
    );
    xpGained += lesson.xp_reward;
    run('UPDATE users SET xp = xp + ? WHERE id = ?', lesson.xp_reward, req.userId);
  }

  const bonus = !existing && score >= 100 ? 10 : 0;
  if (bonus) run('UPDATE users SET xp = xp + ? WHERE id = ?', bonus, req.userId);
  xpGained += bonus;

  touchStreak(req.userId);
  const newAchievements = checkAchievements(req.userId);
  const achXp = newAchievements.reduce((s, a) => s + a.xp_reward, 0);

  const user = get('SELECT * FROM users WHERE id = ?', req.userId);
  res.json({
    score,
    xpGained: xpGained + achXp,
    newAchievements: newAchievements.map((a) => ({ code: a.code, title: a.title, description: a.description, icon: a.icon })),
    user: publicUser(user)
  });
});

router.get('/progress', requireAuth, (req, res) => {
  const stats = computeStats(req.userId);

  const byLanguage = all(
    `SELECT l.code, l.name, l.flag, l.accent,
            COUNT(p.id) AS done,
            COALESCE(ROUND(AVG(p.score)),0) AS avg_score
       FROM languages l
       LEFT JOIN courses c ON c.language_code = l.code
       LEFT JOIN lessons le ON le.course_id = c.id
       LEFT JOIN progress p ON p.lesson_id = le.id AND p.user_id = ?
      GROUP BY l.code ORDER BY l.order_index`, req.userId
  ).map((r) => {
    const total = get(
      `SELECT COUNT(*) AS c FROM lessons le JOIN courses c ON c.id = le.course_id WHERE c.language_code = ?`, r.code
    ).c;
    return {
      code: r.code, name: r.name, flag: r.flag, accent: r.accent,
      done: r.done, total, avgScore: r.avg_score,
      progress: total ? Math.round((r.done / total) * 100) : 0
    };
  });

  const byType = all(
    `SELECT le.type, COUNT(p.id) AS done, COALESCE(ROUND(AVG(p.score)),0) AS avg_score
       FROM progress p JOIN lessons le ON le.id = p.lesson_id
      WHERE p.user_id = ? GROUP BY le.type`, req.userId
  ).map((r) => ({ type: r.type, label: TYPE_LABEL[r.type] || r.type, done: r.done, avgScore: r.avg_score }));

  // 最近 7 天活动
  const weekly = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    const c = get(
      `SELECT COUNT(*) AS c FROM progress WHERE user_id = ? AND date(updated_at) = ?`, req.userId, d
    ).c;
    weekly.push({ date: d, count: c });
  }

  const recent = all(
    `SELECT p.score, p.updated_at, l.title, l.type, c.language_code, lg.flag
       FROM progress p
       JOIN lessons l ON l.id = p.lesson_id
       JOIN courses c ON c.id = l.course_id
       JOIN languages lg ON lg.code = c.language_code
      WHERE p.user_id = ? ORDER BY p.updated_at DESC LIMIT 8`, req.userId
  ).map((r) => ({
    title: r.title, type: r.type, typeLabel: TYPE_LABEL[r.type] || r.type,
    language: r.language_code, flag: r.flag, score: r.score, at: r.updated_at
  }));

  res.json({ stats, byLanguage, byType, weekly, recent });
});

router.get('/recommendations', requireAuth, (req, res) => {
  const user = get('SELECT * FROM users WHERE id = ?', req.userId);
  const doneIds = new Set(
    all(`SELECT lesson_id FROM progress WHERE user_id = ? AND status='completed'`, req.userId).map((r) => r.lesson_id)
  );

  const reasons = [];
  const picks = [];
  const seen = new Set();

  const push = (lessonRow, reason, tag) => {
    if (!lessonRow || seen.has(lessonRow.id)) return;
    seen.add(lessonRow.id);
    const lang = get('SELECT * FROM languages WHERE code = ?', lessonRow.language_code);
    picks.push({
      lessonId: lessonRow.id,
      title: lessonRow.title,
      type: lessonRow.type,
      typeLabel: TYPE_LABEL[lessonRow.type] || lessonRow.type,
      summary: lessonRow.summary,
      durationMin: lessonRow.duration_min,
      xpReward: lessonRow.xp_reward,
      courseId: lessonRow.course_id,
      courseTitle: lessonRow.course_title,
      level: lessonRow.level,
      language: { code: lang.code, name: lang.name, flag: lang.flag, accent: lang.accent },
      reason,
      tag
    });
  };

  const activeLang = user.active_language || 'en';

  // 1) 继续当前语言的下一个未完成课时
  const nextInActive = all(
    `SELECT le.*, c.title AS course_title, c.level, c.language_code
       FROM lessons le JOIN courses c ON c.id = le.course_id
      WHERE c.language_code = ? ORDER BY c.order_index, le.order_index`, activeLang
  ).find((l) => !doneIds.has(l.id));
  if (nextInActive) push(nextInActive, `继续你的${get('SELECT name FROM languages WHERE code=?', activeLang).name}学习路径`, 'continue');

  // 2) 复习薄弱题型
  const weak = all(
    `SELECT le.type, ROUND(AVG(p.score)) AS avg_score
       FROM progress p JOIN lessons le ON le.id = p.lesson_id
      WHERE p.user_id = ? GROUP BY le.type ORDER BY avg_score ASC LIMIT 1`, req.userId
  )[0];
  if (weak && weak.avg_score < 90) {
    const review = all(
      `SELECT le.*, c.title AS course_title, c.level, c.language_code
         FROM lessons le JOIN courses c ON c.id = le.course_id
        WHERE le.type = ? AND c.language_code = ? ORDER BY c.order_index, le.order_index`, weak.type, activeLang
    ).find((l) => !doneIds.has(l.id));
    push(review || nextInActive, `强化${TYPE_LABEL[weak.type] || weak.type}，当前平均分 ${weak.avg_score}`, 'review');
  }

  // 3) 探索新语言
  const tried = new Set(all(
    `SELECT DISTINCT c.language_code AS code FROM progress p
       JOIN lessons le ON le.id = p.lesson_id JOIN courses c ON c.id = le.course_id
      WHERE p.user_id = ?`, req.userId
  ).map((r) => r.code));
  const newLang = all('SELECT * FROM languages ORDER BY order_index').find(
    (l) => l.code !== activeLang && !tried.has(l.code)
  );
  if (newLang) {
    const firstLesson = all(
      `SELECT le.*, c.title AS course_title, c.level, c.language_code
         FROM lessons le JOIN courses c ON c.id = le.course_id
        WHERE c.language_code = ? ORDER BY c.order_index, le.order_index LIMIT 1`, newLang.code
    )[0];
    push(firstLesson, `尝试新语言 ${newLang.name}${newLang.native_name}，拓展你的语言版图`, 'explore');
  }

  // 4) 巩固已学（已开始但未完成课程中的下一节）
  const inProgress = all(
    `SELECT * FROM (
       SELECT c.id, c.title, c.language_code, c.level,
              (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS total,
              (SELECT COUNT(*) FROM progress p JOIN lessons l2 ON l2.id = p.lesson_id
                WHERE l2.course_id = c.id AND p.user_id = ?) AS done
         FROM courses c
     ) WHERE done > 0 AND done < total ORDER BY done DESC LIMIT 1`, req.userId
  )[0];
  if (inProgress) {
    const nxt = all(
      `SELECT le.*, c.title AS course_title, c.level, c.language_code
         FROM lessons le JOIN courses c ON c.id = le.course_id
        WHERE c.id = ? ORDER BY le.order_index`, inProgress.id
    ).find((l) => !doneIds.has(l.id));
    push(nxt, `完成课程《${inProgress.title}》还剩 ${inProgress.total - inProgress.done} 节`, 'finish');
  }

  // 每日目标
  const todayDone = get(
    `SELECT COUNT(*) AS c FROM progress WHERE user_id = ? AND date(updated_at) = date('now')`, req.userId
  ).c;
  const dailyGoal = 3;

  res.json({
    recommendations: picks.slice(0, 5),
    dailyGoal: { target: dailyGoal, completed: todayDone, remaining: Math.max(0, dailyGoal - todayDone) },
    activeLanguage: activeLang
  });
});

export default router;
