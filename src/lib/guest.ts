import { KEYS, session } from './storage';

const MAX_LEN = 60;

/** Cleans a guest name from the URL: trims, collapses spaces, strips control characters, caps the length. */
export function cleanGuestName(raw: string | null | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_LEN);
}

/**
 * The guest's name from `?guest=Name`. It is kept for the session, so it
 * survives moving between the card and the details page.
 */
export function readGuest(): string {
  const fromUrl = cleanGuestName(new URLSearchParams(window.location.search).get('guest'));
  if (fromUrl) {
    session.set(KEYS.guest, fromUrl);
    return fromUrl;
  }
  return cleanGuestName(session.get(KEYS.guest));
}
