import en from './en.js';
import ja from './ja.js';
import ko from './ko.js';
import es from './es.js';
import fr from './fr.js';

export const languages = [en, ja, ko, es, fr].sort((a, b) => a.order_index - b.order_index);

// 成就定义：rule.type 用于解锁判定
export const achievements = [
  { code: 'first_step', title: '启程者', description: '完成你的第一节课程', icon: '🚀', xp_reward: 10, rule: { type: 'lessons_count', value: 1 }, order_index: 1 },
  { code: 'getting_started', title: '渐入佳境', description: '累计完成 5 节课程', icon: '🌱', xp_reward: 20, rule: { type: 'lessons_count', value: 5 }, order_index: 2 },
  { code: 'hard_worker', title: '勤学不辍', description: '累计完成 15 节课程', icon: '📚', xp_reward: 40, rule: { type: 'lessons_count', value: 15 }, order_index: 3 },
  { code: 'scholar', title: '博学者', description: '累计完成 30 节课程', icon: '🎓', xp_reward: 80, rule: { type: 'lessons_count', value: 30 }, order_index: 4 },
  { code: 'xp_100', title: '小有所成', description: '累计获得 100 点经验值', icon: '⭐', xp_reward: 10, rule: { type: 'xp', value: 100 }, order_index: 5 },
  { code: 'xp_500', title: '经验丰富', description: '累计获得 500 点经验值', icon: '🌟', xp_reward: 30, rule: { type: 'xp', value: 500 }, order_index: 6 },
  { code: 'streak_3', title: '习惯养成', description: '连续学习 3 天', icon: '🔥', xp_reward: 20, rule: { type: 'streak', value: 3 }, order_index: 7 },
  { code: 'streak_7', title: '持之以恒', description: '连续学习 7 天', icon: '🔥', xp_reward: 50, rule: { type: 'streak', value: 7 }, order_index: 8 },
  { code: 'perfect_score', title: '完美主义', description: '在一节课中获得满分', icon: '💯', xp_reward: 15, rule: { type: 'perfect_score', value: 1 }, order_index: 9 },
  { code: 'course_master', title: '课程达人', description: '完成一个课程的全部课时', icon: '🏅', xp_reward: 60, rule: { type: 'course_complete', value: 1 }, order_index: 10 },
  { code: 'polyglot', title: '多语达人', description: '至少学习 3 种不同的语言', icon: '🌍', xp_reward: 50, rule: { type: 'languages_tried', value: 3 }, order_index: 11 },
  { code: 'social_butterfly', title: '社区之星', description: '在社区发布第一条帖子', icon: '💬', xp_reward: 15, rule: { type: 'posts_count', value: 1 }, order_index: 12 }
];
