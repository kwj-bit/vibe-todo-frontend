const DEFAULT_BASE_URL = 'http://localhost:5000';
const DEFAULT_RESOURCE_PATH = '/todos';

// 환경변수에서 URL 가져오기 (VITE_ 접두사 필요)
// import.meta.env가 없는 경우를 대비한 폴백
const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

// Heroku 백엔드 URL로 직접 설정 (환경변수가 로드되지 않을 경우)
const PRODUCTION_API_BASE_URL = 'https://vibe-todo-backend2-7075e5c3d4fd.herokuapp.com';

// 환경변수 우선, 없으면 프로덕션 URL 사용
const useProxy = !!env.DEV && String((env.VITE_USE_PROXY ?? 'true')).toLowerCase() === 'true';
const baseOrigin = useProxy 
  ? '' 
  : (env.VITE_API_BASE_URL || PRODUCTION_API_BASE_URL || DEFAULT_BASE_URL);
const basePath = env.VITE_API_TODOS_PATH || DEFAULT_RESOURCE_PATH;
const baseUrl = baseOrigin + basePath;

async function request(path, options = {}) {
  const res = await fetch(baseUrl + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    let errorBody = null;
    try { errorBody = await res.json(); } catch (_) {}
    const message = errorBody?.message || `Request failed with ${res.status}`;
    const error = new Error(message);
    error.status = res.status;
    error.body = errorBody;
    throw error;
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function listTodos({ page = 1, limit = 20 } = {}) {
  const qs = new URLSearchParams({ page: String(page), limit: String(limit) }).toString();
  return request('?' + qs);
}

export async function createTodo({ title, description, completed }) {
  return request('', {
    method: 'POST',
    body: JSON.stringify({ title, description, completed }),
  });
}

export async function updateTodo(id, updates) {
  return request('/' + id, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

export async function deleteTodo(id) {
  return request('/' + id, { method: 'DELETE' });
}


