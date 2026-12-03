import { useState } from 'react';
import { getContactMailtoHref } from '@/config/contact';
import { trackConversion } from '@/utils/trackConversion';

export default function WorkspaceFollowUp() {
  const [email, setEmail] = useState('');
  function request(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    trackConversion('workspace_follow_up_request');
    window.location.href = getContactMailtoHref({ subject: 'Venmail workspace follow-up', body: `Please contact me about Venmail at ${email}.` });
  }
  return <form onSubmit={request} className="mt-6 max-w-xl rounded-xl border border-[#eadfd7] bg-white p-5">
    <h3 className="text-lg font-semibold">Want a follow-up?</h3>
    <label htmlFor="workspace-contact-email" className="mt-3 block text-sm font-medium">Email address</label>
    <input id="workspace-contact-email" type="email" required value={email} onChange={event => setEmail(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
    <p className="mt-2 text-xs text-slate-600">Opens your email app; send the request when you’re ready.</p>
    <button type="submit" className="mt-3 min-h-10 rounded-lg border border-slate-300 px-4 text-sm font-semibold">Open email request</button>
  </form>;
}
