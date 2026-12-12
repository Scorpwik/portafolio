export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\/+/, '');
  if (!clean) return base;
  return `${base}${clean}`;
}
