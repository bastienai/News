import express from 'express';
import { all, get } from '../db.js';
import { requireAuth, optionalAuth } from '../auth.js';
import { computeStats } from '../engine.js';

const router = express.Router();

function metricFor(rule, stats) {
  switch (rule.type) {
    case 'lessons_count': return stats.lessonsCompleted;
    case 'xp': return stats.xp;
    case 'streak': return stats.streak;
    case 'languages_tried': return stats.languagesTried;
    case 'posts_count': return stats.postsCount;
    case 'perfect_score': return stats.perfectScores;
    case 'course_complete': return stats.coursesCompleted;
    default: return 0;
  }
}

router.get('/achievements', optionalAuth, (req, res) => {
  const list = all('SELECT * FROM achievements ORDER BY order_index').map((a) => {
    const rule = JSON.parse(a.rule);
    return {
      code: a.code, title: a.title, description: a.description, icon: a.icon,
      xpReward: a.xp_reward, rule,
      unlocked: false, unlockedAt: null, current: 0, target: rule.value
    };
  });

  if (!req.userId) return res.json({ achievements: list, unlockedCount: 0, total: list.length });

  const unlocked = new Map(
    all('SELECT achievement_id, unlocked_at FROM user_achievements WHERE user_id = ?', req.userId)
      .map((r) => [r.achievement_id, r.unlocked_at])
  );
  const stats = computeStats(req.userId);
  const byId = new Map(all('SELECT * FROM achievements').map((a) => [a.id, a]));

  const enriched = list.map((a) => {
    const dbRow = [...byId.values()].find((x) => x.code === a.code);
    const isUnlocked = unlocked.has(dbRow.id);
    return {
      ...a,
      unlocked: isUnlocked,
      unlockedAt: isUnlocked ? unlocked.get(dbRow.id) : null,
      current: Math.min(metricFor(a.rule, stats), a.target)
    };
  });

  res.json({
    achievements: enriched,
    unlockedCount: enriched.filter((a) => a.unlocked).length,
    total: enriched.length
  });
});

router.get('/leaderboard', optionalAuth, (req, res) => {
  const rows = all(
    `SELECT id, username, display_name, avatar, xp, streak, active_language FROM users ORDER BY xp DESC, id ASC LIMIT 20`
  );
  const leaderboard = rows.map((u, i) => ({
    rank: i + 1,
    id: u.id,
    username: u.username,
    displayName: u.display_name,
    avatar: u.avatar,
    xp: u.xp,
    streak: u.streak,
    activeLanguage: u.active_language,
    isMe: req.userId === u.id
  }));
  const myRankRow = req.userId
    ? get(`SELECT COUNT(*) + 1 AS rank FROM users WHERE xp > (SELECT xp FROM users WHERE id = ?)`, req.userId)
    : null;
  res.json({ leaderboard, myRank: myRankRow ? myRankRow.rank : null });
});

router.get('/stats/overview', requireAuth, (req, res) => {
  const stats = computeStats(req.userId);
  const totalPosts = get('SELECT COUNT(*) AS c FROM posts').c;
  const totalLearners = get('SELECT COUNT(*) AS c FROM users').c;
  res.json({ stats, community: { totalPosts, totalLearners } });
});

export default router;
