import { useId, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Alert, ArrowLeft, ArrowRight, Eye, EyeOff, Lock } from '../../components/Icons.jsx';
import { Wordmark } from '../../components/Wordmark.jsx';
import { sessionState, useLogin, useMe } from '../auth.js';

/**
 * Supreme Court of India, New Delhi. Photograph by Subhashish Panigrahi, CC BY-SA 4.0 (adapted).
 * A photograph of the building only; no court emblem or logo is used. See client/art-src/README.md.
 */
function CourtPhoto({ className }) {
  return (
    <picture>
      <source type="image/webp" srcSet="/images/supreme-court.webp" />
      <img
        src="/images/supreme-court.jpg"
        alt="The domed central wing of the Supreme Court of India building in New Delhi"
        width="1600"
        height="1067"
        decoding="async"
        className={className}
      />
    </picture>
  );
}

function PhotoCredit({ className = '' }) {
  return (
    <p className={`text-[0.6875rem] leading-relaxed ${className}`}>
      Photo: Supreme Court of India by{' '}
      <a href="https://commons.wikimedia.org/wiki/File:Supreme_Court_of_India.jpg" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-100">
        Subhashish Panigrahi
      </a>
      ,{' '}
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        CC BY-SA 4.0
      </a>
      , adapted (cropped, toned).
    </p>
  );
}

export default function LoginPage() {
  const { data: me } = useMe();
  const login = useLogin();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [errors, setErrors] = useState(/** @type {{ email?: string, password?: string }} */ ({}));
  const emailRef = useRef(/** @type {HTMLInputElement|null} */ (null));
  const passwordRef = useRef(/** @type {HTMLInputElement|null} */ (null));
  const id = useId();
  const from = location.state?.from?.pathname?.startsWith('/admin') ? location.state.from.pathname : '/admin';

  if (me) return <Navigate to={from} replace />;

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = 'Enter your email address.';
    if (!password) next.password = 'Enter your password.';
    setErrors(next);
    if (next.email) return emailRef.current?.focus();
    if (next.password) return passwordRef.current?.focus();
    login.mutate({ email: email.trim(), password }, { onSuccess: () => navigate(from, { replace: true }) });
  };

  const trackCapsLock = (e) => setCapsLock(Boolean(e.getModifierState?.('CapsLock')));

  return (
    <div className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-navy text-ivory">
      {/* Full-bleed photograph with a navy wash; decorative here, credited in the footer. */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <CourtPhoto className="h-full w-full scale-105 object-cover object-[28%_center] lg:object-[20%_center]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-navy/95 via-navy/70 to-navy/40 lg:bg-gradient-to-r lg:from-navy/92 lg:via-navy/60 lg:to-navy/25" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-navy-950/90 to-transparent" />

      <header className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12">
        <Wordmark tone="light" />
        <Link to="/" className="glass-dark inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm text-ivory/85 transition-colors hover:text-ivory">
          <ArrowLeft size={14} /> <span className="hidden xs:inline">Back to website</span><span className="xs:hidden">Website</span>
        </Link>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="rise-in hidden lg:col-span-6 lg:block">
          <p className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold-light">
            <Lock className="text-gold" /> Staff area
          </p>
          <p className="mt-8 font-display text-[clamp(3rem,2rem+3vw,4.75rem)] leading-[1] tracking-[-0.02em] text-ivory">
            Welcome back.
            <span className="block italic text-gold-light">Every enquiry, in one place.</span>
          </p>
          <p className="mt-7 max-w-md text-lead text-ivory/75">
            Review new enquiries as they arrive, update their status and keep internal notes. Access is restricted and every action is recorded.
          </p>
        </div>

        <div className="rise-in w-full max-w-md justify-self-center [--rise-delay:120ms] lg:col-span-6 lg:justify-self-end">
          <div className="glass-strong rounded-[2rem] p-7 text-charcoal sm:p-9">
            <p className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-gold-ink lg:hidden">
              <Lock className="text-gold-ink" /> Staff area
            </p>
            <h1 className="mt-4 font-display text-[2.25rem] leading-tight text-navy lg:mt-0">Sign in</h1>
            <p className="mt-2 text-[0.9375rem] text-slate">Use the account provided by your administrator.</p>

            {sessionState.expired && !login.isError && (
              <p role="status" className="mt-6 rounded-2xl bg-info-50 px-4 py-3 text-sm text-info">
                Your session has ended. Please sign in again.
              </p>
            )}
            {login.isError && (
              <div role="alert" className="mt-6 flex gap-3 rounded-2xl bg-error-50 px-4 py-3 text-sm text-error">
                <Alert className="mt-0.5 shrink-0" />
                <p>{login.error.message}</p>
              </div>
            )}

            <form onSubmit={submit} className="mt-7 space-y-5" noValidate>
              <div>
                <label htmlFor={`${id}-email`} className="field-label">
                  Email
                </label>
                <input
                  ref={emailRef}
                  id={`${id}-email`}
                  type="email"
                  autoComplete="username"
                  inputMode="email"
                  required
                  className="field-control rounded-2xl"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((x) => ({ ...x, email: undefined }));
                  }}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? `${id}-email-error` : undefined}
                />
                {errors.email && (
                  <p id={`${id}-email-error`} className="field-error">
                    <Alert size={14} className="mt-px shrink-0" /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${id}-password`} className="field-label">
                  Password
                </label>
                <div className="relative">
                  <input
                    ref={passwordRef}
                    id={`${id}-password`}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    className="field-control rounded-2xl pr-12"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((x) => ({ ...x, password: undefined }));
                    }}
                    onKeyDown={trackCapsLock}
                    onKeyUp={trackCapsLock}
                    onBlur={() => setCapsLock(false)}
                    aria-invalid={!!errors.password}
                    aria-describedby={[errors.password && `${id}-password-error`, capsLock && `${id}-caps`].filter(Boolean).join(' ') || undefined}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute top-1/2 right-1.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-slate transition-colors hover:bg-navy/5 hover:text-navy"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    aria-controls={`${id}-password`}
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                {capsLock && (
                  <p id={`${id}-caps`} role="status" className="mt-2 text-[0.8125rem] text-warning">
                    Caps Lock is on.
                  </p>
                )}
                {errors.password && (
                  <p id={`${id}-password-error`} className="field-error">
                    <Alert size={14} className="mt-px shrink-0" /> {errors.password}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary w-full" disabled={login.isPending}>
                {login.isPending ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden="true" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in <ArrowRight className="btn-icon" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-7 border-t border-stone/70 pt-5 text-xs leading-relaxed text-slate">
              Accounts are created by an administrator. If you cannot sign in, contact the person who manages access for the firm.
            </p>
          </div>
        </div>
      </main>

      <footer className="px-5 pb-5 sm:px-8 lg:px-12">
        <PhotoCredit className="max-w-xl text-ivory/55" />
      </footer>
    </div>
  );
}
