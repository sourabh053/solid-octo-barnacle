// Prefix an internal path with the configured base (e.g. /repo-name/ on GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const url = (path = '') => base + path.replace(/^\//, '');
