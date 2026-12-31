import { all, get, run } from './db.js';

/** 计算用户的学习统计，供成就判定与进度展示使用 */
export function computeStats(userId) {
  const user = get('SELECT * FROM users WHERE id = ?', userId);
  if (!user) return null;

  const lessonsCompleted = get(
    `SELECT COUNT(*) AS c FROM progress WHERE user_id = ? AND status = 'completed'`, userId
  ).c;

  const avgScore = get(
    `SELECT COALESCE(ROUND(AVG(score)),0) AS a FROM progress WHERE user_id = ?`, userId
  ).a;

  const languagesTried = get(
    `SELECT COUNT(DISTINCT c.language_code) AS c
       FROM progress p JOIN lessons l ON l.id = p.lesson_id JOIN courses c ON c.id = l.course_id
      WHERE p.user_id = ?`, userId
  ).c;

  const postsCount = get('SELECT COUNT(*) AS c FROM posts WHERE user_id = ?', userId).c;

  const perfectScores = get(
    `SELECT COUNT(*) AS c FROM progress WHERE user_id = ? AND score >= 100`, userId
  ).c;

  const totalLessons = get('SELECT COUNT(*) AS c FROM lessons').c;

  // 完整完成的课程数
  const coursesCompleted = all(
    `SELECT c.id,
            (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS total,
            (SELECT COUNT(*) FROM progress p JOIN lessons l2 ON l2.id = p.lesson_id
              WHERE l2.course_id = c.id AND p.user_id = ? AND p.status='completed') AS done
       FROM courses c`, userId
  ).filter((row) => row.total > 0 && row.done >= row.total).length;

  return {
    xp: user.xp,
    streak: user.streak,
    lessonsCompleted,
    totalLessons,
    avgScore,
    languagesTried,
    postsCount,
    perfectScores,
    coursesCompleted
  };
}

function ruleSatisfied(rule, stats) {
  switch (rule.type) {
    case 'lessons_count': return stats.lessonsCompleted >= rule.value;
    case 'xp': return stats.xp >= rule.value;
    case 'streak': return stats.streak >= rule.value;
    case 'languages_tried': return stats.languagesTried >= rule.value;
    case 'posts_count': return stats.postsCount >= rule.value;
    case 'perfect_score': return stats.perfectScores >= rule.value;
    case 'course_complete': return stats.coursesCompleted >= rule.value;
    default: return false;
  }
}

/** 检查并按需解锁成就，返回新解锁的成就列表 */
export function checkAchievements(userId) {
  const stats = computeStats(userId);
  if (!stats) return [];

  const unlockedIds = new Set(
    all('SELECT achievement_id FROM user_achievements WHERE user_id = ?', userId).map((r) => r.achievement_id)
  );
  const allAchievements = all('SELECT * FROM achievements ORDER BY order_index');
  const newly = [];

  for (const a of allAchievements) {
    if (unlockedIds.has(a.id)) continue;
    const rule = JSON.parse(a.rule);
    if (ruleSatisfied(rule, stats)) {
      run('INSERT OR IGNORE INTO user_achievements (user_id, achievement_id) VALUES (?,?)', userId, a.id);
      if (a.xp_reward > 0) run('UPDATE users SET xp = xp + ? WHERE id = ?', a.xp_reward, userId);
      newly.push({ ...a, rule });
    }
  }
  return newly;
}

/** 更新登录活跃与连续学习天数 */
export function touchStreak(userId) {
  const user = get('SELECT streak, last_active FROM users WHERE id = ?', userId);
  const today = new Date().toISOString().slice(0, 10);
  if (user.last_active === today) return user.streak;

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const streak = user.last_active === yesterday ? user.streak + 1 : 1;
  run('UPDATE users SET streak = ?, last_active = ? WHERE id = ?', streak, today, userId);
  return streak;
}

export function levelFromXp(xp) {
  const level = Math.floor(Math.sqrt(xp / 60)) + 1;
  const currentFloor = Math.pow(level - 1, 2) * 60;
  const nextCeil = Math.pow(level, 2) * 60;
  return {
    level,
    currentFloor,
    nextCeil,
    progress: Math.min(100, Math.round(((xp - currentFloor) / (nextCeil - currentFloor)) * 100))
  };
}
