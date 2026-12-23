import { CONTACT_METHODS, ENQUIRY_CATEGORIES, ENQUIRY_LIMITS, validateEnquiryInput } from '@lawfirm/shared';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Alert, ArrowRight, Check } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { firm } from '../content/firm.js';
import { API_BASE } from '../lib/siteEnv.js';

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  category: '',
  location: '',
  message: '',
  preferredContact: 'phone',
  consent: false,
  website: '',
};
const FIELD_ORDER = ['name', 'phone', 'email', 'category', 'location', 'message', 'preferredContact', 'consent'];
const newSubmissionId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;

export function EnquirySection() {
  return (
    <section id="enquire" aria-labelledby="enquire-title" tabIndex={-1} className="on-dark ambient-dark scroll-mt-16 text-ivory outline-none">
      <div className="page-container grid gap-14 py-section lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5 lg:pr-8">
          <p className="eyebrow">
            <span className="font-display text-[0.9375rem] normal-case tracking-normal">§ 06</span>
            <span className="eyebrow-rule">Enquiries</span>
          </p>
          <h2 id="enquire-title" className="mt-5 text-h2 text-ivory">
            Tell us briefly what has happened.
          </h2>
          <p className="mt-6 text-lead text-mist">
            Share an outline of your matter and how to reach you. An advocate or a member of the team will be in touch to arrange an initial conversation.
          </p>

          <div className="glass-dark mt-12 space-y-8 rounded-[1.75rem] p-7">
            <div>
              <h3 className="font-sans text-sm font-semibold text-ivory">Please keep it short</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist">
                Do not include confidential details, identity documents or case papers at this stage. We will ask for what we need once we know we can help.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold text-ivory">Prefer to speak to us?</h3>
              <p className="mt-2 text-[0.9375rem] text-mist">
                Call{' '}
                <a href={`tel:${firm.phone.value}`} className="text-ivory underline decoration-ivory/40 underline-offset-4 hover:decoration-ivory">
                  {firm.phone.display}
                </a>{' '}
                or email{' '}
                <a href={`mailto:${firm.email}`} className="break-all text-ivory underline decoration-ivory/40 underline-offset-4 hover:decoration-ivory">
                  {firm.email}
                </a>
                . {firm.hours}.
              </p>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold text-ivory">When we reply</h3>
              <p className="mt-2 text-[0.9375rem] text-mist">
                {firm.enquiryHours} {firm.responseTime}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="rounded-[2rem] bg-ivory-50 p-6 text-charcoal shadow-float ring-1 ring-white/70 sm:p-10 lg:p-12">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function EnquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState(/** @type {Record<string,string>} */ ({}));
  const [status, setStatus] = useState(/** @type {'idle'|'submitting'|'success'|'error'} */ ('idle'));
  const [notice, setNotice] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const formRef = useRef(/** @type {HTMLFormElement|null} */ (null));
  const successRef = useRef(/** @type {HTMLHeadingElement|null} */ (null));
  const submissionId = useRef('');
  const startedAt = useRef(0);
  const location = useLocation();
  const uid = useId();
  const fid = (name) => `${uid}-${name}`;

  useEffect(() => {
    submissionId.current = newSubmissionId();
    startedAt.current = Date.now();
  }, []);

  // Pre-select the matter type when arriving from a practice-area link (?matter=customs).
  useEffect(() => {
    const matter = new URLSearchParams(location.search).get('matter');
    if (matter && ENQUIRY_CATEGORIES.some((c) => c.value === matter)) setValues((v) => ({ ...v, category: matter }));
  }, [location.search]);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const set = (name) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
  };

  const focusFirstError = (errs) => {
    const first = FIELD_ORDER.find((f) => errs[f]);
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'submitting') return;
    const clientErrors = validateEnquiryInput(values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) {
      setNotice(`Please check ${Object.keys(clientErrors).length === 1 ? 'the highlighted field' : 'the highlighted fields'} and try again.`);
      setStatus('error');
      focusFirstError(clientErrors);
      return;
    }

    setStatus('submitting');
    setNotice('');
    try {
      const res = await fetch(`${API_BASE}/api/enquiries`, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: startedAt.current || undefined, submissionId: submissionId.current || undefined }),
      });
      const body = await res.json().catch(() => null);
      if (res.ok && body?.ok) {
        setSuccessMessage(body.data.message);
        setStatus('success');
        return;
      }
      if (res.status === 400 && body?.error?.fields) {
        setErrors(body.error.fields);
        focusFirstError(body.error.fields);
        setNotice('Please check the highlighted fields and try again.');
      } else if (res.status === 429) {
        setNotice(body?.error?.message ?? 'Too many enquiries were sent from this connection. Please wait a little while and try again.');
      } else {
        setNotice('We could not send your enquiry just now. Please try again in a few minutes.');
      }
      setStatus('error');
    } catch {
      setNotice('We could not reach our server. Please check your internet connection and try again.');
      setStatus('error');
    }
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setNotice('');
    submissionId.current = newSubmissionId();
    startedAt.current = Date.now();
    setStatus('idle');
  }

  if (status === 'success') {
    return (
      <div className="py-6" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-50 text-success">
          <Check size={22} />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-8 text-h3 text-navy outline-none">
          Thank you. Your enquiry has been received.
        </h3>
        <p className="mt-4 max-w-lg leading-relaxed text-slate">{successMessage}</p>
        <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-slate">
          Please do not send documents until we have confirmed that we can act for you.
        </p>
        <button type="button" onClick={reset} className="link-arrow mt-10">
          Send another enquiry <ArrowRight />
        </button>
      </div>
    );
  }

  const describedBy = (name, hint) => [hint && fid(`${name}-hint`), errors[name] && fid(`${name}-error`)].filter(Boolean).join(' ') || undefined;
  const FieldError = ({ name }) =>
    errors[name] ? (
      <p id={fid(`${name}-error`)} className="field-error">
        <Alert className="mt-px shrink-0" size={14} />
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby={fid('title')} className="space-y-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id={fid('title')} className="font-display text-2xl text-navy">
          Enquiry form
        </h3>
        <p className="text-[0.8125rem] text-slate">All fields are required unless marked optional.</p>
      </div>

      {status === 'error' && notice && (
        <div role="alert" className="flex gap-3 rounded-2xl border border-error/30 bg-error-50 px-4 py-3 text-[0.9375rem] text-error">
          <Alert className="mt-0.5 shrink-0" />
          <p>{notice}</p>
        </div>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={fid('name')} className="field-label">
            Full name
          </label>
          <input
            id={fid('name')}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={ENQUIRY_LIMITS.name.max}
            className="field-control"
            value={values.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            required
          />
          <FieldError name="name" />
        </div>

        <div>
          <label htmlFor={fid('phone')} className="field-label">
            Phone number
          </label>
          <input
            id={fid('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={ENQUIRY_LIMITS.phone.max}
            placeholder="+91"
            className="field-control"
            value={values.phone}
            onChange={set('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            required
          />
          <FieldError name="phone" />
        </div>

        <div>
          <label htmlFor={fid('email')} className="field-label">
            Email <span className="font-normal text-slate">(optional)</span>
          </label>
          <input
            id={fid('email')}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={ENQUIRY_LIMITS.email.max}
            className="field-control"
            value={values.email}
            onChange={set('email')}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
          />
          <FieldError name="email" />
        </div>
      </div>

      <fieldset aria-describedby={errors.category ? fid('category-error') : undefined}>
        <legend className="field-label">Type of matter</legend>
        <div className="grid grid-cols-2 gap-3">
          {ENQUIRY_CATEGORIES.map((c) => (
            <label
              key={c.value}
              className={`relative flex min-h-[3.25rem] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-[0.9375rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-ink ${
                values.category === c.value ? 'border-navy bg-navy text-ivory' : 'border-stone-dark bg-white text-charcoal hover:border-slate'
              }`}
            >
              <input
                type="radio"
                name="category"
                value={c.value}
                checked={values.category === c.value}
                onChange={set('category')}
                className="sr-only"
                aria-invalid={!!errors.category}
              />
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${values.category === c.value ? 'border-gold bg-navy' : 'border-stone-dark'}`}
              >
                {values.category === c.value && <span className="h-2 w-2 rounded-full bg-gold" />}
              </span>
              {c.label}
            </label>
          ))}
        </div>
        <FieldError name="category" />
      </fieldset>

      <div>
        <label htmlFor={fid('location')} className="field-label">
          City and state <span className="font-normal text-slate">(optional)</span>
        </label>
        <input
          id={fid('location')}
          name="location"
          type="text"
          autoComplete="address-level2"
          maxLength={ENQUIRY_LIMITS.location.max}
          className="field-control"
          value={values.location}
          onChange={set('location')}
          aria-invalid={!!errors.location}
          aria-describedby={describedBy('location')}
        />
        <FieldError name="location" />
      </div>

      <div>
        <label htmlFor={fid('message')} className="field-label">
          Brief description
        </label>
        <textarea
          id={fid('message')}
          name="message"
          rows={5}
          maxLength={ENQUIRY_LIMITS.message.max}
          className="field-control min-h-36 resize-y"
          value={values.message}
          onChange={set('message')}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy('message', true)}
          required
        />
        <div className="flex items-start justify-between gap-4">
          <p id={fid('message-hint')} className="field-hint">
            An outline is enough, including any upcoming dates. Please leave out confidential details.
          </p>
          <p className="field-hint shrink-0 tabular-nums" aria-hidden="true">
            {values.message.length} / {ENQUIRY_LIMITS.message.max}
          </p>
        </div>
        <FieldError name="message" />
      </div>

      <fieldset>
        <legend className="field-label">Preferred contact method</legend>
        <div className="flex flex-wrap gap-6">
          {CONTACT_METHODS.map((m) => (
            <label key={m.value} className="inline-flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem]">
              <input
                type="radio"
                name="preferredContact"
                value={m.value}
                checked={values.preferredContact === m.value}
                onChange={set('preferredContact')}
                className="h-[1.125rem] w-[1.125rem] accent-navy"
              />
              {m.label}
            </label>
          ))}
        </div>
        <FieldError name="preferredContact" />
      </fieldset>

      {/* Honeypot: hidden from people and assistive technology; bots that fill it are discarded. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={fid('website')}>Leave this field empty</label>
        <input id={fid('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>

      <div className="border-t border-stone pt-7">
        <label className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-relaxed text-slate">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={set('consent')}
            className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 accent-navy"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? fid('consent-error') : undefined}
          />
          <span>
            I have read the{' '}
            <Link to="/privacy/" className="text-navy underline underline-offset-4">
              privacy notice
            </Link>{' '}
            and agree to my details being used to respond to this enquiry. I understand that submitting this form does not create an
            advocate-client relationship.
          </span>
        </label>
        <FieldError name="consent" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'submitting'} aria-disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRight className="btn-icon" />
            </>
          )}
        </button>
        <p className="text-[0.8125rem] text-slate">Your details are seen only by the advocates and authorised staff.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {status === 'submitting' ? 'Sending your enquiry' : ''}
      </p>
    </form>
  );
}
