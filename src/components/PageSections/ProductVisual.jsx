import { BarChart3, CalendarDays, Check, CircleUserRound, FileText, Inbox, Mail, MessageSquare, Search, Sparkles, Users, Video } from 'lucide-react';

// Illustrations use fictional data and are not screenshots of customer accounts.
function sceneFor(image = '') {
  const key = image.toLowerCase();
  if (/meeting/.test(key) && !/schedul/.test(key)) return 'meeting';
  if (/calendar|booking|schedul/.test(key)) return 'calendar';
  if (/contact|agent-full/.test(key)) return 'contacts';
  if (/metric|track|sent-panel/.test(key)) return 'insights';
  if (/task|label|sort/.test(key)) return 'tasks';
  return 'mail';
}

const scenes = {
  calendar: { icon: CalendarDays, eyebrow: 'Calendar', heading: 'Plan a conversation', rows: [['Tuesday', '10:00 AM'], ['Wednesday', '2:30 PM'], ['Thursday', '11:00 AM']] },
  contacts: { icon: Users, eyebrow: 'Contacts', heading: 'People and conversations', rows: [['Jordan Lee', 'Northstar Studio'], ['Maya Chen', 'Riverbank Design'], ['Alex Morgan', 'Oak & Co.']] },
  insights: { icon: BarChart3, eyebrow: 'Sent mail', heading: 'Follow the conversation', rows: [['Partnership proposal', 'Sent'], ['Project update', 'Delivered'], ['Next steps', 'Reply received']] },
  tasks: { icon: FileText, eyebrow: 'Your work', heading: 'From conversation to action', rows: [['Review the proposal', 'Today'], ['Confirm the details', 'Tomorrow'], ['Share an update', 'This week']] },
  mail: { icon: Inbox, eyebrow: 'Business email', heading: 'Your inbox', rows: [['Jordan Lee', 'Partnership proposal'], ['Maya Chen', 'A quick update'], ['Northstar Studio', 'Next steps']] },
};

export default function ProductVisual({ image = '', title }) {
  const kind = sceneFor(image);
  if (kind === 'meeting') {
    return <figure aria-label={title || 'Meeting participants'} className="overflow-hidden rounded-2xl border border-[#ead8cb] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#f0e6df] px-4 py-3 text-xs font-semibold text-[#75645a]"><span className="flex items-center gap-2"><Video size={15} aria-hidden="true" /> Meeting</span></div>
      <div className="grid grid-cols-2 gap-3 bg-[#fff9f5] p-4 sm:p-6">{[['JL', 'Jordan'], ['MC', 'Maya']].map(([initials, name]) => <div key={initials} className="flex min-h-32 flex-col items-center justify-center rounded-xl bg-[#eee2d9] text-[#6c4b3b]"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-semibold">{initials}</span><span className="mt-3 text-xs font-medium">{name}</span></div>)}</div>
    </figure>;
  }
  const scene = scenes[kind];
  const Icon = scene.icon;
  return <figure aria-label={title || scene.heading} className="overflow-hidden rounded-2xl border border-[#ead8cb] bg-white shadow-sm">
    <div className="flex items-center justify-between border-b border-[#f0e6df] px-4 py-3 text-xs font-semibold text-[#75645a]"><span className="flex items-center gap-2"><Icon size={15} aria-hidden="true" /> {scene.eyebrow}</span></div>
    <div className="bg-[#fffaf7] p-4 sm:p-6"><div className="mb-4 flex items-center justify-between gap-4"><h4 className="text-sm font-semibold text-[#302620]">{scene.heading}</h4><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff0e7] text-[#b9441f]" aria-hidden="true">{kind === 'contacts' ? <Search size={15} /> : kind === 'tasks' ? <Check size={15} /> : kind === 'mail' ? <Mail size={15} /> : kind === 'insights' ? <MessageSquare size={15} /> : <Sparkles size={15} />}</span></div>
      <div className="overflow-hidden rounded-xl border border-[#ede2db] bg-white">{scene.rows.map(([name, detail]) => <div key={name} className="flex min-h-14 items-center gap-3 border-b border-[#f3ebe5] px-3 py-3 last:border-0"><span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff1e6] text-[#b34b27]">{kind === 'contacts' ? <CircleUserRound size={16} /> : kind === 'calendar' ? <CalendarDays size={15} /> : kind === 'tasks' ? <Check size={15} /> : <Mail size={15} />}</span><div className="min-w-0"><p className="truncate text-xs font-semibold text-[#302620]">{name}</p><p className="mt-1 truncate text-[11px] text-[#786a61]">{detail}</p></div></div>)}</div>
    </div>
  </figure>;
}
