import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, Menu, Paperclip, Pause, Play, Plus, Reply, RotateCcw, RotateCw, Search, Sparkles } from 'lucide-react';
import { workflowSteps, workflowStepAt, replayNext } from './replaySteps.mjs';

const messages = [
  { name: 'Jordan Lee', email: 'jordan@northstar.example', subject: 'A partnership for this spring', snippet: 'We love what you’re building. Could we talk next week?', time: '10:24 AM', change: 'Message received', unread: true },
  { name: 'Maya Chen', email: 'maya@riverbank.example', subject: 'Your project proposal', snippet: 'The proposal looks great. I have a few questions.', time: 'Yesterday', file: 'Project proposal.pdf' },
  { name: 'Northstar Studio', email: 'hello@northstar.example', subject: 'A quick introduction', snippet: 'Would Tuesday work for a short call about the new collection?', time: 'Mon', outgoing: true, tracked: 'Follow-up due', templateId: 'follow-up' },
  { name: 'Riverbank Studio', email: 'hello@riverbank.example', subject: 'Thanks for your note', snippet: 'Thank you for getting in touch.', time: 'Fri', outgoing: true },
];
const mailboxViews = ['Inbox', 'Sent', 'Snippets', 'Changes', 'Tracked'];
const initialSnippets = [{ id: 'follow-up', name: 'Project follow-up', subject: 'A quick introduction', content: 'Would Tuesday work for a short call about the new collection?' }];
const proposalMeeting = { title: 'Proposal review', time: '2:30 PM' };

function MailList({ view, folder, query, sourceIndex, onRead, snippetFilter, onClearSnippet }) {
  const term = query.trim().toLowerCase();
  const rows = messages.map((mail, index) => ({ ...mail, index })).filter(mail => {
    if (term) return [mail.name, mail.email, mail.subject, mail.snippet, mail.file].some(value => value?.toLowerCase().includes(term));
    if (view === 'Tracked') return mail.tracked;
    if (view === 'Changes') return mail.change;
    if (folder === 'Sent mail') return mail.outgoing && (!snippetFilter || mail.templateId === snippetFilter.id);
    if (folder === 'Unread mail') return mail.unread;
    return !mail.outgoing;
  });
  const heading = term ? 'Search results' : view === 'Sent' ? `Sent mail${snippetFilter ? ` · ${snippetFilter.name}` : ''}` : ({ Inbox: folder, Changes: 'Mailbox changes', Tracked: 'Tracked mail' })[view];
  return <section className="replay-mail-list min-w-0 bg-white" aria-label={heading}>
    <div className="flex items-center justify-between gap-2 border-b border-[#eee8e2] px-4 py-3"><h4 className="text-xs font-semibold text-[#302822]">{heading}</h4>{snippetFilter && <button type="button" onClick={onClearSnippet} className="text-[10px] font-semibold text-[#a34127]">Snippets</button>}</div>
    {!rows.length && <p role="status" className="px-4 py-4 text-xs text-[#796b62]">No matching messages</p>}
    {rows.map(mail => <button type="button" key={mail.email} onClick={() => onRead(mail.index)} aria-current={mail.index === sourceIndex ? 'true' : undefined}
      className={`block w-full border-b border-[#eee8e2] px-4 py-3 text-left hover:bg-[#fcf7f2] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#a34127] ${mail.index === sourceIndex ? 'bg-[#fff4ed]' : 'bg-white'}`}>
      <span className="flex items-center justify-between gap-2"><span className="truncate text-[11px] font-semibold text-[#332b25]">{mail.name}</span><span className="shrink-0 text-[9px] text-[#766b62]">{mail.time}</span></span>
      <span className="mt-0.5 block text-[11px] leading-snug text-[#4c4139]">{mail.subject}</span>
      {view !== 'Inbox' && !term && <span className="mt-1 block text-[10px] text-[#8a452f]">{view === 'Tracked' ? mail.tracked : mail.change}</span>}
      {term && mail.file?.toLowerCase().includes(term) && <span className="mt-1 flex items-center gap-1 text-[10px] text-[#766b62]"><Paperclip size={11} aria-hidden="true" />{mail.file}</span>}
    </button>)}
  </section>;
}

