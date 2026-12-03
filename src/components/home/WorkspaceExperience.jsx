import { useCallback, useEffect, useRef, useState } from 'react';
import { trackConversion } from '@/utils/trackConversion';
import { workspaceEvent } from '@/utils/workspaceEvents.mjs';

const choices = [
  { value: 'interested_later', label: 'I’m interested, but not ready yet' },
  { value: 'looking_elsewhere', label: 'I’m looking for something else' },
  { value: 'speak_to_us', label: 'I’d like to speak to someone' },
];
const shownKey = 'venmail_workspace_feedback_shown';

export default function WorkspaceExperience() {
  const frame = useRef(null);
  const section = useRef(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const engaged = useRef(false);
  const prompted = useRef(false);
  const requestKey = useRef('');
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState('');
  const [details, setDetails] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const show = useCallback((trigger) => {
    const requested = trigger === 'manual' || trigger === 'workspace';
    if (!requested && (!engaged.current || prompted.current)) return;
    if (!requested) {
      try { if (window.sessionStorage.getItem(shownKey)) return; } catch { /* In-memory limit still applies. */ }
    }
    prompted.current = true;
    requestKey.current = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), value => value.toString(16).padStart(2, '0')).join('');
    try { window.sessionStorage.setItem(shownKey, '1'); } catch { /* Storage can be unavailable. */ }
    opener.current = document.activeElement;
    setChoice(''); setDetails(''); setEmail(''); setSent(false); setError(false); setOpen(true);
    trackConversion('workspace_feedback_prompt', { trigger });
  }, []);

  const close = useCallback(() => {
    trackConversion('workspace_feedback_closed', { stage: choice ? 'after_choice' : 'before_choice' });
    setOpen(false);
    if (dialog.current?.open) dialog.current.close();
    if (opener.current instanceof HTMLElement) opener.current.focus();
  }, [choice]);

  useEffect(() => {
    const onMessage = (event) => {
      const action = workspaceEvent(event, frame.current?.contentWindow);
      if (!action) return;
      if (action === 'followup_requested') show('workspace');
      if (action !== 'ready') {
        engaged.current = true;
        if (window.matchMedia('(pointer: coarse)').matches && section.current?.getBoundingClientRect().bottom <= 0) show('scroll_exit');
      }
      trackConversion(action === 'ready' ? 'workspace_opened' : 'workspace_action', action === 'ready' ? {} : { action });
    };
    const onExit = (event) => {
      if (event.clientY <= 0 && !event.relatedTarget) show('exit_intent');
    };
    window.addEventListener('message', onMessage);
    document.addEventListener('mouseout', onExit);
    return () => { window.removeEventListener('message', onMessage); document.removeEventListener('mouseout', onExit); };
  }, [show]);

  useEffect(() => {
    if (!section.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      // Touch devices lack mouse exit intent. Offer feedback only after the
      // visitor has used the workspace and scrolled past it.
      if (window.matchMedia('(pointer: coarse)').matches && !entry.isIntersecting && entry.boundingClientRect.bottom <= 0) show('scroll_exit');
    });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [show]);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const selectChoice = (value) => {
    setChoice(value);
    trackConversion('workspace_feedback_choice', { choice: value });
  };
  const submit = async (event) => {
    event.preventDefault();
    if (sending || !event.currentTarget.reportValidity()) return;
    setSending(true); setError(false);
    try {
      const response = await fetch('https://m.venmail.io/api/public/workspace-followups', {
        method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ request_key: requestKey.current, email: email.trim(), reason: choice, details: details.trim() || null }),
      });
      if (!response.ok) throw new Error('Request unavailable');
      setSent(true); setEmail(''); setDetails('');
      trackConversion('workspace_followup_submitted', { choice });
    } catch { setError(true); }
    finally { setSending(false); }
  };

  return <section ref={section} id="workspace-preview" aria-labelledby="workspace-heading" className="scroll-mt-8 border-t border-[#eadfd7] bg-[#fff8f2] px-4 py-16 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <h2 id="workspace-heading" className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Meet your workspace.</h2>
      <p className="mt-3 text-slate-600">Explore the workspace and try the controls.</p>
      <iframe ref={frame} title="Venmail workspace" src="https://m.venmail.io/try-meza" sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation" loading="lazy" className="mt-8 h-[1050px] w-full rounded-2xl border border-slate-200 bg-white md:h-[800px]" />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
        <p>Having trouble opening the workspace? <a href="https://m.venmail.io/try-meza" target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-800 underline underline-offset-2">Open it in a new tab</a>.</p>
        <button type="button" onClick={() => show('manual')} className="min-h-10 font-semibold text-orange-800 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Share feedback</button>
      </div>
    </div>
    <dialog ref={dialog} aria-labelledby="workspace-feedback-heading" onCancel={(event) => { event.preventDefault(); if (!sending) close(); }} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-[#eadfd7] bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-950/45">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4"><div><h2 id="workspace-feedback-heading" className="text-2xl font-semibold tracking-tight">How can we help?</h2><p className="mt-2 text-sm leading-6 text-slate-600">What best describes where you are?</p></div><button type="button" onClick={close} disabled={sending} aria-label="Close feedback" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 disabled:opacity-50">×</button></div>
        {!choice ? <div className="mt-6 grid gap-2">{choices.map(item => <button key={item.value} type="button" onClick={() => selectChoice(item.value)} className="min-h-12 rounded-lg border border-slate-200 px-4 py-3 text-left text-sm font-semibold hover:border-orange-500 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">{item.label}</button>)}<button type="button" onClick={close} className="mt-1 min-h-10 text-sm text-slate-600 underline underline-offset-2">Not now</button></div> : sent ? <div className="mt-6"><p role="status" className="text-sm font-medium">Your request is saved. Thank you.</p><button type="button" onClick={close} className="mt-5 min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold">Done</button></div> : <form onSubmit={submit} className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-sm font-medium text-slate-800">Thanks for letting us know.</p><button type="button" onClick={() => setChoice('')} className="min-h-9 text-sm font-semibold text-orange-800 underline underline-offset-2">Change answer</button></div>
          <p className="mt-2 text-sm leading-6 text-slate-600">{choice === 'speak_to_us' ? 'Leave your email and we’ll be glad to talk.' : 'Leave your email if you’d like us to follow up.'}</p>
          <label htmlFor="workspace-feedback-details" className="mt-4 block text-sm font-medium">Anything else? <span className="font-normal text-slate-500">Optional</span></label>
          <textarea id="workspace-feedback-details" value={details} onChange={event => setDetails(event.target.value)} rows={3} maxLength={2000} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <label htmlFor="workspace-feedback-email" className="mt-3 block text-sm font-medium">Your email</label>
          <input id="workspace-feedback-email" type="email" required value={email} onChange={event => setEmail(event.target.value)} maxLength={254} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <p className="mt-2 text-xs leading-5 text-slate-500">We’ll use your details to respond to this request.</p>
          {error && <p role="alert" className="mt-2 text-sm text-red-700">We couldn’t confirm your request. Please try again.</p>}
          <div className="mt-5 flex flex-wrap gap-3"><button type="submit" disabled={sending} className="inline-flex min-h-11 items-center rounded-lg bg-orange-700 px-4 text-sm font-semibold text-white hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 disabled:opacity-60">{sending ? 'Sending…' : 'Request follow-up'}</button><button type="button" onClick={close} disabled={sending} className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold">Not now</button></div>
        </form>}
      </div>
    </dialog>
  </section>;
}
