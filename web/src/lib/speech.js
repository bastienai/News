// 浏览器语音能力封装：朗读（TTS）与语音识别（跟读评分）

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

let voices = [];
function loadVoices() {
  if (!canSpeak) return;
  voices = window.speechSynthesis.getVoices();
}
if (canSpeak) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function pickVoice(lang) {
  if (!voices.length) loadVoices();
  const base = (lang || 'en-US').split('-')[0];
  return (
    voices.find((v) => v.lang === lang) ||
    voices.find((v) => v.lang && v.lang.replace('_', '-').startsWith(base)) ||
    null
  );
}

/** 朗读文本 */
export function speak(text, lang = 'en-US', { rate = 0.95 } = {}) {
  if (!canSpeak || !text) return Promise.resolve();
  return new Promise((resolve) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

export function stopSpeak() {
  if (canSpeak) window.speechSynthesis.cancel();
}

const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
export const canRecognize = !!SR;

/** 启动一次语音识别，返回 { transcript, confidence } */
export function recognizeOnce(lang = 'en-US') {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('当前浏览器不支持语音识别'));
    const rec = new SR();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let done = false;
    rec.onresult = (e) => {
      done = true;
      const r = e.results[0][0];
      resolve({ transcript: r.transcript, confidence: r.confidence });
    };
    rec.onerror = (e) => { if (!done) reject(new Error(e.error || '识别失败')); };
    rec.onend = () => { if (!done) resolve({ transcript: '', confidence: 0 }); };
    try { rec.start(); } catch (e) { reject(e); }
  });
}

/** 简易发音相似度：基于字符匹配的比例（忽略大小写与标点） */
export function similarity(expected, actual) {
  const norm = (s) => (s || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
  const a = norm(expected);
  const b = norm(actual);
  if (!a) return 0;
  if (!b) return 0;
  if (a === b) return 100;
  const aWords = a.split(' ');
  const bWords = b.split(' ');
  let hit = 0;
  for (const w of aWords) if (bWords.includes(w)) hit++;
  const wordScore = hit / aWords.length;
  // 字符级相似度（最长公共子序列比例）
  const lcs = (s, t) => {
    const dp = Array.from({ length: t.length + 1 }, () => new Array(s.length + 1).fill(0));
    for (let i = 1; i <= t.length; i++)
      for (let j = 1; j <= s.length; j++)
        dp[i][j] = t[i - 1] === s[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[t.length][s.length];
  };
  const charScore = lcs(a.replace(/\s/g, ''), b.replace(/\s/g, '')) / a.replace(/\s/g, '').length;
  return Math.round(Math.max(wordScore, charScore) * 100);
}
