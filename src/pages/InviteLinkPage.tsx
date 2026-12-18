import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Link2, MessageCircle, Trash2 } from 'lucide-react';
import { GoldRule } from '../assets/svg/botanicals';
import { AbhlaDivider, Ganesh } from '../assets/svg/ornaments';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { wedding, type Lang } from '../data/wedding';
import { LANGS, dicts, makeFormat, useI18n } from '../i18n';
import { siteRoot } from '../lib/asset';
import { cleanGuestName } from '../lib/guest';
import { copyText, openExternal, toWhatsappNumber, whatsappUrl } from '../lib/share';
import { KEYS, local } from '../lib/storage';

/**
 * Hidden page "/invite-link" for the hosts: type a guest's name, get a personal link
 * (`/?guest=Name&lang=gu`), then copy it or send it straight to WhatsApp.
 * Nothing on the site links here, and nothing is sent anywhere: the short "recent" list
 * lives only in this browser's localStorage.
 */

interface Recent {
  name: string;
  lang: Lang;
  link: string;
}

const MAX_RECENT = 60;

/** Shows the link with the guest's name readable (spaces stay "+"). The copied/sent link stays percent-encoded, which every app opens reliably. */
function readable(url: string): string {
  try {
    return decodeURIComponent(url);
  } catch {
    return url;
  }
}

function readRecent(): Recent[] {
  try {
    const raw = local.get(KEYS.inviteHistory);
    const list: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    return list.filter(
      (r): r is Recent =>
        typeof r === 'object' && r !== null && typeof r.name === 'string' && typeof r.link === 'string' && LANGS.includes(r.lang),
    );
  } catch {
    return [];
  }
}

function buildGuestLink(root: string, name: string, lang: Lang): string {
  const params = new URLSearchParams();
  if (name) params.set('guest', name);
  if (lang !== 'gu') params.set('lang', lang);
  const q = params.toString();
  return `${root}/${q ? `?${q}` : ''}`;
}