function SnippetList({ items, onUse, onSent, onCreate }) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const input = 'mt-1 block w-full border border-[#d8cec6] bg-white px-2 py-1.5 text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]';
  return <section aria-label="Snippets" className="replay-mail-list min-w-0 bg-white px-4 py-3">
    <div className="flex items-center justify-between gap-2"><h4 className="text-xs font-semibold">Snippets</h4><button type="button" onClick={() => setCreating(value => !value)} className="min-h-9 text-[10px] font-semibold text-[#a34127]">{creating ? 'Cancel' : 'New snippet'}</button></div>
    {creating && <form className="space-y-2 border-b border-[#eee8e2] pb-3" onSubmit={event => { event.preventDefault(); onCreate({id: `snippet-${Date.now()}`, name: name.trim(), subject: '', content: content.trim()}); setCreating(false); setName(''); setContent(''); }}>
      <label className="block text-[10px] font-semibold">Name<input className={input} required value={name} onChange={event => setName(event.target.value)} /></label>
      <label className="block text-[10px] font-semibold">Message<textarea className={input} rows={3} required value={content} onChange={event => setContent(event.target.value)} /></label>
      <button type="submit" className="min-h-8 border border-[#e3dcd4] px-2 text-[10px] font-semibold">Save snippet</button>
    </form>}
    {items.map(item => <div key={item.id} className="border-b border-[#eee8e2] py-3"><strong className="block text-[11px]">{item.name}</strong>{item.subject && <span className="mt-1 block text-[10px] text-[#766b62]">{item.subject}</span>}
      <div className="mt-2 flex gap-3"><button type="button" aria-label={`Use ${item.name}`} onClick={() => onUse(item)} className="min-h-8 text-[10px] font-semibold text-[#a34127]">Use snippet</button><button type="button" aria-label={`Sent mail for ${item.name}`} onClick={() => onSent(item)} className="min-h-8 text-[10px] font-semibold text-[#a34127]">Sent mail</button></div></div>)}
  </section>;
}

function ClassicInbox({ onBack }) {
  return <section aria-label="Classic inbox" className="bg-white p-4 text-[#302822]"><div className="mb-4 flex items-center justify-between gap-3"><strong className="text-sm">All Mail</strong><button type="button" onClick={onBack} className="min-h-9 text-[11px] font-semibold text-[#a34127]">Back to Meza</button></div>
    <div className="grid grid-cols-[5rem_1fr] gap-3"><div className="space-y-3 text-[10px] font-semibold text-[#635951]"><span className="block bg-[#b84018] px-2 py-2 text-white">Compose</span><span className="block">Inbox</span><span className="block">Sent</span><span className="block">Drafts</span></div><div>{messages.map(mail => <div key={mail.email} className="border-b border-[#eee8e2] py-2"><strong className="block text-[10px]">{mail.name}</strong><span className="text-[10px] text-[#665c55]">{mail.subject}</span></div>)}</div></div>
  </section>;
}

