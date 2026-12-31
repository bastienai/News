import bcrypt from 'bcryptjs';
import { initSchema, db, get, run, all } from './db.js';
import { languages, achievements } from './data/index.js';

const force = process.argv.includes('--force');

function seedContent() {
  const langCount = get('SELECT COUNT(*) AS c FROM languages').c;
  if (langCount > 0 && !force) {
    console.log('[seed] 内容数据已存在，跳过。使用 `npm run seed` 强制重建。');
    return false;
  }
  if (force) {
    db.exec(`
      DELETE FROM user_achievements; DELETE FROM comments; DELETE FROM post_likes;
      DELETE FROM posts; DELETE FROM progress; DELETE FROM lessons; DELETE FROM courses;
      DELETE FROM achievements; DELETE FROM languages;
    `);
  }

  const insLang = db.prepare(
    `INSERT INTO languages (code,name,native_name,flag,accent,description,speech_code,order_index)
     VALUES (?,?,?,?,?,?,?,?)`
  );
  const insCourse = db.prepare(
    `INSERT INTO courses (language_code,level,level_name,title,description,order_index) VALUES (?,?,?,?,?,?)`
  );
  const insLesson = db.prepare(
    `INSERT INTO lessons (course_id,title,type,summary,duration_min,xp_reward,content,order_index) VALUES (?,?,?,?,?,?,?,?)`
  );

  let lessonTotal = 0;
  for (const lang of languages) {
    insLang.run(lang.code, lang.name, lang.native_name, lang.flag, lang.accent, lang.description, lang.speech_code, lang.order_index);
    for (const course of lang.courses) {
      const res = insCourse.run(lang.code, course.level, course.level_name, course.title, course.description, course.order_index);
      const courseId = Number(res.lastInsertRowid);
      course.lessons.forEach((lesson, idx) => {
        insLesson.run(
          courseId, lesson.title, lesson.type, lesson.summary,
          lesson.duration_min, lesson.xp_reward, JSON.stringify(lesson.content), idx + 1
        );
        lessonTotal++;
      });
    }
  }

  const insAch = db.prepare(
    `INSERT INTO achievements (code,title,description,icon,xp_reward,rule,order_index) VALUES (?,?,?,?,?,?,?)`
  );
  for (const a of achievements) {
    insAch.run(a.code, a.title, a.description, a.icon, a.xp_reward, JSON.stringify(a.rule), a.order_index);
  }

  console.log(`[seed] 已写入 ${languages.length} 种语言 / ${lessonTotal} 节课程 / ${achievements.length} 个成就。`);
  return true;
}

