/**
 * Website translation for visitors who prefer another language, using Google's website translator.
 *
 * Privacy and performance: nothing from Google is loaded until a visitor chooses a language. The choice is
 * stored in Google's own `googtrans` cookie (first-party, this site only) so it persists across pages; choosing
 * English clears it. The English text is the authoritative version.
 */

/** Languages offered, with their names written in that language. Codes are Google Translate codes. */
export const LANGUAGES = [
  { code: 'en', name: 'English', english: 'English' },
  { code: 'hi', name: 'हिन्दी', english: 'Hindi' },
  { code: 'ur', name: 'اردو', english: 'Urdu' },
  { code: 'bn', name: 'বাংলা', english: 'Bengali' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', english: 'Punjabi' },
  { code: 'ne', name: 'नेपाली', english: 'Nepali' },
  { code: 'ar', name: 'العربية', english: 'Arabic' },
  { code: 'fa', name: 'فارسی', english: 'Persian' },
  { code: 'fr', name: 'Français', english: 'French' },
  { code: 'de', name: 'Deutsch', english: 'German' },
  { code: 'es', name: 'Español', english: 'Spanish' },
  { code: 'pt', name: 'Português', english: 'Portuguese' },
  { code: 'ru', name: 'Русский', english: 'Russian' },
  { code: 'tr', name: 'Türkçe', english: 'Turkish' },
  { code: 'zh-CN', name: '简体中文', english: 'Chinese (Simplified)' },
  { code: 'ja', name: '日本語', english: 'Japanese' },
];

const SCRIPT_SRC = 'https://translate.google.com/translate_a/element.js?cb=__kblaTranslateInit';

/** The language currently chosen, read from the googtrans cookie ("/en/hi" → "hi"). */
export function currentLanguage() {
  if (typeof document === 'undefined') return 'en';
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  const code = m ? decodeURIComponent(m[1]) : 'en';
  return LANGUAGES.some((l) => l.code === code) ? code : 'en';
}

function writeCookie(value) {
  const host = location.hostname;
  const expire = value ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  // Google expects the raw value, e.g. googtrans=/en/hi (slashes are valid in cookie values).
  const v = value ?? '';
  // Google may set the cookie on the bare host and on the parent domain; keep both in step.
  document.cookie = `googtrans=${v}; path=/; SameSite=Lax${expire}`;
  if (host.includes('.')) document.cookie = `googtrans=${v}; path=/; domain=.${host}; SameSite=Lax${expire}`;
}

/**
 * React re-renders text nodes that the translator has replaced, which can throw "removeChild/insertBefore:
 * not a child" errors. These guards make those operations no-ops instead of crashing the page.
 */
function guardDomForTranslation() {
  if (window.__kblaDomGuarded) return;
  window.__kblaDomGuarded = true;
  const { removeChild, insertBefore } = Node.prototype;
  Node.prototype.removeChild = function guardedRemove(child) {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child);
  };
  Node.prototype.insertBefore = function guardedInsert(node, ref) {
    if (ref && ref.parentNode !== this) return node;
    return insertBefore.call(this, node, ref);
  };
}

let loading = null;
/** Load the translator (once) and translate the page into the language stored in the cookie. */
export function startTranslation() {
  if (loading) return loading;
  guardDomForTranslation();
  loading = new Promise((resolve, reject) => {
    window.__kblaTranslateInit = () => {
      try {
        // eslint-disable-next-line no-new
        new window.google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
        resolve();
      } catch (err) {
        reject(err);
      }
    };
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onerror = () => reject(new Error('Translator failed to load'));
    document.head.appendChild(s);
    setTimeout(() => reject(new Error('Translator timed out')), 12000);
  });
  return loading;
}

/** Switch language. Reloading is the most reliable way to apply (or remove) a translation everywhere. */
export function chooseLanguage(code) {
  if (code === 'en') writeCookie(null);
  else writeCookie(`/en/${code}`);
  location.reload();
}

/** Fallback if the in-page translator cannot load: open Google's translated copy of this page. */
export function proxyTranslateUrl(code) {
  const host = location.hostname.replace(/-/g, '--').replace(/\./g, '-');
  return `https://${host}.translate.goog${location.pathname}?_x_tr_sl=en&_x_tr_tl=${encodeURIComponent(code)}&_x_tr_hl=${encodeURIComponent(code)}`;
}
