import { LIVE_CHANNELS, ROADMAP_CHANNELS } from '@/features/landing/constants'
import { Reveal, SectionHeading } from '@/shared/ui/brand-ui'

type Channel = {
  readonly platform: string
  readonly label: string
  readonly logo: string
  readonly kind: string
}

function ChannelRow({ channel, live }: { readonly channel: Channel; readonly live: boolean }) {
  return (
    <li className="flex items-center gap-3.5 rounded-xl px-3 py-3 transition-colors hover:bg-ink/[0.03]">
      <img
        src={channel.logo}
        alt=""
        width={40}
        height={40}
        loading="lazy"
        className="h-10 w-10 shrink-0 rounded-[10px] bg-white object-contain p-1.5 ring-1 ring-border"
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium text-ink">{channel.label}</p>
        <p className="mt-0.5 truncate text-xs text-ink-faint">{channel.kind}</p>
      </div>
      {live ? (
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          Live
        </span>
      ) : (
        <span className="shrink-0 rounded-md border border-border-dark px-2 py-1 text-xs text-ink-muted">
          Coming soon
        </span>
      )}
    </li>
  )
}

function GroupLabel({ children }: { readonly children: React.ReactNode }) {
  return <p className="px-3 pt-2 pb-1 text-xs font-medium text-ink-faint">{children}</p>
}

export function LandingComingSoon() {
  return (
    <section id="coming-soon" className="relative scroll-mt-16 border-y border-border-dark bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:px-8">
        <SectionHeading
          align="left"
          badge="Coming soon"
          tone="violet"
          title={
            <>
              Three channels today. <span className="text-accent-gradient">Three more on the way.</span>
            </>
          }
          description="IndiaMART, Tally and Shopify are next on the roadmap, joining WhatsApp Business, Instagram and Gmail in the same inbox."
        />

        <Reveal delay={120}>
          <div className="card-surface rounded-[var(--radius-card-lg)] p-3 shadow-card sm:p-4">
            <GroupLabel>Live now</GroupLabel>
            <ul aria-label="Live integrations">
              {LIVE_CHANNELS.map((channel) => (
                <ChannelRow key={channel.platform} channel={channel} live />
              ))}
            </ul>

            <div className="mx-3 my-2 border-t border-border-dark" aria-hidden />

            <GroupLabel>Next up</GroupLabel>
            <ul aria-label="Upcoming integrations">
              {ROADMAP_CHANNELS.map((channel) => (
                <ChannelRow key={channel.platform} channel={channel} live={false} />
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
