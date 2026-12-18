/** wa.me link. `phone` is digits with country code (e.g. 919870594966); omit it to let the sender pick a chat. */
export function whatsappUrl(text: string, phone?: string): string {
  const digits = (phone ?? '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Turns a 10-digit Indian mobile number into wa.me form. Leaves numbers that already carry a country code alone. */
export function toWhatsappNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

/** "9870594966" → "98705 94966" */
export function prettyPhone(n: string): string {
  const d = n.replace(/\D/g, '');
  return d.length === 10 ? `${d.slice(0, 5)} ${d.slice(5)}` : n;
}

/** Opens an external app link (WhatsApp, tel:) in a way that also works inside in-app browsers. */
export function openExternal(url: string): void {
  window.location.href = url;
}

/**
 * Shares via the Web Share API when available, else falls back to a WhatsApp share.
 * Returns 'shared' | 'whatsapp' | 'cancelled'.
 */
export async function shareInvite(opts: { title: string; text: string; url: string }): Promise<'shared' | 'whatsapp' | 'cancelled'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(opts);
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled';
      // Some webviews expose share() but reject it: fall through to WhatsApp.
    }
  }
  openExternal(whatsappUrl(`${opts.text} ${opts.url}`));
  return 'whatsapp';
}

/** Copies text, with a fallback for browsers without the async clipboard API. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}