function Priorities({ onRead, onSelect, onCalendar, animate }) {
  return <section aria-label="Needs attention" className="space-y-3 bg-[#fffaf6] p-4 text-[#443a32]">
    <h4 className="flex items-center gap-2 text-sm font-semibold"><span className={animate ? 'meza-breathe text-[#a34127]' : 'text-[#a34127]'}><Sparkles size={15} aria-hidden="true" /></span>Needs attention</h4>
    {[[0, 'Reply needed', Reply], [2, 'Follow-up due', Clock3]].map(([index, reason, Icon]) =>
      <button key={reason} type="button" onClick={() => index === 2 ? onSelect(3) : onRead(index)} className="flex w-full items-start gap-2 border border-[#e8ded5] bg-white px-2.5 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]">
        <Icon size={13} className="mt-0.5 shrink-0 text-[#a34127]" aria-hidden="true" /><span className="min-w-0">
          <span className="block text-[9px] font-semibold uppercase tracking-wide text-[#92523a]">{reason}</span>
          <strong className="mt-0.5 block text-[11px] leading-snug">{messages[index].subject}</strong><span className="text-[10px] text-[#756b62]">{messages[index].name}</span>
        </span></button>)}
    <section aria-label="Today’s meetings" className="border-t border-[#dedfd6] pt-3">
      <div className="flex flex-wrap items-center justify-between gap-x-2"><h5 className="flex items-center gap-1.5 text-xs font-semibold text-[#252622]"><CalendarDays size={14} aria-hidden="true" />Today’s meetings</h5>
        <button type="button" onClick={onCalendar} className="min-h-8 text-[10px] font-semibold text-[#a34127] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]">Open calendar</button></div>
      <button type="button" onClick={onCalendar} className="flex min-h-9 w-full flex-wrap items-baseline justify-between gap-x-2 text-left text-[11px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]">
        <strong className="font-semibold text-[#252622]">{proposalMeeting.title}</strong><span className="text-[#65665e]">{proposalMeeting.time}</span>
      </button>
    </section>
    <details><summary data-showcase-action className="flex min-h-9 cursor-pointer list-none items-center justify-between border-t border-[#e4d9d0] text-[11px] font-semibold text-[#a34127]">Ask Meza<ArrowRight size={13} aria-hidden="true" /></summary>
      <div className="flex flex-wrap gap-x-3">{workflowSteps.slice(1).map((step, index) => <button type="button" key={step.id} onClick={() => onSelect(index + 1)} className="min-h-8 text-[10px] font-semibold text-[#8b4229] underline underline-offset-2">{step.title}</button>)}</div>
    </details>
  </section>;
}

function SampleCalendar({ onClose }) {
  return <section aria-label="Calendar" className="space-y-3 bg-white p-4 text-[#252622]">
    <div className="flex items-center justify-between gap-2"><h4 className="flex items-center gap-1.5 text-sm font-semibold"><CalendarDays size={15} aria-hidden="true" />Calendar</h4>
      <button type="button" onClick={onClose} className="min-h-8 text-[11px] font-semibold text-[#a34127] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]">Close</button></div>
    <h5 className="border-b border-[#dedfd6] pb-2 text-xs font-semibold">Today’s meetings</h5>
    <div className="space-y-1 text-xs"><strong>{proposalMeeting.title}</strong><p className="text-[#65665e]">{proposalMeeting.time}</p></div>
  </section>;
}

function NewMessage({ onClose, snippet }) {
  const [fields, setFields] = useState({ to: '', subject: snippet?.subject || '', body: snippet?.content || '' });
  const [review, setReview] = useState(false);
  const input = 'mt-1 block w-full border border-[#d8cec6] bg-white px-2 py-1.5 text-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]';
  const change = key => event => {
    const value = event.currentTarget.value;
    setFields(previous => ({ ...previous, [key]: value }));
  };
  return <section aria-label="New email" className="min-w-0 bg-[#fffaf6] p-4 text-[#443a32]">
    <div className="mb-3 flex items-center justify-between"><h4 className="text-sm font-semibold">{review ? 'Review email' : 'New mail'}</h4><button type="button" onClick={onClose} className="min-h-9 text-xs font-semibold text-[#a34127]">Close</button></div>
    {review ? <div className="space-y-3 break-words text-xs"><p>To: {fields.to}</p><strong className="block">{fields.subject}</strong><p className="whitespace-pre-line">{fields.body}</p><button type="button" onClick={() => setReview(false)} className="min-h-9 font-semibold text-[#a34127]">Edit message</button></div> :
      <form className="space-y-2" onSubmit={event => { event.preventDefault(); setReview(true); }}>
        <label className="block text-[11px] font-semibold">To<input type="email" className={input} value={fields.to} onChange={change('to')} required /></label>
        <label className="block text-[11px] font-semibold">Subject<input className={input} value={fields.subject} onChange={change('subject')} /></label>
        <label className="block text-[11px] font-semibold">Message<textarea rows={4} className={input} value={fields.body} onChange={change('body')} /></label>
        <button type="submit" className="inline-flex min-h-9 items-center gap-1 bg-[#292b25] px-3 text-[11px] font-semibold text-white">Review email<ArrowUpRight size={12} aria-hidden="true" /></button>
      </form>}
  </section>;
}

