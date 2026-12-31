const TOKEN_KEY = 'linguaflow_token';
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

// 以当前页面所在目录为基准解析 /api，兼容根路径与子路径托管的预览环境
const API_ROOT = (() => {
  try {
    return new URL('api/', document.baseURI).href.replace(/\/$/, '');
  } catch {
    return '/api';
  }
})();

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_ROOT}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch { data = null; }
  if (!res.ok) {
    const err = new Error((data && data.error) || `请求失败 (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  get: (p) => request(p),
  post: (p, body) => request(p, { method: 'POST', body }),
  patch: (p, body) => request(p, { method: 'PATCH', body })
};

// 认证
export const authApi = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload, auth: false }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload, auth: false }),
  me: () => request('/auth/me'),
  updateProfile: (payload) => request('/auth/me', { method: 'PATCH', body: payload })
};

// 课程体系
export const catalogApi = {
  languages: () => request('/languages'),
  language: (code) => request(`/languages/${code}`),
  course: (id) => request(`/courses/${id}`),
  lesson: (id) => request(`/lessons/${id}`),
  completeLesson: (id, score) => request(`/lessons/${id}/complete`, { method: 'POST', body: { score } })
};

// 学习进度与推荐
export const learningApi = {
  progress: () => request('/progress'),
  recommendations: () => request('/recommendations')
};

// 成就与排行榜
export const gameApi = {
  achievements: () => request('/achievements'),
  leaderboard: () => request('/leaderboard'),
  overview: () => request('/stats/overview')
};

// 社区
export const communityApi = {
  posts: ({ language, topic, sort } = {}) => {
    const q = new URLSearchParams();
    if (language) q.set('language', language);
    if (topic) q.set('topic', topic);
    if (sort) q.set('sort', sort);
    const s = q.toString();
    return request(`/community/posts${s ? `?${s}` : ''}`);
  },
  post: (id) => request(`/community/posts/${id}`),
  createPost: (payload) => request('/community/posts', { method: 'POST', body: payload }),
  like: (id) => request(`/community/posts/${id}/like`, { method: 'POST' }),
  comment: (id, content) => request(`/community/posts/${id}/comments`, { method: 'POST', body: { content } })
};
