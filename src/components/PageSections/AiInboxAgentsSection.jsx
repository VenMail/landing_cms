import Image from 'next/image';
import { trackCTAClick } from '@/utils/trackConversion';

const AiInboxAgentsSection = () => (
  <section
    id="ai-inbox-agents"
    aria-labelledby="ai-inbox-agents-title"
    className="scroll-mt-24 border-t border-[#dadce0] bg-[#f8f9fa] px-4 py-16 sm:px-6 md:py-24"
  >
    <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
      <div>
        <p className="text-sm font-semibold text-orange-800">AI Agents</p>
        <h2
          id="ai-inbox-agents-title"
          className="mt-3 text-4xl font-semibold leading-[1.15] tracking-[-0.025em]"
        >
          Your agent's inbox, on Telegram
        </h2>
        <p className="mt-5 text-lg leading-[1.65] text-[#5f6368]">
          Connect a dedicated Venmail inbox to an AI agent.
        </p>

        <dl className="mt-8 border-y border-[#dadce0] text-sm">
          <div className="flex items-center justify-between gap-6 py-4">
            <dt className="font-semibold text-[#202124]">Telegram</dt>
            <dd className="font-semibold text-[#5f6368]">Available</dd>
          </div>
          <div className="flex items-center justify-between gap-6 border-t border-[#dadce0] py-4">
            <dt className="font-semibold text-[#202124]">WhatsApp</dt>
            <dd className="font-semibold text-[#5f6368]">Coming soon</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="/ai-inbox-agents"
            onClick={() => trackCTAClick('homepage_ai_agents_details', 'ai_inbox_agents', 'homepage_mail_first')}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-orange-700 px-6 text-base font-semibold text-white transition-colors hover:bg-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-700 focus:ring-offset-2 focus:ring-offset-[#f8f9fa]"
          >
            Explore AI Agents
          </a>
          <a
            href="https://m.venmail.io/register?type=business&plan=business&business_plan=business"
            onClick={() => trackCTAClick('homepage_ai_agents_register', 'ai_inbox_agents', 'homepage_mail_first')}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#202124] px-6 text-base font-semibold text-[#202124] transition-colors hover:bg-[#202124] hover:text-white focus:outline-none focus:ring-2 focus:ring-orange-700 focus:ring-offset-2 focus:ring-offset-[#f8f9fa]"
          >
            Create your account
          </a>
        </div>
        <p className="mt-4 text-sm leading-6 text-[#5f6368]">
          Administrator access is required to manage agents.
        </p>
      </div>

      <figure className="mx-auto w-full min-w-0 max-w-[460px] overflow-hidden rounded-2xl border border-[#eadfd7] bg-[#f5e9e3] shadow-sm">
        <div className="relative aspect-[0.73] overflow-hidden">
        <Image
          src="/images/telegram-agent-signing-terms.png"
          width={1207}
          height={1303}
          loading="lazy"
          sizes="(max-width: 492px) calc(150vw - 48px), 690px"
          alt="Example Telegram conversation: an agent collects and confirms terms for e@venmail.io, then offers a draft for preview and sending for signature"
          className="absolute left-1/2 top-1/2 block h-auto w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
        </div>
        <figcaption className="flex items-center justify-between gap-4 border-t border-[#eadfd7] bg-white px-5 py-4 text-sm">
          <span className="font-semibold text-[#202124]">Signing request</span>
          <span className="text-[#5f6368]">Ready</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default AiInboxAgentsSection;
