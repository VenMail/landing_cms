import { useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, Inbox, PanelLeft, RotateCcw, Sparkles, UserRound, Users } from 'lucide-react';
import { queueCases, supportCases, updateCase } from './sharedInboxCases.mjs';
import s from './SharedInboxScene.module.css';

const team = [
  { name: 'Maya Chen', email: 'maya@riverbank.example', initials: 'MC' },
  { name: 'Noah Brown', email: 'noah@riverbank.example', initials: 'NB' },
];
const ownerFilters = [['all', 'Mine and unclaimed'], ['unclaimed', 'Unclaimed'], ['mine', 'Mine']];

function Directory({ open, onSelect, id }) {
  return <aside id={id} aria-label="Shared inbox directory" className={s.directory} data-open={open}>
    <h4>Shared inboxes</h4>
    <button type="button" className={s.activeInbox} aria-current="true" onClick={onSelect}>
      <span className={s.initials} aria-hidden="true">SU</span><span><strong>Support</strong><small>support@riverbank.example</small></span>
    </button>
    <h4 className={s.teamHeading}><Users size={14} aria-hidden="true" />Team</h4>
    {team.map(person => <div className={s.member} key={person.email}>
      <span className={s.initials} aria-hidden="true">{person.initials}</span><span><strong>{person.name}</strong><small>{person.email}</small></span>
    </div>)}
  </aside>;
}

function Thread({ item, cases, onOpen, onBack, headingRef }) {
  const [history, setHistory] = useState(false);
  const [summaryRevision, setSummaryRevision] = useState(0);
  const historyId = useId();
  const open = queueCases(cases, 'all').length;
  const ratings = cases.flatMap(row => row.rating ? [row.rating] : []).sort((a, b) => b.ratedAt.localeCompare(a.ratedAt));
  const latest = ratings[0];
  const date = latest && new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(latest.ratedAt));
  return <section className={s.thread} aria-label="Conversation">
    <button type="button" className={s.back} onClick={onBack}><ArrowLeft size={15} />Back to inbox</button>
    <header className={s.threadHead}>
      <div className={s.line}><h3 tabIndex={-1} ref={headingRef}>{item.subject}</h3><span className={s.status}>{item.status}</span></div>
      <div className={s.sender}><span className={s.avatar}><UserRound size={19} aria-hidden="true" /></span><span><strong>Jordan Lee</strong><small>jordan@northstar.example</small></span></div>
      <div className={s.meta}><button type="button" aria-controls={historyId} aria-expanded={history} onClick={() => setHistory(opened => !opened)}>
        <Clock3 size={13} aria-hidden="true" />{open} open · {cases.length - open} closed<ChevronDown size={13} aria-hidden="true" />
      </button><span>{latest ? <>Last rating {latest.score}/5 · {date}</> : 'No ratings yet'}</span></div>
      <div id={historyId} hidden={!history} className={s.history}>
        <div className={s.line}><h4>Recent cases</h4><small>{ratings.length} customer ratings</small></div>
        <ul>{cases.filter(row => row.id !== item.id).map(item => <li key={item.id}>
          <button type="button" onClick={() => onOpen(item.id)}>{item.subject}</button>
          <small>{item.status} · {item.date}{item.rating && <span> · Rated {item.rating.score}/5</span>}</small>
        </li>)}</ul>
      </div>
    </header>
    <div className={s.threadBody}>
      {summaryRevision ? <section aria-label="AI Summary" className={s.summary}>
        <div className={s.line}><h4><Sparkles size={14} aria-hidden="true" />AI Summary</h4>
          <button type="button" onClick={() => setSummaryRevision(revision => revision + 1)}><RotateCcw size={13} aria-hidden="true" />Refresh</button></div>
        <p role="status" key={summaryRevision}>{item.summary}{summaryRevision > 1 && <span className="sr-only"> Summary refreshed.</span>}</p>
      </section> : <button type="button" className={s.summarize} onClick={() => setSummaryRevision(1)}><Sparkles size={15} aria-hidden="true" />Summarize</button>}
      <article className={s.message}>
        <div className={s.line}><strong>Jordan Lee</strong><small>{item.date}</small></div>
        <p>{item.message}</p>
      </article>
    </div>
  </section>;
}

