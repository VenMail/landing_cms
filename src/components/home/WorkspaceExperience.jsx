import { useCallback, useEffect, useRef, useState } from 'react';
import { trackConversion } from '@/utils/trackConversion';
import { workspaceEvent } from '@/utils/workspaceEvents.mjs';
import { PRICING_PREVIEW } from '@/config/pricing.mjs';

const choices = [
  { value: 'interested_later', label: 'I’m interested, but not ready yet' },
  { value: 'looking_elsewhere', label: 'I’m looking for something else' },
  { value: 'speak_to_us', label: 'I’d like to speak to someone' },
];
const shownKey = 'venmail_workspace_feedback_shown';

export default function WorkspaceExperience() {
  const frame = useRef(null);
  const lastPointer = useRef(null);
  const nonMouseInput = useRef(false);
  const invitationDismissed = useRef(false);
  const invitationRemovalTimer = useRef(null);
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
  const [workspaceReady, setWorkspaceReady] = useState(false);
  const [invitationVisible, setInvitationVisible] = useState(false);
  const [invitationFading, setInvitationFading] = useState(false);
  const [invitationFocused, setInvitationFocused] = useState(false);

  const [invitationPosition, setInvitationPosition] = useState(null);

  useEffect(() => {
    let timer;
    const reset = (event) => {
      clearTimeout(timer);
      if (event?.type === 'mousemove' || ((event?.type === 'pointermove' || event?.type === 'pointerdown') && event.pointerType === 'mouse')) {
        lastPointer.current = { x: event.clientX, y: event.clientY };
        nonMouseInput.current = false;
      } else if (event?.type === 'keydown' || event?.type === 'touchstart' || (event?.type === 'pointerdown' && event.pointerType !== 'mouse')) {
        nonMouseInput.current = true;
      }
      if (document.visibilityState !== 'visible') {
        setInvitationVisible(false);
        return;
      }
      if (invitationDismissed.current || invitationVisible || workspaceOpen || open) return;
      timer = setTimeout(() => {
        const pointer = nonMouseInput.current ? null : lastPointer.current;
        if (!pointer && !nonMouseInput.current && window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        if (pointer) {
          const width = Math.min(220, window.innerWidth - 24);
          const left = Math.max(12, pointer.x + 18 + width <= window.innerWidth - 12 ? pointer.x + 18 : pointer.x - width - 18);
          const top = Math.max(12, pointer.y + 18 + 56 <= window.innerHeight - 12 ? pointer.y + 18 : pointer.y - 56 - 18);
          setInvitationPosition({ left, top });
        } else setInvitationPosition(null);
        setInvitationVisible(true);
      }, 3000);
    };
    const events = ['pointerdown', 'pointermove', 'mousemove', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, reset, { passive: true }));
    document.addEventListener('visibilitychange', reset);
    reset();
    return () => {
      clearTimeout(timer);
      events.forEach(event => window.removeEventListener(event, reset));
      document.removeEventListener('visibilitychange', reset);
    };
  }, [invitationVisible, workspaceOpen, open]);

  useEffect(() => {
    if (!invitationVisible || workspaceOpen || open || invitationFocused) return undefined;
    const dismiss = () => {
      if (invitationDismissed.current) return;
      invitationDismissed.current = true;
      setInvitationFading(true);
      invitationRemovalTimer.current = setTimeout(() => setInvitationVisible(false), 300);
    };
    const timer = setTimeout(dismiss, 4700);
    window.addEventListener('scroll', dismiss, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', dismiss);
    };
  }, [invitationVisible, workspaceOpen, open, invitationFocused]);

  useEffect(() => () => clearTimeout(invitationRemovalTimer.current), []);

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
    setWorkspaceReady(false);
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
      const action = workspaceEvent(event, frame.current?.contentWindow, PRICING_PREVIEW ? 'https://beta.venmail.io' : undefined);
      if (!action) return;
      if (action === 'ready') setWorkspaceReady(true);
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
    if (PRICING_PREVIEW) {
      setSent(true); setEmail(''); setDetails(''); setSending(false);
      return;
    }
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

  return <>
    {invitationVisible && <div
      onFocus={() => setInvitationFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInvitationFocused(false); }}
      className={`fixed z-50 flex w-[220px] max-w-[calc(100vw-24px)] items-center rounded-full border border-[#e6d8cd] bg-[#fffaf6] p-1 shadow-[0_10px_30px_-10px_rgba(76,39,23,0.32)] transition-opacity duration-300 motion-reduce:transition-none ${invitationFading ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      style={invitationPosition || { right: 12, bottom: 12 }}
    >
      <button type="button" tabIndex={invitationFading ? -1 : undefined} onClick={launchWorkspace} className="group flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-full pl-3 pr-1 text-left text-sm font-semibold text-[#34221c] transition-colors hover:bg-[#f7eae0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800 motion-reduce:transition-none">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[#c6431e]"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2ZM19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9L19 15Z" fill="currentColor" /></svg>
        <span className="flex-1 whitespace-nowrap">Try Meza</span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#b83b17] text-white transition-colors group-hover:bg-[#922d11] motion-reduce:transition-none"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M3 8h9M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      </button>
      <button type="button" tabIndex={invitationFading ? -1 : undefined} onClick={() => { invitationDismissed.current = true; setInvitationVisible(false); }} aria-label="Dismiss Try Meza" className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-xl text-[#72564a] hover:bg-[#f3e5da] hover:text-[#34221c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">×</button>
    </div>}
    <dialog ref={workspaceDialog} aria-label="Venmail workspace" onCancel={(event) => { event.preventDefault(); exitWorkspace(); }} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none border-0 bg-white p-0 backdrop:bg-slate-950/60">
      <div className="relative h-full min-h-0">
        {!workspaceReady && <button type="button" onClick={exitWorkspace} aria-label="Close workspace" className="absolute right-2 top-2 z-10 flex min-h-11 h-11 w-11 items-center justify-center rounded-lg bg-white text-2xl text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">×</button>}
        {workspaceOpen && <iframe ref={frame} title="Venmail workspace" src={PRICING_PREVIEW ? '/try-meza/' : 'https://m.venmail.io/try-meza'} sandbox="allow-scripts allow-same-origin allow-forms allow-top-navigation-by-user-activation" className="h-full w-full border-0 bg-white" />}
      </div>
    </dialog>
    <dialog ref={dialog} aria-labelledby="workspace-feedback-heading" onCancel={(event) => { event.preventDefault(); if (!sending) close(); }} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-[#eadfd7] bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-950/45">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4"><div><h2 id="workspace-feedback-heading" className="text-2xl font-semibold tracking-tight">How can we help?</h2></div><button type="button" onClick={close} disabled={sending} aria-label="Close feedback" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 disabled:opacity-50">×</button></div>
        {!choice ? <div className="mt-6 grid gap-2">{choices.map(item => <button key={item.value} type="button" onClick={() => selectChoice(item.value)} className="min-h-12 rounded-lg border border-slate-200 px-4 py-3 text-left text-sm font-semibold hover:border-orange-500 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">{item.label}</button>)}<button type="button" onClick={close} className="mt-1 min-h-10 text-sm text-slate-600 underline underline-offset-2">Not now</button></div> : sent ? <div className="mt-6"><p role="status" className="text-sm font-medium">{PRICING_PREVIEW ? "Example only. No request sent." : "Request received."}</p><button type="button" onClick={close} className="mt-5 min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold">Done</button></div> : <form onSubmit={submit} className="mt-6">
          {PRICING_PREVIEW && <p className="mb-3 text-sm text-slate-600">Example only. No request will be sent.</p>}
          <div className="flex flex-wrap items-center justify-between gap-2"><button type="button" onClick={() => setChoice('')} className="min-h-9 text-sm font-semibold text-orange-800 underline underline-offset-2">Change answer</button></div>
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
  </>;
}
