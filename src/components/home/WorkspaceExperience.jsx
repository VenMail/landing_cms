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
  const workspaceDialog = useRef(null);
  const launchOpener = useRef(null);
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
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const show = useCallback((trigger) => {
    const requested = trigger === 'manual' || trigger === 'workspace';
    if (!requested && (!engaged.current || prompted.current)) return false;
    if (!requested) {
      try { if (window.sessionStorage.getItem(shownKey)) return false; } catch { /* In-memory limit still applies. */ }
    }
    prompted.current = true;
    requestKey.current = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), value => value.toString(16).padStart(2, '0')).join('');
    try { window.sessionStorage.setItem(shownKey, '1'); } catch { /* Storage can be unavailable. */ }
    opener.current = trigger === 'overlay_exit' ? launchOpener.current : document.activeElement;
    setChoice(''); setDetails(''); setEmail(''); setSent(false); setError(false); setOpen(true);
    trackConversion('workspace_feedback_prompt', { trigger });
    return true;
  }, []);

  const close = useCallback(() => {
    trackConversion('workspace_feedback_closed', { stage: choice ? 'after_choice' : 'before_choice' });
    setOpen(false);
    if (dialog.current?.open) dialog.current.close();
    if (opener.current instanceof HTMLElement) opener.current.focus();
  }, [choice]);

  const launchWorkspace = useCallback(() => {
    launchOpener.current = document.activeElement;
    setWorkspaceOpen(true);
    trackConversion('workspace_launch');
  }, []);

  const exitWorkspace = useCallback(() => {
    if (workspaceDialog.current?.open) workspaceDialog.current.close();
    setWorkspaceOpen(false);
    trackConversion('workspace_closed');
    const prompting = show('overlay_exit');
    if (!prompting && launchOpener.current instanceof HTMLElement) launchOpener.current.focus();
  }, [show]);

  useEffect(() => {
    const onMessage = (event) => {
      const action = workspaceEvent(event, frame.current?.contentWindow);
      if (!action) return;
      if (action === 'workspace_exit_requested') { exitWorkspace(); return; }
      if (action === 'followup_requested') show('workspace');
      if (action !== 'ready') {
        engaged.current = true;
      }
      trackConversion(action === 'ready' ? 'workspace_opened' : 'workspace_action', action === 'ready' ? {} : { action });
    };
    const onExit = (event) => {
      if (event.clientY <= 0 && !event.relatedTarget) show('exit_intent');
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('venmail:open-workspace', launchWorkspace);
    document.addEventListener('mouseout', onExit);
    return () => { window.removeEventListener('message', onMessage); window.removeEventListener('venmail:open-workspace', launchWorkspace); document.removeEventListener('mouseout', onExit); };
  }, [show, launchWorkspace, exitWorkspace]);

  useEffect(() => {
    if (workspaceOpen && workspaceDialog.current && !workspaceDialog.current.open) workspaceDialog.current.showModal();
  }, [workspaceOpen]);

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

  return <section id="workspace-preview" aria-labelledby="workspace-heading" className="overflow-hidden border-t border-[#eadfd7] bg-[#fff8f2] px-4 py-16 sm:px-6 md:py-24">
    <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-16">
      <div><p className="text-sm font-semibold text-orange-800">Go on. Give it a click.</p>
        <h2 id="workspace-heading" className="mt-3 max-w-lg text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Your inbox has more to show you.</h2>
        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">Take Meza for a spin. Open a message, try a reply, and see what happens next.</p>
        <button type="button" onClick={launchWorkspace} className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-orange-700 px-6 text-base font-semibold text-white hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">See it in action <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      </div>
      <button type="button" onClick={launchWorkspace} aria-label="See Venmail in action" className="group relative mx-auto flex min-h-64 w-full max-w-md items-center justify-center rounded-3xl bg-[#f5dfd0] p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 sm:min-h-80">
        <span aria-hidden="true" className="absolute left-7 top-7 -rotate-6 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-orange-800 shadow-sm">Psst. Try me.</span>
        <svg aria-hidden="true" viewBox="0 0 320 230" className="w-full max-w-xs motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105" fill="none">
          <path d="M58 54h204a17 17 0 0 1 17 17v115a17 17 0 0 1-17 17H58a17 17 0 0 1-17-17V71a17 17 0 0 1 17-17Z" fill="#C7431D" />
          <path d="M45 66 150 146c6 5 14 5 20 0L275 66" stroke="#FFF6EF" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="127" cy="93" r="6" fill="#FFF6EF" /><circle cx="190" cy="93" r="6" fill="#FFF6EF" />
          <path d="M148 112c8 6 18 6 25 0" stroke="#FFF6EF" strokeWidth="5" strokeLinecap="round" />
          <path d="M33 42 22 34M286 44l13-12M291 107l15 2M38 127l-17 3" stroke="#C7431D" strokeWidth="6" strokeLinecap="round" />
          <path d="m233 148 20 50 10-19 20-2-50-29Z" fill="#26201C" stroke="#FFF6EF" strokeWidth="4" strokeLinejoin="round" />
        </svg>
        <span aria-hidden="true" className="absolute bottom-6 right-7 rotate-6 text-sm font-semibold text-orange-900">You know you want to.</span>
      </button>
    </div>
    <dialog ref={workspaceDialog} aria-label="Venmail workspace" onCancel={(event) => { event.preventDefault(); exitWorkspace(); }} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none border-0 bg-white p-0 backdrop:bg-slate-950/60">
      <div className="flex h-full min-h-0 flex-col"><div className="flex min-h-12 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4"><span className="text-sm font-semibold text-slate-700">Venmail workspace</span><button type="button" onClick={exitWorkspace} aria-label="Close workspace" className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700"><span>Close</span><span aria-hidden="true" className="text-lg">×</span></button></div>
        {workspaceOpen && <iframe ref={frame} title="Venmail workspace" src="https://m.venmail.io/try-meza" sandbox="allow-scripts allow-same-origin allow-forms allow-top-navigation-by-user-activation" className="min-h-0 w-full flex-1 border-0 bg-white" />}
      </div>
    </dialog>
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
