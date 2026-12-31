import express from 'express';
import { all, get } from '../db.js';
import { optionalAuth } from '../auth.js';

const router = express.Router();

const TYPE_LABEL = {
  vocabulary: '单词记忆',
  grammar: '语法练习',
  speaking: '口语跟读',
  listening: '听力训练'
};

function progressMap(userId) {
  if (!userId) return new Map();
  const rows = all('SELECT lesson_id, status, score FROM progress WHERE user_id = ?', userId);
  return new Map(rows.map((r) => [r.lesson_id, r]));
}

router.get('/languages', optionalAuth, (req, res) => {
  const langs = all('SELECT * FROM languages ORDER BY order_index');
  const pm = progressMap(req.userId);
  const data = langs.map((lang) => {
    const courses = all('SELECT * FROM courses WHERE language_code = ? ORDER BY order_index', lang.code);
    const courseIds = courses.map((c) => c.id);
    const lessons = courseIds.length
      ? all(`SELECT id FROM lessons WHERE course_id IN (${courseIds.map(() => '?').join(',')})`, ...courseIds)
      : [];
    const lessonIds = lessons.map((l) => l.id);
    const learned = lessonIds.filter((id) => pm.get(id)?.status === 'completed').length;
    return {
      code: lang.code,
      name: lang.name,
      nativeName: lang.native_name,
      flag: lang.flag,
      accent: lang.accent,
      description: lang.description,
      courseCount: courses.length,
      lessonCount: lessonIds.length,
      learnedCount: learned,
      progress: lessonIds.length ? Math.round((learned / lessonIds.length) * 100) : 0
    };
  });
  res.json({ languages: data });
});

router.get('/languages/:code', optionalAuth, (req, res) => {
  const lang = get('SELECT * FROM languages WHERE code = ?', req.params.code);
  if (!lang) return res.status(404).json({ error: '语言不存在' });
  const pm = progressMap(req.userId);

  const courses = all('SELECT * FROM courses WHERE language_code = ? ORDER BY order_index', lang.code);
  const withLessons = courses.map((course) => {
    const lessons = all('SELECT * FROM lessons WHERE course_id = ? ORDER BY order_index', course.id);
    const items = lessons.map((l) => ({
      id: l.id,
      title: l.title,
      type: l.type,
      typeLabel: TYPE_LABEL[l.type] || l.type,
      summary: l.summary,
      durationMin: l.duration_min,
      xpReward: l.xp_reward,
      status: pm.get(l.id)?.status === 'completed' ? 'completed' : 'todo',
      score: pm.get(l.id)?.score ?? null
    }));
    const done = items.filter((i) => i.status === 'completed').length;
    return {
      id: course.id,
      level: course.level,
      levelName: course.level_name,
      title: course.title,
      description: course.description,
      lessonCount: items.length,
      completedCount: done,
      progress: items.length ? Math.round((done / items.length) * 100) : 0,
      lessons: items
    };
  });

  res.json({
    language: {
      code: lang.code, name: lang.name, nativeName: lang.native_name, flag: lang.flag,
      accent: lang.accent, description: lang.description, speechCode: lang.speech_code
    },
    courses: withLessons
  });
});

router.get('/courses/:id', optionalAuth, (req, res) => {
  const course = get('SELECT * FROM courses WHERE id = ?', Number(req.params.id));
  if (!course) return res.status(404).json({ error: '课程不存在' });
  const lang = get('SELECT * FROM languages WHERE code = ?', course.language_code);
  const pm = progressMap(req.userId);
  const lessons = all('SELECT * FROM lessons WHERE course_id = ? ORDER BY order_index', course.id).map((l) => ({
    id: l.id,
    title: l.title,
    type: l.type,
    typeLabel: TYPE_LABEL[l.type] || l.type,
    summary: l.summary,
    durationMin: l.duration_min,
    xpReward: l.xp_reward,
    status: pm.get(l.id)?.status === 'completed' ? 'completed' : 'todo',
    score: pm.get(l.id)?.score ?? null
  }));
  res.json({
    course: {
      id: course.id, level: course.level, levelName: course.level_name,
      title: course.title, description: course.description,
      language: { code: lang.code, name: lang.name, flag: lang.flag, accent: lang.accent, speechCode: lang.speech_code }
    },
    lessons
  });
});

router.get('/lessons/:id', optionalAuth, (req, res) => {
  const lesson = get('SELECT * FROM lessons WHERE id = ?', Number(req.params.id));
  if (!lesson) return res.status(404).json({ error: '课时不存在' });
  const course = get('SELECT * FROM courses WHERE id = ?', lesson.course_id);
  const lang = get('SELECT * FROM languages WHERE code = ?', course.language_code);
  const siblings = all('SELECT id, title, order_index FROM lessons WHERE course_id = ? ORDER BY order_index', course.id);
  const idx = siblings.findIndex((s) => s.id === lesson.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const record = req.userId ? get('SELECT * FROM progress WHERE user_id = ? AND lesson_id = ?', req.userId, lesson.id) : null;

  res.json({
    lesson: {
      id: lesson.id,
      title: lesson.title,
      type: lesson.type,
      typeLabel: TYPE_LABEL[lesson.type] || lesson.type,
      summary: lesson.summary,
      durationMin: lesson.duration_min,
      xpReward: lesson.xp_reward,
      content: JSON.parse(lesson.content)
    },
    course: { id: course.id, title: course.title, level: course.level },
    language: { code: lang.code, name: lang.name, flag: lang.flag, accent: lang.accent, speechCode: lang.speech_code },
    neighbors: {
      prev: prev ? { id: prev.id, title: prev.title } : null,
      next: next ? { id: next.id, title: next.title } : null
    },
    record: record ? { status: record.status, score: record.score, attempts: record.attempts } : null
  });
});

export default router;
