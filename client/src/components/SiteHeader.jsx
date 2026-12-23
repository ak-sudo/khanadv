import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight, Close, Menu } from './Icons.jsx';
import { enquireLink, primaryNav } from './navigation.js';
import { LanguageSwitcher } from './LanguageSwitcher.jsx';
import { Wordmark } from './Wordmark.jsx';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuButton = useRef(null);
  const panel = useRef(null);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
      // Keep focus inside the open menu.
      if (e.key === 'Tab' && panel.current) {
        const focusables = [menuButton.current, ...panel.current.querySelectorAll('a')];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    // The header itself has no backdrop-filter: a filter would become the containing block for the
    // fixed mobile menu and collapse it. The blur lives on the inner bar only.
    <header className="sticky top-0 z-40 -mb-[5.25rem] px-3 pt-3 sm:px-5 md:-mb-[6rem] md:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-4 rounded-full pr-2 pl-5 transition-[background-color,box-shadow,border-color] duration-300 sm:pl-6 md:h-[4.5rem] glass-strong`}
      >
        <Link to="/" className="relative z-10 -m-2 shrink-0 p-2" aria-label="Home">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="inline-flex h-10 items-center rounded-full px-4 text-[0.9375rem] text-charcoal/85 transition-colors hover:bg-white/70 hover:text-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 xs:gap-2">
          <LanguageSwitcher />
          <Link to={enquireLink} className="btn btn-primary hidden min-h-11 px-5 text-sm sm:inline-flex">
            Request a consultation
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="relative z-10 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-white/70 px-3 text-sm xs:px-4 font-medium text-navy ring-1 ring-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only xs:not-sr-only">{open ? 'Close' : 'Menu'}</span>
            {open ? <Close size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Dimmed backdrop: closes the menu when tapped, and stops page text showing through. */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-navy/35 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <div
        id="mobile-menu"
        ref={panel}
        inert={!open}
        className={`absolute inset-x-3 top-[5.25rem] max-h-[calc(100svh-6.5rem)] overflow-y-auto rounded-[1.75rem] border border-white bg-ivory-50 p-3 shadow-float transition-[opacity,transform,visibility] duration-300 sm:inset-x-5 md:top-[6rem] lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {primaryNav.map((item, i) => (
              <li key={item.label}>
                <Link to={item.to} className="flex items-center justify-between rounded-2xl px-4 py-4 font-display text-[1.75rem] leading-none text-navy transition-colors hover:bg-white active:bg-white">
                  {item.label}
                  <span className="font-sans text-xs tracking-[0.2em] text-gold-ink">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to={enquireLink} className="btn btn-primary mt-3 w-full">
            Request a consultation <ArrowRight className="btn-icon" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
