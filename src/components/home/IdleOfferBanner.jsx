import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { copyAgentSignupPrompt } from './agentPrompt.mjs';

const IDLE_MS = 12000;
const DISMISSED_KEY = 'venmail_idle_offer_dismissed';
const ACTIVITY_EVENTS = ['pointermove', 'keydown', 'touchstart', 'wheel', 'scroll'];

export default function IdleOfferBanner({ text, href, dismissLabel, copyLabel, copiedLabel, lang }) {
  const [visible, setVisible] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem(DISMISSED_KEY) === '1'; } catch { /* Storage is optional. */ }
    if (dismissed) return undefined;

    let timer;
    let done = false;
    const cleanup = () => {
      clearTimeout(timer);
      ACTIVITY_EVENTS.forEach(event => window.removeEventListener(event, arm));
    };
    const show = () => {
      if (done || document.hidden) return;
      done = true;
      cleanup();
      setVisible(true);
    };
    const arm = () => {
      if (done) return;
      clearTimeout(timer);
      timer = setTimeout(show, IDLE_MS);
    };
    ACTIVITY_EVENTS.forEach(event => window.addEventListener(event, arm, { passive: true }));
    arm();
    return cleanup;
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try { sessionStorage.setItem(DISMISSED_KEY, '1'); } catch { /* Storage is optional. */ }
  };

  const copyPrompt = async () => {
    if (await copyAgentSignupPrompt()) {
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 2000);
    }
  };

  return <>
    <div lang={lang} role="region" className="idle-offer-banner fixed inset-x-0 top-0 z-50 bg-[#241b18] text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 sm:gap-3">
        <a href={href} className="inline-flex min-h-11 items-center text-center text-sm font-semibold underline decoration-orange-300 underline-offset-4 transition-colors hover:text-orange-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">{text}</a>
        <button type="button" onClick={copyPrompt} aria-label={promptCopied ? copiedLabel : copyLabel} title={promptCopied ? copiedLabel : copyLabel} className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-orange-100 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">
          {promptCopied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </button>
        <span aria-live="polite" className="sr-only">{promptCopied ? copiedLabel : ''}</span>
        <button type="button" onClick={dismiss} aria-label={dismissLabel} className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-orange-100 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300">
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
    <style jsx>{`
      .idle-offer-banner { animation: idle-offer-in 0.35s ease-out; }
      @keyframes idle-offer-in { from { transform: translateY(-100%); } to { transform: translateY(0); } }
      @media (prefers-reduced-motion: reduce) { .idle-offer-banner { animation: none; } }
    `}</style>
  </>;
}
