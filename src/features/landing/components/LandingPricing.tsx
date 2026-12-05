import { useEffect, useState } from 'react'
import {
  PLAN_FEATURES,
  PLAY_STORE_URL,
  PRICING_OFFER_ENDS_AT,
  PRICING_PLANS,
} from '@/features/landing/constants'
import { CheckIcon, LandingButton, PlayIcon, Reveal, SectionHeading } from '@/shared/ui/brand-ui'

type BillingPlanInterval = 'monthly' | 'yearly'

type CountdownParts = {
  readonly days: number
  readonly hours: number
  readonly minutes: number
  readonly seconds: number
  readonly expired: boolean
}

function billingIntervalSuffix(interval: BillingPlanInterval): string {
  return interval === 'yearly' ? '/year' : '/month'
}

function conversationQuotaLabel(interval: BillingPlanInterval, limit: number): string {
  const period = interval === 'yearly' ? 'year' : 'month'
  return `${limit.toLocaleString('en-IN')} conversations / ${period}`
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function discountPercent(originalAmount: number, amount: number): number {
  return Math.round(((originalAmount - amount) / originalAmount) * 100)
}

function getCountdownParts(endsAtMs: number, nowMs: number): CountdownParts {
  const remainingMs = Math.max(0, endsAtMs - nowMs)
  const totalSeconds = Math.floor(remainingMs / 1000)

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    expired: remainingMs <= 0,
  }
}

function pad2(value: number): string {
  return value.toString().padStart(2, '0')
}

function useOfferCountdown(endsAtIso: string): CountdownParts {
  const endsAtMs = Date.parse(endsAtIso)
  const [parts, setParts] = useState(() => getCountdownParts(endsAtMs, Date.now()))

  useEffect(() => {
    if (Number.isNaN(endsAtMs)) return

    const tick = () => setParts(getCountdownParts(endsAtMs, Date.now()))
    tick()

    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [endsAtMs])

  return parts
}

function CountdownUnit({ value, label }: { readonly value: string; readonly label: string }) {
  return (
    <div className="flex min-w-[3.25rem] flex-col items-center gap-1.5 sm:min-w-[3.75rem]">
      <span className="flex h-11 w-full items-center justify-center rounded-xl border border-accent-warm/25 bg-accent-warm/10 font-semibold tabular-nums tracking-tight text-ink sm:h-12 sm:text-lg">
        {value}
      </span>
      <span className="text-[10px] font-medium tracking-[0.14em] text-ink-faint uppercase">{label}</span>
    </div>
  )
}

function PricingOfferTimer() {
  const { days, hours, minutes, seconds, expired } = useOfferCountdown(PRICING_OFFER_ENDS_AT)

  return (
    <Reveal delay={80}>
      <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 rounded-[var(--radius-card)] border border-accent-warm/20 bg-accent-warm/[0.06] px-5 py-5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping-ring rounded-full bg-accent-warm" />
            <span className="relative h-2 w-2 rounded-full bg-accent-warm" />
          </span>
          <p className="text-sm font-semibold text-accent-warm">
            {expired ? 'Early-access pricing ending soon' : 'Early-access price ends in'}
          </p>
        </div>

        {!expired && (
          <div className="flex items-end gap-2 sm:gap-3" role="timer" aria-live="polite" aria-atomic="true">
            <CountdownUnit value={pad2(days)} label="Days" />
            <span className="pb-6 text-lg font-semibold text-accent-warm/70" aria-hidden>
              :
            </span>
            <CountdownUnit value={pad2(hours)} label="Hours" />
            <span className="pb-6 text-lg font-semibold text-accent-warm/70" aria-hidden>
              :
            </span>
            <CountdownUnit value={pad2(minutes)} label="Mins" />
            <span className="pb-6 text-lg font-semibold text-accent-warm/70" aria-hidden>
              :
            </span>
            <CountdownUnit value={pad2(seconds)} label="Secs" />
          </div>
        )}

        {expired && (
          <p className="text-center text-xs leading-relaxed text-ink-muted">
            Lock in today’s rates before public launch pricing takes over.
          </p>
        )}
      </div>
    </Reveal>
  )
}

export function LandingPricing() {
  return (
    <section id="pricing" className="relative scroll-mt-16 overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_100%,rgb(52_224_161/0.16),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Pricing"
          title={
            <>
              Simple pricing. <span className="text-accent-gradient">Every feature included.</span>
            </>
          }
          description="Pick monthly or save with annual. Only the conversation quota changes, never the features."
        />

        <PricingOfferTimer />

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {PRICING_PLANS.map((plan, index) => (
            <Reveal key={plan.key} delay={index * 110}>
              <div
                className={[
                  'relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card-lg)] p-7 sm:p-8',
                  plan.highlight
                    ? 'border border-accent/40 bg-[linear-gradient(160deg,rgb(52_224_161/0.14),rgb(164_147_255/0.08)_55%,rgb(255_255_255/0.02))] shadow-[0_30px_90px_-30px_rgb(52_224_161/0.45)]'
                    : 'card-surface',
                ].join(' ')}
              >
                {plan.highlight && (
                  <div
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/[0.07]"
                    style={{ animation: 'sheen 6s ease-in-out infinite' }}
                    aria-hidden
                  />
                )}

                <div className="relative flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink">{plan.label}</h3>
                  {plan.badge !== null && (
                    <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-semibold tracking-wide text-black">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="relative mt-5 flex items-center gap-2.5">
                  <del className="text-lg text-ink-faint">
                    <span className="sr-only">Original price </span>
                    {formatInr(plan.originalAmountInr)}
                  </del>
                  <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent">
                    {discountPercent(plan.originalAmountInr, plan.amountInr)}% OFF
                  </span>
                </p>
                <p className="relative mt-2 flex items-end gap-1.5">
                  <span className="text-5xl font-semibold tracking-[-0.04em] text-ink">{formatInr(plan.amountInr)}</span>
                  <span className="pb-1.5 text-sm text-ink-muted">{billingIntervalSuffix(plan.interval)}</span>
                </p>
                <p className="relative mt-2 text-sm font-semibold text-accent">
                  You save {formatInr(plan.originalAmountInr - plan.amountInr)} every{' '}
                  {plan.interval === 'yearly' ? 'year' : 'month'}
                </p>
                <p className="relative mt-1 text-xs text-ink-faint">
                  {conversationQuotaLabel(plan.interval, plan.conversationLimit)} · GST included
                </p>
                <p className="relative mt-5 text-sm leading-relaxed text-ink-muted">{plan.description}</p>

                <ul className="relative mt-7 space-y-3.5 border-t border-border-dark pt-7">
                  {PLAN_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-on-dark">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto pt-9">
                  <LandingButton
                    to={PLAY_STORE_URL}
                    variant={plan.highlight ? 'accent' : 'secondary'}
                    size="lg"
                    className="w-full"
                  >
                    <PlayIcon className="h-5 w-5" />
                    Start free trial
                  </LandingButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-ink-faint">
            New accounts get a free trial. Subscriptions are billed through Google Play and renew until you cancel.
            Early-access pricing may change before the public launch.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