function AssistantPanel({ step, phase, replyStyle, onReplyStyle, onSelect, onCompose, onEdit, onSend, draft, suggestion, onDraft, sourceIndex, leadSize, onLeadSize }) {
  const sendNote = useId();
  const isIncoming = step.id === 'incoming';
  const isReply = step.id === 'reply';
  const isLeads = step.id === 'leads';
  const contact = messages[sourceIndex].name;
  const subject = 'Re: ' + messages[sourceIndex].subject;

  return <div className="min-h-[270px] min-w-0 bg-[#fffaf6] sm:min-h-[355px]">
    <div key={`${step.id}-${phase}`} className="replay-panel-enter p-3 sm:p-4">
      {isIncoming ? <section aria-label="Message reader">
        {!messages[sourceIndex].outgoing && <div className="flex items-center justify-end"><button type="button" onClick={() => onSelect(1, sourceIndex)} className="inline-flex min-h-9 items-center gap-1 border border-[#edddd1] bg-white px-2 text-[10px] font-semibold text-[#625248] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700"><Reply size={12} aria-hidden="true" />Reply</button></div>}
        <h4 className="mt-4 text-sm font-semibold leading-snug text-[#30241e]">{messages[sourceIndex].subject}</h4>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-1 border-b border-[#eee3dc] pb-3"><div><p className="text-[11px] font-semibold text-[#30241e]">{messages[sourceIndex].outgoing ? 'To ' : ''}{messages[sourceIndex].name}</p><p className="break-all text-[10px] text-[#776a60]">{messages[sourceIndex].email}</p></div><time className="text-[10px] text-[#776a60]">{messages[sourceIndex].time}</time></div>
        <p className="mt-3 text-[10px] leading-5 text-[#65584f]">Hi there,<br /><br />{messages[sourceIndex].snippet}<br /><br />Best,<br />{messages[sourceIndex].outgoing ? 'You' : messages[sourceIndex].name}</p>
        {messages[sourceIndex].file && <p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#65584f]"><Paperclip size={12} aria-hidden="true" />{messages[sourceIndex].file}</p>}
        <button type="button" onClick={() => onSelect(messages[sourceIndex].outgoing ? 3 : 1, sourceIndex)} className="mt-4 inline-flex min-h-9 items-center gap-1 bg-[#292b25] px-3 text-[10px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700"><Reply size={12} aria-hidden="true" /> {messages[sourceIndex].outgoing ? 'Draft follow-up' : 'Reply with Meza'}</button>
      </section> : isLeads ? <section aria-label="Lead discovery" className="text-[#4c3b31]">
        <div className="flex items-center justify-between"><p className="flex items-center gap-1.5 text-xs font-semibold"><Search size={14} className="text-[#bb512b]" aria-hidden="true" /> Create SDR discovery job</p><button type="button" onClick={() => onSelect(0)} className="min-h-9 text-[10px] font-semibold text-[#a94424] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Close task</button></div>
        <div className="mt-3 rounded-xl border border-[#eadbd0] bg-white p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-[#9b8b80]">Choose website</p><p className="mt-2 inline-flex border border-[#e9d4c7] bg-[#fff5ed] px-2.5 py-1.5 text-[10px] text-[#82543d]">yourdomain.com</p>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wide text-[#9b8b80]">Choose search size</p><div className="mt-2 flex flex-wrap gap-1.5">{[10, 20, 30].map(size => <button key={size} type="button" aria-pressed={leadSize === size} onClick={() => onLeadSize(size)} className={`min-h-9 border px-2.5 text-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 ${leadSize === size ? 'border-[#e2a57f] bg-[#fff3e9] font-semibold text-[#a94424]' : 'border-[#eee4de] text-[#8a7b71]'}`}>{size} prospects</button>)}</div></div>
        <button type="button" onClick={() => onSelect(3)} className="mt-3 min-h-9 border border-[#edcbb7] bg-white px-3 text-[10px] font-semibold text-[#aa4825] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Review follow-up</button>
      </section> : phase === 'sent' ? <div role="status" className="replay-success rounded-xl border border-[#cfe8d9] bg-[#effaf3] p-4 text-[#285f3d]">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d4f1de]"><Check size={17} aria-hidden="true" /></span>
        <p className="mt-3 text-xs font-semibold">No email was sent.</p>
        <button type="button" onClick={() => onSelect(isReply ? 2 : 0)} className="mt-3 min-h-9 text-[10px] font-semibold underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">{isReply ? 'Find new leads' : 'Back to inbox'}</button>
      </div> : phase === 'compose' || phase === 'sending' ? <section aria-label="Review reply" className="text-[#4c3b31]">
        <div className="flex items-center justify-between"><h4 className="flex items-center gap-1.5 text-xs font-semibold"><Sparkles size={14} className="text-[#bb512b]" aria-hidden="true" /> Reply with Meza</h4><button type="button" onClick={onEdit} disabled={phase === 'sending'} className="min-h-9 text-[10px] font-semibold text-[#ad4c2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Close</button></div>
        <p className="mt-3 text-[10px] text-[#8a7b71]">To: {contact}</p><p className="mt-3 text-[10px] font-semibold">Subject <span className="font-normal">{subject}</span></p>
        <p className="mt-3 whitespace-pre-line text-[10px] leading-[1.65] text-[#65584f]">{draft}</p>
        <div className="mt-4 flex items-center justify-between gap-2"><button type="button" onClick={onEdit} disabled={phase === 'sending'} className="min-h-9 text-[10px] font-semibold text-[#a94424] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Edit reply</button><button type="button" aria-describedby={sendNote} onClick={onSend} disabled={phase === 'sending' || !draft.trim()} className="min-h-9 bg-[#292b25] px-4 text-[10px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 disabled:opacity-60">{phase === 'sending' ? 'Sending…' : 'Send reply'}</button></div>
        <p id={sendNote} className="mt-2 text-right text-[10px] text-[#756b62]">No email will be sent.</p>
      </section> : <section aria-label="AI reply" className="text-[#4c3b31]">
        <div className="flex items-center justify-between"><h4 className="flex items-center gap-1.5 text-xs font-semibold"><Sparkles size={14} className="text-[#bb512b]" aria-hidden="true" /> Reply with Meza</h4><button type="button" onClick={() => onSelect(0, sourceIndex)} className="min-h-9 text-[10px] font-semibold text-[#ad4c2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Close</button></div>
        <p className="mt-2 text-[10px] text-[#8a7b71]">To: {contact}</p>
        <div className="mt-3 rounded-xl border border-[#eadbd0] bg-white p-3"><div className="flex items-center justify-between gap-2"><p className="text-[10px] font-semibold">Suggested replies</p>{isReply && <button type="button" onClick={() => onReplyStyle(replyStyle === 'warm' ? 'professional' : 'warm')} className="inline-flex min-h-9 items-center gap-1 text-[10px] font-semibold text-[#aa4825] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700"><RotateCw size={12} aria-hidden="true" /> Another suggestion</button>}</div><p className="mt-1 whitespace-pre-line text-[10px] leading-4 text-[#796a61]">{suggestion}</p><button type="button" onClick={() => onDraft(suggestion)} className="mt-2 min-h-9 text-[10px] font-semibold text-[#aa4825] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700">Use suggestion</button></div>
        <label htmlFor={`replay-draft-${step.id}`} className="mt-3 block text-[10px] font-semibold">Your reply</label><textarea id={`replay-draft-${step.id}`} value={draft} onChange={event => onDraft(event.target.value)} rows={4} className="mt-1 w-full resize-y border border-[#eadbd0] bg-white p-2.5 text-[10px] leading-[1.6] text-[#65584f] outline-none focus-visible:ring-2 focus-visible:ring-orange-600" />
        <div className="mt-2 flex justify-end"><button type="button" onClick={onCompose} disabled={!draft.trim()} className="min-h-9 bg-[#292b25] px-4 text-[10px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 disabled:opacity-50">Review reply</button></div>
      </section>
      }
    </div>
  </div>;
}

export default function WorkflowReplay() {
  const [active, setActive] = useState(0);
  const [view, setView] = useState('Inbox');
  const [folder, setFolder] = useState('Recent mail');
  const [query, setQuery] = useState('');
  const [utility, setUtility] = useState(null);
  const [snippets, setSnippets] = useState(initialSnippets);
  const [snippetFilter, setSnippetFilter] = useState(null);
  const [composeSnippet, setComposeSnippet] = useState(null);
  const [reading, setReading] = useState(false);
  const [phase, setPhase] = useState('draft');
  const [sourceIndex, setSourceIndex] = useState(0);
  const [replyStyle, setReplyStyle] = useState('warm');
  const [leadSize, setLeadSize] = useState(20);
  const [drafts, setDrafts] = useState({});
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const replay = useRef(null);
  const options = useRef(null);
  const step = workflowStepAt(active);
  const detailOpen = Boolean(utility) || reading || step.id !== 'incoming';
  const firstName = messages[sourceIndex].name.split(' ')[0];
  const topic = messages[sourceIndex].file ? 'your questions about the proposal' : 'a partnership';
  const defaultDraft = step.id === 'reply'
    ? (replyStyle === 'warm' ? 'Hi ' + firstName + ',\n\nThank you for reaching out! Would Tuesday or Wednesday work for a quick call?' : 'Hi ' + firstName + ',\n\nThank you for getting in touch. I’d be happy to discuss ' + topic + ' next week. Please share a time that works for you.')
    : 'Hi there,\n\nI wanted to follow up on our conversation. I’d love to hear your thoughts when you have a moment.';
  const draftKey = step.id + '-' + sourceIndex;
  const draft = drafts[draftKey] ?? '';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setReducedMotion(media.matches); if (media.matches) setPlaying(false); };
    update();
    if (!media.matches) setPlaying(true);
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (replay.current) observer.observe(replay.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || reducedMotion) return undefined;
    const timer = window.setTimeout(() => {
      const next = replayNext({ index: active, phase });
      if (next.phase === 'compose' && !draft.trim()) setDrafts(current => ({ ...current, [draftKey]: defaultDraft }));
      setActive(next.index);
      setPhase(next.phase);
      if (next.index !== active) { setSourceIndex(next.index === 3 ? 2 : 0); setView(next.index === 3 ? 'Tracked' : 'Inbox'); setFolder('Recent mail'); setReading(false); }
    }, phase === 'sending' ? 700 : phase === 'sent' ? 3500 : 6200);
    return () => window.clearTimeout(timer);
  }, [active, phase, playing, reducedMotion, visible, draft, defaultDraft, draftKey]);

  useEffect(() => {
    if (phase !== 'sending' || playing) return undefined;
    const timer = window.setTimeout(() => setPhase('sent'), reducedMotion ? 0 : 700);
    return () => window.clearTimeout(timer);
  }, [phase, playing, reducedMotion]);

  function selectStep(index, source = index === 3 ? 2 : 0) {
    setPlaying(false); setUtility(null); setReading(index === 0); setActive(index); setPhase('draft'); setSourceIndex(source);
    setView(messages[source].outgoing ? 'Tracked' : 'Inbox'); setFolder('Recent mail'); setQuery('');
  }
  function changeView(value) {
    selectStep(0, value === 'Tracked' ? 2 : 0);
    setReading(false); setView(value); setSnippetFilter(null); if (value === 'Sent') setFolder('Sent mail');
  }
  function changeFolder(value) {
    changeView(value === 'Sent mail' ? 'Sent' : 'Inbox');
    setFolder(value);
    options.current.open = false;
    options.current.querySelector('summary').focus();
  }
  function read(index) {
    setPlaying(false); setUtility(null); setReading(true); setActive(0); setPhase('draft'); setSourceIndex(index);
  }
  function closeDetail() {
    setPlaying(false); setUtility(null); setReading(false); setActive(0); setPhase('draft');
  }
  function restart() {
    setActive(0); setPhase('draft'); setSourceIndex(0); setDrafts({}); setReplyStyle('warm'); setLeadSize(20);
    setView('Inbox'); setFolder('Recent mail'); setQuery(''); setReading(false); setUtility(null); setSnippetFilter(null); setComposeSnippet(null); setSnippets(initialSnippets);
    if (options.current) options.current.open = false;
    setPlaying(!reducedMotion);
  }

  return <div ref={replay} role="region" className="workflow-replay relative mx-auto w-full max-w-[40rem]" aria-label="Meza mailbox">
    <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-[#ffdfc7] blur-3xl" />
    <div data-detail-open={detailOpen || undefined} data-view={query.trim() ? 'Search' : view} onFocusCapture={() => setPlaying(false)} className="product-workflow-demo relative overflow-hidden rounded-[1.5rem] border border-[#e6d4c8] bg-white shadow-[0_24px_70px_rgba(104,56,29,0.14)]">
      {utility === 'classic' ? <ClassicInbox onBack={closeDetail} /> : <>
      <div className="flex min-h-11 flex-wrap items-center gap-2 border-b border-[#e9e3dd] px-3 py-2 sm:px-4">
        <img src="/manifest-icon-48.maskable.png" alt="" width="21" height="21" /><strong className="text-xs text-[#302822]">Venmail</strong><span className="border-l border-[#d9d0c8] pl-2 text-[11px] font-medium text-[#665c55]">Meza</span>
        <span className="replay-account ml-auto text-[10px] text-[#756b62]">you@yourdomain.com</span>
        <button type="button" onClick={() => { setPlaying(false); setUtility('classic'); }} className="hidden min-h-8 text-[10px] font-semibold text-[#665c55] sm:inline-flex">Classic inbox</button>
        <button type="button" onClick={() => { setPlaying(false); setComposeSnippet(null); setUtility('compose'); }} className="replay-compose inline-flex min-h-8 items-center gap-1 px-2.5 text-[10px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a34127]"><Plus size={12} aria-hidden="true" />New mail</button>
        <details ref={options} className="relative" onToggle={event => { if (event.currentTarget.open) setPlaying(false); }} onKeyDown={event => { if (event.key === 'Escape' && options.current.open) { options.current.open = false; options.current.querySelector('summary').focus(); } }}>
          <summary data-showcase-action aria-label="Mailbox options" className="flex h-8 w-8 cursor-pointer list-none items-center justify-center border border-[#e3dcd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]"><Menu size={14} aria-hidden="true" /></summary>
          <div className="absolute right-0 z-10 mt-1 w-32 border border-[#e3dcd4] bg-white p-1 shadow-sm">{['Unread mail', 'Sent mail'].map(item => <button key={item} type="button" onClick={() => changeFolder(item)} className="block min-h-8 w-full px-2 text-left text-[11px] text-[#443a32] hover:bg-[#fff4ed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]">{item}</button>)}<button type="button" onClick={() => { setPlaying(false); options.current.open = false; setUtility('classic'); }} className="block min-h-8 w-full px-2 text-left text-[11px] text-[#443a32]">Classic inbox</button></div>
        </details>
      </div>
      <div className="replay-mailbox-heading px-3 pt-3 sm:px-4">
        <div className="flex items-center justify-between gap-2"><h3 className="text-xl font-semibold tracking-tight text-[#27221f]">Inbox</h3><label className="flex min-h-8 min-w-0 max-w-[58%] items-center gap-1.5 border border-[#e3dcd4] px-2 text-[#6e635b]"><Search size={13} className="shrink-0" aria-hidden="true" /><input type="search" aria-label="Search mail and files" placeholder="Search mail and files" value={query} onFocus={() => setPlaying(false)} onChange={event => setQuery(event.target.value)} className="min-w-0 w-full bg-transparent py-1 text-[10px] text-[#443a32] placeholder:text-[#74685e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]" /></label></div>
        <div role="group" aria-label="Mailbox views" className="mt-2 flex gap-4 overflow-x-auto border-b border-[#e4dcd5]">
          {mailboxViews.map(item => <button key={item} type="button" aria-pressed={view === item} onClick={() => changeView(item)} className={`min-h-8 shrink-0 border-b-2 text-[11px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127] ${view === item ? 'border-[#a34127] text-[#a34127]' : 'border-transparent text-[#766b62]'}`}>{item}</button>)}
        </div>
      </div>
      <div className="replay-mail-panes">
        {view === 'Snippets' && !query.trim() ? <SnippetList items={snippets} onCreate={item => setSnippets(current => [item, ...current])} onUse={item => { setPlaying(false); setComposeSnippet(item); setUtility('compose'); }} onSent={item => { setPlaying(false); setSnippetFilter(item); setView('Sent'); setFolder('Sent mail'); }} /> : <MailList view={view} folder={folder} query={query} sourceIndex={reading && !utility ? sourceIndex : null} onRead={read} snippetFilter={snippetFilter} onClearSnippet={() => changeView('Snippets')} />}
        <div className="replay-mail-panel">
          {detailOpen && !utility && <button type="button" onClick={closeDetail} className="replay-back min-h-9 items-center gap-1 px-4 text-[11px] font-semibold text-[#a34127] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a34127]"><ArrowLeft size={13} aria-hidden="true" />Back to mail</button>}
          {utility === 'calendar' ? <SampleCalendar onClose={closeDetail} /> : utility === 'compose' ? <NewMessage onClose={closeDetail} snippet={composeSnippet} /> :
          step.id === 'incoming' && !reading ? <Priorities onRead={read} onSelect={selectStep} onCalendar={() => { setPlaying(false); setUtility('calendar'); }} animate={playing && visible && !reducedMotion} /> :
          <AssistantPanel step={step} phase={phase} sourceIndex={sourceIndex} onSelect={selectStep} replyStyle={replyStyle} onReplyStyle={value => { setPlaying(false); setReplyStyle(value); }} onCompose={() => { setPlaying(false); setPhase('compose'); }} onEdit={() => { setPlaying(false); setPhase('draft'); }} onSend={() => { setPlaying(false); setPhase('sending'); }} draft={draft} suggestion={defaultDraft} leadSize={leadSize} onLeadSize={size => { setPlaying(false); setLeadSize(size); }} onDraft={value => { setPlaying(false); setDrafts(current => ({ ...current, [draftKey]: value })); }} />}</div>
      </div>
      </>}
    </div>
    <div className="relative mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Workflow replay steps">
      {workflowSteps.map((item, index) => <button key={item.id} type="button" aria-pressed={active === index} onClick={() => selectStep(index)} className={`min-h-11 border px-3 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 ${active === index ? 'border-[#bc4b27] bg-[#fff0e4] text-[#a43818]' : 'border-[#eadbd0] bg-white text-[#79675b] hover:border-[#cf9c80]'}`}>{item.title}</button>)}
      <button type="button" aria-label={playing && !reducedMotion ? 'Pause workflow replay' : 'Play workflow replay'} onClick={() => { if (reducedMotion) return; setUtility(null); setQuery(''); setPlaying(value => !value); }} disabled={reducedMotion} className="ml-auto flex min-h-11 min-w-11 items-center justify-center border border-[#eadbd0] bg-white text-[#8f5d46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 disabled:opacity-50">{playing && !reducedMotion ? <Pause size={15} /> : <Play size={15} />}</button>
      <button type="button" aria-label="Restart workflow replay" onClick={restart} className="flex min-h-11 min-w-11 items-center justify-center border border-[#eadbd0] bg-white text-[#8f5d46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"><RotateCcw size={15} /></button>
    </div>
    <p className="sr-only" aria-live="polite">{step.title}</p>
    <style jsx>{`@media (prefers-reduced-motion: no-preference) { :global(.replay-panel-enter) { animation: replay-arrive 520ms cubic-bezier(.22,1,.36,1) both; } :global(.replay-success) { animation: replay-success 480ms cubic-bezier(.2,.8,.2,1) both; } :global(.meza-breathe) { animation: meza-breathe 4s ease-in-out infinite; } @keyframes replay-arrive { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes replay-success { from { opacity: 0; transform: scale(.98); } to { opacity: 1; transform: scale(1); } } @keyframes meza-breathe { 50% { transform: translateY(-2px) rotate(2deg); } } }`}</style>
  </div>;
}