export function SharedInboxScene() {
  const [cases, setCases] = useState(supportCases);
  const [owner, setOwner] = useState('all');
  const [triage, setTriage] = useState(true);
  const [selected, setSelected] = useState('delivery');
  const [conversationOpen, setConversationOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [session, setSession] = useState(0);
  const headingRef = useRef(null);
  const queueRef = useRef(null);
  const directoryId = useId();
  const current = cases.find(item => item.id === selected);
  const visibleCases = triage ? queueCases(cases, owner) : cases;

  function openCase(id) {
    setSelected(id); setConversationOpen(true); setDirectoryOpen(false); setMessage('');
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }
  function backToInbox() {
    setDirectoryOpen(false); setConversationOpen(false); setMessage('');
    requestAnimationFrame(() => queueRef.current?.focus({ preventScroll: true }));
  }
  function changeCase(id, action) {
    setCases(rows => updateCase(rows, id, action));
    setMessage(action === 'claim' ? 'Assigned to you.' : 'Conversation resolved.');
  }
  function restart() {
    setCases(supportCases); setOwner('all'); setTriage(true); setSelected('delivery');
    setConversationOpen(false); setDirectoryOpen(false); setMessage(''); setSession(value => value + 1);
  }
  return <figure aria-label="Shared inbox workspace" className={s.frame}>
    <figcaption><span><Inbox size={16} aria-hidden="true" />Sample support inbox</span>
      <button type="button" aria-label="Restart shared inbox demo" onClick={restart}><RotateCcw size={15} aria-hidden="true" /></button>
    </figcaption>
    <div className={s.workspace} data-conversation-open={conversationOpen}>
      <button type="button" className={s.directoryToggle} aria-expanded={directoryOpen} aria-controls={directoryId} onClick={() => setDirectoryOpen(open => !open)}>
        <PanelLeft size={15} aria-hidden="true" />Shared inboxes
      </button>
      <Directory open={directoryOpen} id={directoryId} onSelect={backToInbox} />
      <section className={s.queue} aria-label="Support inbox">
        <header><h3 ref={queueRef} tabIndex={-1}>Support</h3><small>support@riverbank.example</small></header>
        <div className={s.tabs} role="group" aria-label="Inbox views">{['Team triage', 'All conversations'].map((label, index) =>
          <button type="button" key={label} aria-pressed={triage === (index === 0)} onClick={() => { setTriage(index === 0); setMessage(''); }}>{label}</button>)}</div>
        {triage && <div className={s.filters} role="group" aria-label="Queue owner">{ownerFilters.map(([key, label]) =>
          <button type="button" key={key} aria-pressed={owner === key} onClick={() => { setOwner(key); setMessage(''); }}>{label}</button>)}</div>}
        {message && <p role="status" className={s.notice}>{message}</p>}
        {!visibleCases.length && <p className={s.empty}>{owner === 'unclaimed' ? 'No unclaimed conversations' : owner === 'mine' ? 'No conversations assigned to you' : 'No open conversations in this queue'}</p>}
        {visibleCases.map(row => <article key={row.id} className={s.case} data-selected={row.id === selected}>
          <button type="button" className={s.subject} onClick={() => openCase(row.id)}>{row.subject}<ArrowRight size={13} aria-hidden="true" /></button>
          <small><UserRound size={13} aria-hidden="true" />{row.mine ? 'Assigned to you' : 'No owner'}{!triage && <> · {row.status}</>}</small>
          {triage && <div className={s.actions}>
            {!row.mine && <button type="button" aria-label={'Claim ' + row.subject} onClick={() => changeCase(row.id, 'claim')}>Claim<ArrowRight size={13} aria-hidden="true" /></button>}
            <button type="button" aria-label={'Resolve ' + row.subject} onClick={() => changeCase(row.id, 'resolve')}><Check size={14} aria-hidden="true" />Resolve</button>
          </div>}
        </article>)}
      </section>
      <Thread key={session + '-' + selected} cases={cases} item={current} onOpen={openCase} onBack={backToInbox} headingRef={headingRef} />
    </div>
  </figure>;
}