export default function InviteLinkPage() {
  const { t } = useI18n();
  const ids = useId();
  const [name, setName] = useState('');
  const [guestLang, setGuestLang] = useState<Lang>('gu');
  const [phone, setPhone] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const [recent, setRecent] = useState<Recent[]>(readRecent);

  useEffect(() => {
    const prev = document.title;
    document.title = `${t.inviteLink.title} · ${wedding.couple.bride.name.en} & ${wedding.couple.groom.name.en}`;
    return () => {
      document.title = prev;
    };
  }, [t]);

  const guest = cleanGuestName(name);
  const root = siteRoot(wedding.siteUrl);
  const link = buildGuestLink(root, guest, guestLang);
  const previewHref = buildGuestLink(`${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}`, guest, guestLang);

  /** The WhatsApp message is written in the guest's language, not the host's. */
  const message = useMemo(() => {
    const f = makeFormat(guestLang);
    return dicts[guestLang].inviteLink.message({
      guest: guest || f.t.card.guestGeneric,
      couple: f.coupleText(),
      date: f.date(wedding.weddingDate, 'long'),
      link,
    });
  }, [guest, guestLang, link]);

  useEffect(() => {
    setCopied(false);
  }, [link]);

  function remember() {
    if (!guest) return;
    setRecent((list) => {
      const next = [{ name: guest, lang: guestLang, link }, ...list.filter((r) => r.link !== link)].slice(0, MAX_RECENT);
      local.set(KEYS.inviteHistory, JSON.stringify(next));
      return next;
    });
  }

  function requireName(): boolean {
    if (guest) return true;
    setError(true);
    document.getElementById(`${ids}-name`)?.focus();
    return false;
  }

  async function onCopy() {
    if (!requireName()) return;
    const ok = await copyText(link);
    setCopied(ok);
    if (ok) remember();
  }

  function onSend(e: FormEvent) {
    e.preventDefault();
    if (!requireName()) return;
    remember();
    openExternal(whatsappUrl(message, phone ? toWhatsappNumber(phone) : undefined));
  }

  function clearRecent() {
    local.remove(KEYS.inviteHistory);
    setRecent([]);
  }

  const field =
    'w-full rounded-xl border border-gold/60 bg-white/80 px-4 py-3 text-base text-ink shadow-inner outline-none transition focus:border-rosewine focus:ring-2 focus:ring-rosewine/25';
  const label = 'mb-1.5 block font-ui text-sm font-semibold text-rosewine';

  return (
    <div className="wash-a min-h-dvh bg-ivory text-ink">
      <header className="relative pb-12 pt-14 text-center">
        <div className="absolute right-3 top-3 z-20 sm:right-5 sm:top-4">
          <LanguageSwitch />
        </div>
        <Ganesh className="mx-auto mt-4 size-14 text-gold-deep" accent="#C79A3B" />
        <h1 className="mt-3 px-4 font-display text-3xl leading-[1.5] text-forest sm:text-4xl">{t.inviteLink.title}</h1>
        <GoldRule className="my-3" />
        <p className="mx-auto max-w-md px-6 text-ink/75">{t.inviteLink.intro}</p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16">
        <form onSubmit={onSend} className="relative rounded-3xl border border-gold/50 bg-ivory/90 p-5 shadow-[0_24px_48px_-30px_rgba(31,74,61,.35)] sm:p-7" noValidate>
          <div>
            <label htmlFor={`${ids}-name`} className={label}>
              {t.inviteLink.guestName}
            </label>
            <input
              id={`${ids}-name`}
              className={field}
              value={name}
              maxLength={60}
              autoComplete="off"
              placeholder={t.inviteLink.guestPlaceholder}
              aria-invalid={error && !guest}
              aria-describedby={error && !guest ? `${ids}-err` : undefined}
              onChange={(e) => {
                setName(e.target.value);
                setError(false);
              }}
            />
            {error && !guest && (
              <p id={`${ids}-err`} role="alert" className="mt-1.5 text-sm text-rosewine">
                {t.inviteLink.needName}
              </p>
            )}
          </div>

          <fieldset className="mt-5">
            <legend className={label}>{t.inviteLink.language}</legend>
            <div className="grid grid-cols-3 gap-2">
              {LANGS.map((l) => (
                <label
                  key={l}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-rosewine/40 ${
                    guestLang === l ? 'border-rosewine bg-rosewine text-ivory' : 'border-gold/60 bg-white/70 text-rosewine hover:border-rosewine/60'
                  }`}
                >
                  <input type="radio" name="guest-lang" value={l} checked={guestLang === l} onChange={() => setGuestLang(l)} className="sr-only" />
                  <span lang={l}>{dicts[l].inviteLink.langNames[l]}</span>
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-sm text-ink/70">{t.inviteLink.linkLanguage(t.inviteLink.langNames[guestLang])}</p>
          </fieldset>

          <div className="mt-5">
            <label htmlFor={`${ids}-phone`} className={label}>
              {t.inviteLink.phone}
            </label>
            <input
              id={`${ids}-phone`}
              className={field}
              value={phone}
              inputMode="tel"
              autoComplete="off"
              placeholder={t.inviteLink.phonePlaceholder}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s-]/g, '').slice(0, 16))}
            />
          </div>

          <AbhlaDivider className="mx-auto my-6 w-48" />

          <div>
            <p className={label}>
              <Link2 aria-hidden="true" className="mr-1 inline size-4 align-[-2px]" />
              {t.inviteLink.link}
            </p>
            <output
              htmlFor={`${ids}-name`}
              lang="en"
              className="block break-all rounded-xl border border-dashed border-gold bg-blush/40 px-4 py-3 font-[Hind] text-sm text-rosewine"
            >
              {readable(link)}
            </output>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="submit" className="btn-maroon w-full justify-center">
              <MessageCircle aria-hidden="true" className="size-5" />
              {t.inviteLink.sendWhatsApp}
            </button>
            <button type="button" onClick={() => void onCopy()} className="btn-ghost w-full justify-center" aria-live="polite">
              {copied ? <Check aria-hidden="true" className="size-5" /> : <Copy aria-hidden="true" className="size-5" />}
              {copied ? t.inviteLink.copied : t.inviteLink.copy}
            </button>
          </div>
          <a
            href={previewHref}
            target="_blank"
            rel="noopener"
            className="mt-3 flex min-h-11 items-center justify-center gap-2 font-ui text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            {t.inviteLink.preview}
          </a>

          <details className="mt-4 rounded-xl bg-white/50 px-4 py-2 text-sm">
            <summary className="min-h-11 cursor-pointer py-2.5 font-ui font-semibold text-rosewine">{t.inviteLink.messagePreview}</summary>
            <pre lang={guestLang} className="whitespace-pre-wrap pb-2 font-[inherit] text-ink/85 [overflow-wrap:anywhere]">
              {message}
            </pre>
          </details>
        </form>

        {recent.length > 0 && (
          <section className="mt-8" aria-labelledby={`${ids}-recent`}>
            <div className="flex items-center justify-between gap-3">
              <h2 id={`${ids}-recent`} className="font-display text-xl leading-[1.6] text-rosewine">
                {t.inviteLink.recent} <span className="font-ui text-base text-ink/60">({recent.length})</span>
              </h2>
              <button type="button" onClick={clearRecent} className="inline-flex min-h-11 items-center gap-1.5 px-2 font-ui text-sm text-ink/70 hover:text-rosewine">
                <Trash2 aria-hidden="true" className="size-4" />
                {t.inviteLink.clearRecent}
              </button>
            </div>
            <ul className="mt-2 divide-y divide-gold/30 rounded-2xl border border-gold/40 bg-cream/80">
              {recent.map((r) => (
                <li key={r.link} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-ink">{r.name}</span>
                    <span className="text-xs text-ink/60">{t.inviteLink.langNames[r.lang]}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setName(r.name);
                      setGuestLang(r.lang);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-11 shrink-0 rounded-full px-3 font-ui text-sm font-semibold text-forest hover:bg-sage-soft/70"
                  >
                    {t.inviteLink.reuse}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-center text-sm text-ink/60">{t.inviteLink.hint}</p>
      </main>
    </div>
  );
}
