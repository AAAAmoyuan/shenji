/**
 * 站点内绝对路径统一加 base 前缀。
 *
 * 本地开发与根路径部署时 `import.meta.env.BASE_URL` 为 `/`，函数原样返回；
 * 部署在 GitHub Pages 子路径（如 `/shenji/`）时，所有站内链接与静态资源
 * 都会自动带上前缀，组件里仍然只写 `/products/` 这样的站内路径。
 */

const BASE = import.meta.env.BASE_URL || '/';

/** 给站内绝对路径加 base；外部链接、锚点、mailto/tel 原样返回。 */
export function withBase(path: string | null | undefined): string {
  if (!path) return path ?? '';
  if (!path.startsWith('/')) return path; // 外链、mailto:、tel:、#hash
  if (path.startsWith('//')) return path; // 协议相对 URL
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE; // '' 或 '/shenji'
  if (!base) return path;
  if (path === '/') return `${base}/`;
  return `${base}${path}`;
}

/** 去掉 base 前缀，得到用于「站内相对」判断或文件查找的路径。 */
export function stripBase(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  if (!base) return path;
  if (path === base) return '/';
  if (path.startsWith(`${base}/`)) return path.slice(base.length);
  return path;
}
