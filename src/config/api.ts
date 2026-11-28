const isLocal = typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

export const API_BASE = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '') ||
  (isLocal ? 'http://localhost:5000' : 'https://bentra-ventures.onrender.com');
