import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Globe } from './Icons.jsx';
import { LANGUAGES, chooseLanguage, currentLanguage, proxyTranslateUrl, startTranslation } from '../lib/translate.js';

/**
 * Language menu in the site header. Translation is machine translation by Google, loaded only after a
 * visitor picks a language; the English text is authoritative.
 */
export function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const [failed, setFailed] = useState(false);
  const button = useRef(null);
  const list = useRef(null);
  const id = useId();

  // Read the stored choice after hydration (the prerendered HTML is always English).
  useEffect(() => {
    const code = currentLanguage();
    setLang(code);
    if (code !== 'en') startTranslation().catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const items = () => [...(list.current?.querySelectorAll('button') ?? [])];
    (items().find((b) => b.getAttribute('aria-current') === 'true') ?? items()[0])?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const all = items();
        const i = all.indexOf(document.activeElement);
        all[(i + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length]?.focus();
      }
    };
    const onClick = (e) => {
      if (!list.current?.contains(e.target) && !button.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, [open]);

  const active = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <>
    <div className="relative notranslate" translate="no">
      <button
        ref={button}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-white/70 px-3 text-sm font-medium text-navy ring-1 ring-white transition-colors hover:bg-white"
      >
        <Globe />
        <span className="sr-only">Language: {active.english}. Change language</span>
        <span aria-hidden="true" className="hidden text-[0.8125rem] uppercase tracking-wide md:inline">
          {active.code === 'zh-CN' ? 'ZH' : active.code}
        </span>
      </button>

      <div
        id={`${id}-list`}
        ref={list}
        hidden={!open}
        className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-[min(17rem,calc(100vw-1.5rem))] rounded-[1.5rem] border border-white bg-ivory-50 p-2 shadow-float"
      >
        <p className="px-3 pt-2 pb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold-ink">Choose language</p>
        <ul className="max-h-[min(60vh,26rem)] overflow-y-auto">
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                lang={l.code}
                aria-current={l.code === lang ? 'true' : undefined}
                onClick={() => (l.code === lang ? setOpen(false) : chooseLanguage(l.code))}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[0.9375rem] transition-colors hover:bg-white focus-visible:bg-white ${
                  l.code === lang ? 'font-semibold text-navy' : 'text-charcoal'
                }`}
              >
                <span>{l.name}</span>
                <span lang="en" className="text-[0.75rem] text-slate">
                  {l.code === lang ? '✓ ' : ''}
                  {l.english}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p lang="en" className="border-t border-stone/60 px-3 pt-2.5 pb-2 text-[0.75rem] leading-relaxed text-slate">
          Machine translation by Google, for convenience only. The English text is the authoritative version.
        </p>
      </div>

      {/* Target element required by the Google translator; it is hidden by CSS. */}
      <div id="google_translate_element" hidden />
    </div>

      {/* Rendered into <body> (the header's blur would otherwise trap position:fixed) and outside the
          no-translate wrapper, so this notice appears in the chosen language. */}
      {lang !== 'en' && createPortal(
        <div role="status" className="fixed bottom-3 left-3 z-40 flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-navy px-4 py-2.5 text-[0.8125rem] text-ivory shadow-float">
          {failed ? (
            <>
              <span>The translator could not load.</span>
              <a href={proxyTranslateUrl(lang)} rel="noopener" className="underline underline-offset-2">
                Open a translated copy
              </a>
            </>
          ) : (
            <span>Translated by Google ({active.english}). The English text prevails.</span>
          )}
          <button type="button" onClick={() => chooseLanguage('en')} className="font-semibold text-gold-light underline underline-offset-2">
            Show in English
          </button>
        </div>,
        document.body,
      )}
    </>
  );
}