function seedDemoCommunity() {
  const userCount = get('SELECT COUNT(*) AS c FROM users').c;
  if (userCount > 0 && !force) return;
  if (force) db.exec('DELETE FROM users;');

  const insUser = db.prepare(
    `INSERT INTO users (username,email,password_hash,display_name,avatar,xp,streak,last_active,active_language,bio,created_at)
     VALUES (?,?,?,?,?,?,?,date('now'),?,?,?)`
  );
  const hash = (pwd) => bcrypt.hashSync(pwd, 10);

  const demoUsers = [
    { username: 'demo', email: 'demo@linguaflow.app', pwd: 'demo123', name: '学习者 Demo', avatar: '🦉', xp: 320, streak: 5, lang: 'en', bio: '正在冲刺英语中级，欢迎交流！' },
    { username: 'sakura', email: 'sakura@linguaflow.app', pwd: 'demo123', name: '樱井 花', avatar: '🌸', xp: 540, streak: 12, lang: 'ja', bio: '日语爱好者，和大家一起进步。' },
    { username: 'minjun', email: 'minjun@linguaflow.app', pwd: 'demo123', name: 'Kim Minjun', avatar: '🎧', xp: 410, streak: 8, lang: 'ko', bio: '韩语听力打卡中。' },
    { username: 'carlos', email: 'carlos@linguaflow.app', pwd: 'demo123', name: 'Carlos', avatar: '⚽', xp: 260, streak: 3, lang: 'es', bio: '¡Hola! 一起练西语吧。' },
    { username: 'amelie', email: 'amelie@linguaflow.app', pwd: 'demo123', name: 'Amélie', avatar: '🎨', xp: 180, streak: 2, lang: 'fr', bio: 'Bonjour！法语初学者。' }
  ];

  const ids = {};
  for (const u of demoUsers) {
    const res = insUser.run(u.username, u.email, hash(u.pwd), u.name, u.avatar, u.xp, u.streak, u.lang, u.bio, new Date().toISOString());
    ids[u.username] = Number(res.lastInsertRowid);
  }

  // 为 demo 用户生成一些学习进度，便于排行榜与统计有数据
  const allLessons = all('SELECT id, course_id, xp_reward FROM lessons ORDER BY id');
  const insProgress = db.prepare(
    `INSERT OR IGNORE INTO progress (user_id,lesson_id,status,score,attempts,updated_at) VALUES (?,?,'completed',?,?,?)`
  );
  const plan = {
    demo: 6, sakura: 10, minjun: 8, carlos: 4, amelie: 3
  };
  for (const [username, count] of Object.entries(plan)) {
    for (let i = 0; i < Math.min(count, allLessons.length); i++) {
      insProgress.run(ids[username], allLessons[i].id, 80 + ((i * 7) % 21), 1, new Date().toISOString());
    }
  }

  const insPost = db.prepare(
    `INSERT INTO posts (user_id,language_code,topic,title,content,created_at) VALUES (?,?,?,?,?,?)`
  );
  const posts = [
    { u: 'sakura', lang: 'ja', topic: '日语', title: '「は」和「が」到底怎么区分？', content: '最近在日语课文里总是分不清助词は和が，有没有同学有好的记忆方法？比如「私は学生です」和「私が学生です」的区别～' },
    { u: 'demo', lang: 'en', topic: '英语', title: '分享一个练口语的小技巧', content: '我把每天的通勤时间用来做跟读：先听原声两遍，再逐句模仿语音语调。坚持两周，语感提升很明显，推荐大家试试！' },
    { u: 'minjun', lang: 'ko', topic: '韩语', title: '韩语收音（받침）发音求助', content: 'ㄱ ㄷ ㅂ 这几个收音总是发不准，尤其是连读的时候。有推荐的口型练习或者视频吗？' },
    { u: 'carlos', lang: 'es', topic: '西语', title: 'ser 和 estar 竟然有这么多讲究', content: '今天学了 ser 与 estar 的区别，同样是「开心」，Soy feliz 和 Estoy feliz 意思差别还蛮大的，语言真有意思！' },
    { u: 'amelie', lang: 'fr', topic: '法语', title: '法语动词变位怎么背最高效？', content: '刚入门法语，动词变位真的好多。想请教大家有没有系统一点的记忆方法？' }
  ];
  const postIds = [];
  for (const p of posts) {
    const res = insPost.run(ids[p.u], p.lang, p.topic, p.title, p.content, new Date(Date.now() - Math.random() * 6e8).toISOString());
    postIds.push(Number(res.lastInsertRowid));
  }

  const insComment = db.prepare(`INSERT INTO comments (post_id,user_id,content,created_at) VALUES (?,?,?,?)`);
  insComment.run(postIds[0], ids['demo'], '我一般记：は提示主题，が强调新信息，慢慢就有语感啦。', new Date().toISOString());
  insComment.run(postIds[0], ids['minjun'], '推荐多读例文，语感比死记更有效。', new Date().toISOString());
  insComment.run(postIds[1], ids['sakura'], '这个方法我也在用，真的有用！', new Date().toISOString());
  insComment.run(postIds[3], ids['amelie'], 'Merci! 讲得很清楚～', new Date().toISOString());

  const insLike = db.prepare(`INSERT OR IGNORE INTO post_likes (user_id,post_id) VALUES (?,?)`);
  insLike.run(ids['demo'], postIds[0]);
  insLike.run(ids['minjun'], postIds[0]);
  insLike.run(ids['carlos'], postIds[0]);
  insLike.run(ids['sakura'], postIds[1]);
  insLike.run(ids['amelie'], postIds[1]);
  insLike.run(ids['demo'], postIds[3]);

  console.log('[seed] 已写入演示用户（demo/demo123）、社区帖子与评论。');
}

function main() {
  initSchema();
  const seeded = seedContent();
  if (seeded || force) seedDemoCommunity();
}

main();
