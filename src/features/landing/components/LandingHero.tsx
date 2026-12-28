import { Fireworks } from '@/features/landing/components/NewYearOffer'
import { LIVE_CHANNELS, PLAY_STORE_URL } from '@/features/landing/constants'
import {
  MetaTechProviderBadge,
  PhoneMockup,
  PhoneScreenImage,
  PlayStoreButton,
  SparkleIcon,
} from '@/shared/ui/brand-ui'

function FloatingChip({
  className,
  children,
  delay = '0s',
}: {
  readonly className: string
  readonly children: React.ReactNode
  readonly delay?: string
}) {
  return (
    <div
      className={`glass-strong animate-float-gentle absolute z-30 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-medium text-on-dark shadow-card md:flex ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  )
}

export function LandingHero() {
  return (
    <>
      <section className="relative overflow-hidden pt-38 sm:pt-42">
        {/* atmosphere */}
        <div className="bg-grid-dark mask-fade-grid pointer-events-none absolute inset-0" aria-hidden />
        <div
          className="animate-aurora pointer-events-none absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-glow-mint/20 blur-[130px]"
          aria-hidden
        />
        <div
          className="animate-aurora pointer-events-none absolute -top-24 right-[4%] h-[30rem] w-[30rem] rounded-full bg-glow-violet/20 blur-[130px]"
          style={{ animationDelay: '-8s' }}
          aria-hidden
        />

        <Fireworks />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <MetaTechProviderBadge />

            <h1 className="mt-6 text-[2.2rem] leading-[1.04] min-[400px]:text-[2.5rem] font-semibold tracking-[-0.045em] text-ink sm:text-7xl lg:text-[5rem]">
              Every customer chat.
              <br />
              <span className="text-accent-gradient">One Inbox.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-xl sm:leading-relaxed">
              Responza brings WhatsApp Business and Instagram into one app. It drafts replies, translates
              messages and summarises conversations for your customer chats.
            </p>

            <div className="mt-5">
              <PlayStoreButton href={PLAY_STORE_URL} />
            </div>

            <div className="mt-8 flex w-full max-w-md flex-col items-center gap-4">
              <p className="text-[11px] font-medium tracking-[0.16em] text-ink-faint uppercase">Two integrations, one inbox</p>
              <ul className="flex flex-wrap items-center justify-center gap-2" aria-label="Integrations">
                {LIVE_CHANNELS.map((channel) => (
                  <li key={channel.platform}>
                    <span className="card-surface flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-1.5 shadow-soft">
                      <img
                        src={channel.logo}
                        alt=""
                        width={28}
                        height={28}
                        className="h-7 w-7 rounded-full bg-white object-contain p-0.5 ring-1 ring-border"
                        aria-hidden
                      />
                      <span className="text-sm font-medium text-on-dark">{channel.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* phone fan */}
        <div className="relative mx-auto mt-12 max-w-6xl sm:mt-14">
          <div
            className="pointer-events-none absolute top-[6%] left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-glow-mint/15 blur-[110px] sm:h-[40rem] sm:w-[40rem]"
            aria-hidden
          />
          <div className="mask-fade-b relative mx-auto h-[420px] sm:h-[560px] lg:h-[620px]">
            {/* left */}
            <div
              className="absolute top-[12%] left-1/2 z-10 hidden w-[200px] sm:block md:w-[230px] lg:w-[260px]"
              style={{ transform: 'translateX(calc(-50% - 245px)) rotate(-8deg)' }}
            >
              <PhoneMockup glow="rgb(164 147 255 / 0.35)" className="animate-float-slow">
                <PhoneScreenImage src="/mockups/app-draft.webp" alt="Responza AI draft reply in a WhatsApp chat" />
              </PhoneMockup>
            </div>
            {/* right */}
            <div
              className="absolute top-[12%] left-1/2 z-10 hidden w-[200px] sm:block md:w-[230px] lg:w-[260px]"
              style={{ transform: 'translateX(calc(-50% + 245px)) rotate(8deg)' }}
            >
              <PhoneMockup glow="rgb(98 200 255 / 0.3)" className="animate-float-slow">
                <PhoneScreenImage src="/mockups/app-summary.webp" alt="Responza conversation summary" />
              </PhoneMockup>
            </div>
            {/* center */}
            <div className="absolute top-4 left-1/2 z-20 w-[250px] -translate-x-1/2 sm:w-[290px] lg:w-[320px]">
              <PhoneMockup glow="rgb(52 224 161 / 0.38)" className="animate-float-gentle">
                <PhoneScreenImage
                  src="/mockups/app-inbox.webp"
                  alt="Responza inbox with WhatsApp and Instagram conversations"
                  priority
                />
              </PhoneMockup>
            </div>

            <FloatingChip className="top-[20%] left-[1%] lg:left-[3%]" delay="-1s">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-violet/20 text-accent-violet">
                <SparkleIcon className="h-3.5 w-3.5" />
              </span>
              <span>
                AI draft ready
                <span className="block text-[10px] font-normal text-on-dark-muted">Review, edit, send</span>
              </span>
            </FloatingChip>
            <FloatingChip className="top-[42%] right-[1%] lg:right-[3%]" delay="-3s">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-warm/20 text-[13px] text-accent-warm">
                अ
              </span>
              <span>
                Translated to Hindi
                <span className="block text-[10px] font-normal text-on-dark-muted">One tap, in the chat</span>
              </span>
            </FloatingChip>
            <FloatingChip className="top-[64%] left-[3%] lg:left-[6%]" delay="-5s">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-accent">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>
                Chat summarised
                <span className="block text-[10px] font-normal text-on-dark-muted">Caught up in seconds</span>
              </span>
            </FloatingChip>
          </div>
        </div>
      </section>
    </>
  )
}
