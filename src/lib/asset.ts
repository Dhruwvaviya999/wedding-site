/** Resolves a path inside /public against the deployed base URL. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

/** The site's public root, for building shareable links (falls back to the configured URL). */
export function siteRoot(configured: string): string {
  if (typeof window === 'undefined') return configured;
  const { origin, hostname } = window.location;
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.local');
  // On the live site use the real address; while developing, still show the configured public URL.
  if (isLocal) return configured.replace(/\/$/, '');
  return `${origin}${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}`;
}

/**
 * Checks that a static file really exists. Single-page hosts often answer
 * missing files with index.html (status 200), so the content type is checked too.
 */
export async function fileExists(url: string, typePrefix: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    if (!res.ok) return false;
    const type = res.headers.get('content-type') ?? '';
    return type.startsWith(typePrefix) || (typePrefix === 'audio' && type.includes('mpeg'));
  } catch {
    return false;
  }
}
