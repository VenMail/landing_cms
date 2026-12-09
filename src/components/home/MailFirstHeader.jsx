import { useRef } from 'react';
import { useLocale } from './homeLocale.mjs';
import { businessSignupUrl, SIGNUP_ORIGIN } from '@/config/pricing.mjs';
import { trackCTAClick } from '@/utils/trackConversion';
import { closeDetailsMenu } from './mobileMenuState.mjs';
import { Mail, Sparkles, Inbox, CalendarDays, Video, Send, FileSignature, Cloud, Smartphone, Users, Clock, Zap, BriefcaseBusiness, Headphones, Building2, ShieldCheck, RefreshCw, Handshake, MessageSquare, Code2, Braces, Link2, BookOpen, CircleHelp, FileText } from 'lucide-react';

const groups = [
  { label: 'Product', links: [['Business email', '/product/mail', Mail, 'Email on your domain'], ['AI assistant', '/ai-inbox-agents', Sparkles, 'Mail and actions'], ['Team inbox', '/#team-inbox', Inbox, 'Shared conversations'], ['Calendar & appointments', '/product/calendar', CalendarDays, 'Events and scheduling'], ['Meetings', '/product/meeting', Video, 'Video meetings'], ['Contacts', '/product/contacts', Users, 'People and prospects'], ['Booking', '/product/booking', Clock, 'Appointment booking'], ['Email automation', '/email-automation', Zap, 'Automated workflows'], ['Email-to-action', '/product/email-to-action', MessageSquare, 'Tasks from email'], ['Campaigns & prospects', '/solutions/marketing', Send, 'Outreach and follow-ups'], ['Documents & signatures', '/product/documents-signatures', FileSignature, 'Documents and e-signatures'], ['Office · Venia Cloud', 'https://venia.cloud', Cloud, 'Documents, sheets and forms'], ['Mobile apps', '/#mobile-apps', Smartphone, 'Mail on the move']] },
  { label: 'Solutions', links: [['Small businesses', '/solutions', BriefcaseBusiness], ['Sales & marketing', '/solutions/marketing', Send], ['Support & operations', '/#team-inbox', Headphones], ['Professional services', '/solutions', Users], ['Hosting providers & resellers', '/resources/partner', Handshake]] },
  { label: 'Enterprise', links: [['Enterprise email', '/enterprise', Building2], ['Security & trust', '/trust', ShieldCheck], ['Migration', '/migration', RefreshCw], ['White label', '/resources/partner', Handshake], ['Contact sales', '/contact-us', MessageSquare]] },
  { label: 'Developers', links: [['Agent API', '/developers', Sparkles], ['Platform API', 'https://m.venmail.io/platform/api/docs', Code2], ['Email API & SMTP', '/developers', Braces], ['Integrations', '/integrations', Link2], ['Documentation', '/developers', BookOpen]] },
  { label: 'Resources', links: [['Help center', '/resources/help', CircleHelp], ['FAQs', '/resources/faqs', MessageSquare], ['Partnerships', '/resources/partner', Handshake], ['Terms of service', '/resources/terms-of-service', FileText], ['Privacy policy', '/resources/privacy-policy', ShieldCheck], ['AI principles', '/resources/ai-principles', Sparkles]] },
];

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700';
export default function MailFirstHeader() {
  const { locale, setLocale, copy } = useLocale();
  const mobileMenuRef = useRef(null);
  const closeOnEscape = (event) => {
    if (event.key !== 'Escape') return;
    const openMenu = event.target.closest('details[open]');
    if (!openMenu) return;
    openMenu.open = false;
    openMenu.querySelector(':scope > summary')?.focus();
    event.preventDefault();
  };
  const languageControl = <label className="relative inline-flex h-11 items-center rounded-lg border border-[#eadfd7] bg-white text-[#5f6368]"><span className="sr-only">{copy.marketLabel}</span><select aria-label={copy.marketLabel} value={locale} onChange={event => setLocale(event.target.value)} className="h-11 w-[4.6rem] cursor-pointer rounded-lg bg-transparent pl-2 pr-1 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700"><option value="en">EN</option><option value="en-IN">EN-IN</option><option value="hi-IN">हिन्दी</option><option value="pt-BR">PT-BR</option></select></label>;
  return <header className="sticky top-0 z-50 border-b border-[#eadfd7] bg-white/95 backdrop-blur">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-[#202124] focus:ring-2 focus:ring-orange-700">Skip to content</a>
    <nav aria-label="Primary" onKeyDown={closeOnEscape} className="relative mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
      <a href="/" className={`flex h-11 items-center rounded-lg ${focus}`}><span className="sr-only">Venmail home</span><img src="/logo-text.png" alt="" className="w-24 sm:w-36" /></a>
      <div className="hidden items-center gap-4 lg:flex">
        {groups.map(group => <details key={group.label} className="group static" name="desktop-navigation"><summary className={`flex h-11 cursor-pointer list-none items-center gap-1 text-sm font-medium text-[#5f6368] hover:text-[#202124] ${focus}`}>{group.label}<span aria-hidden="true" className="text-xs transition-transform group-open:rotate-180">⌄</span></summary><div className="absolute left-4 right-4 top-full max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-[#eadfd7] bg-white p-4 shadow-xl"><div className="grid grid-cols-3 gap-1">{group.links.map(([label,href,Icon,description]) => <a key={`${label}-${href}`} href={href} className={`flex min-h-14 items-center gap-3 rounded-xl px-3 py-2 text-sm text-[#302620] hover:bg-[#fff4eb] ${focus}`}><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff3e9] text-[#b9441f]"><Icon aria-hidden="true" className="h-4 w-4" /></span><span><span className="block font-semibold">{label}</span>{description && <span className="mt-0.5 block text-xs text-[#76665c]">{description}</span>}</span></a>)}</div></div></details>)}
        <a href="/pricing" className={`flex h-11 items-center text-sm font-medium text-[#5f6368] hover:text-[#202124] ${focus}`}>Pricing</a>
      </div>
      <div className="hidden items-center gap-3 sm:flex"><a href={`${SIGNUP_ORIGIN}/login`} className={`flex h-11 items-center px-2 text-sm font-medium text-[#5f6368] ${focus}`}>Sign in</a><a href={businessSignupUrl('business')} onClick={() => trackCTAClick('homepage_header', 'mail_first', 'homepage_mail_first')} className={`inline-flex h-11 items-center justify-center rounded-lg bg-[#bf452b] px-5 text-sm font-semibold text-white hover:bg-[#802e1d] ${focus}`}>Get started</a></div>
      <a href={businessSignupUrl('business')} onClick={() => trackCTAClick('homepage_mobile_header', 'mail_first', 'homepage_mail_first')} className={`inline-flex h-11 items-center justify-center whitespace-nowrap rounded-lg bg-[#bf452b] px-3 text-sm font-semibold text-white hover:bg-[#802e1d] sm:hidden ${focus}`}>Get started</a>
      <div className="hidden sm:block">{languageControl}</div>
      <details ref={mobileMenuRef} className="relative lg:hidden"><summary className={`flex h-11 cursor-pointer list-none items-center rounded-lg border border-[#dadce0] px-3 text-sm font-medium text-[#202124] ${focus}`}>Menu</summary><div className="absolute right-0 mt-2 max-h-[calc(100vh-6rem)] w-[min(19rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-[#eadfd7] bg-white p-3 shadow-xl">
        {languageControl && <div className="px-3 py-2 sm:hidden">{languageControl}</div>}
        {groups.map(group => <details key={group.label} className="border-b border-[#f2e8e1]"><summary className={`cursor-pointer list-none px-3 py-3 text-sm font-semibold text-[#302620] ${focus}`}>{group.label} <span aria-hidden="true">⌄</span></summary><div className="pb-2">{group.links.map(([label,href]) => <a key={`${label}-${href}`} href={href} onClick={() => closeDetailsMenu(mobileMenuRef.current)} className={`flex min-h-10 items-center px-4 text-sm text-[#5f6368] hover:bg-[#fff4eb] ${focus}`}>{label}</a>)}</div></details>)}
        <a href="/pricing" onClick={() => closeDetailsMenu(mobileMenuRef.current)} className={`flex min-h-11 items-center px-3 text-sm font-semibold ${focus}`}>Pricing</a><a href={`${SIGNUP_ORIGIN}/login`} onClick={() => closeDetailsMenu(mobileMenuRef.current)} className={`flex min-h-11 items-center px-3 text-sm font-medium text-[#5f6368] ${focus}`}>Sign in</a>
      </div></details>
    </nav>
  </header>;
}
