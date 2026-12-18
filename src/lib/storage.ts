/**
 * localStorage / sessionStorage wrappers that never throw.
 * In-app browsers (WhatsApp, Instagram) and private modes can block storage.
 */
function wrap(getStore: () => Storage) {
  return {
    get(key: string): string | null {
      try {
        return getStore().getItem(key);
      } catch {
        return null;
      }
    },
    set(key: string, value: string): void {
      try {
        getStore().setItem(key, value);
      } catch {
        /* storage unavailable: ignore */
      }
    },
    remove(key: string): void {
      try {
        getStore().removeItem(key);
      } catch {
        /* storage unavailable: ignore */
      }
    },
  };
}

export const local = wrap(() => window.localStorage);
export const session = wrap(() => window.sessionStorage);

export const KEYS = {
  lang: 'pm.lang',
  muted: 'pm.muted',
  opened: 'pm.opened',
  guest: 'pm.guest',
  inviteHistory: 'pm.invites',
} as const;
