import Image from 'next/image'
import { Check, CheckCircle2, GlobeLock, MessageCircle, Radio, SignalZero, Users, WifiOff, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { Eyebrow, Reveal } from '../stage'

const deviceWidth = 'w-[min(38vw,24dvh,220px)]'
const PHONE_ICONS = [SignalZero, GlobeLock, WifiOff]
const DEVICE_ICONS = [Users, MessageCircle, Radio]

export function CompareScreen() {
  const { t } = useLanguage()
  const c = t.compare

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 py-4 sm:gap-14" aria-labelledby="compare-title">
      <header className="flex max-w-2xl flex-col items-center gap-4 text-center">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <Reveal as="h2" delay={150} className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
          <span id="compare-title">{c.title}</span>
        </Reveal>
      </header>

      <div className="grid w-full grid-cols-2 items-end gap-4 sm:gap-10 lg:grid-cols-[1fr_auto_1fr]">
        <Reveal delay={400} className="flex flex-col items-center gap-5">
          <PhoneSide />
          <DeviceCaption tone="off">{c.phoneLabel}</DeviceCaption>
        </Reveal>

        <Reveal delay={900} className="order-last col-span-2 lg:order-none lg:col-span-1 lg:self-center">
          <ul className="mx-auto flex max-w-sm flex-col gap-3">
            <li className="flex items-center gap-3 rounded-full bg-card px-5 py-3 text-muted-foreground ring-1 ring-foreground/10">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground/10">
                <X className="size-4" aria-hidden="true" />
              </span>
              <span className="font-medium line-through decoration-foreground/30">{c.conventional}</span>
            </li>
            <li className="flex items-center gap-3 rounded-full bg-primary/10 px-5 py-3 text-foreground ring-1 ring-primary/40 shadow-[0_0_2.5rem_-0.5rem] shadow-primary/50">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <span className="font-semibold">{c.maintained}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={650} className="flex flex-col items-center gap-5">
          <DeviceSide />
          <DeviceCaption tone="on">{c.deviceLabel}</DeviceCaption>
        </Reveal>
      </div>
    </section>
  )
}

function DeviceCaption({ children, tone }: { children: string; tone: 'on' | 'off' }) {
  return (
    <p
      className={cn(
        'flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em]',
        tone === 'on' ? 'text-primary' : 'text-muted-foreground',
      )}
    >
      <span className={cn('size-2 rounded-full', tone === 'on' ? 'animate-pulse bg-primary' : 'bg-muted-foreground/50')} aria-hidden="true" />
      {children}
    </p>
  )
}

function PhoneSide() {
  const { t } = useLanguage()
  const c = t.compare

  return (
    <Phone signal="none" dimmed label={c.phoneAlt} className={cn(deviceWidth, 'opacity-80 grayscale')}>
      <div className="flex flex-1 flex-col justify-center gap-[0.5em]">
        {c.phoneStatus.map((status, i) => {
          const Icon = PHONE_ICONS[i]
          return (
            <div key={status} className="flex items-center gap-[0.6em] rounded-[0.9em] bg-foreground/5 px-[0.8em] py-[0.7em] text-muted-foreground ring-1 ring-foreground/10">
              <Icon className="size-[1.2em] shrink-0" aria-hidden="true" />
              <span className="text-[0.8em] font-medium leading-tight">{status}</span>
            </div>
          )
        })}
      </div>
    </Phone>
  )
}

function DeviceSide() {
  const { t } = useLanguage()
  const c = t.compare

  return (
    <div role="img" aria-label={c.deviceAlt} className={cn('relative', deviceWidth)}>
      <div className="pointer-events-none absolute inset-x-[-35%] inset-y-[-5%] rounded-full bg-primary/35 blur-3xl" aria-hidden="true" />
      <div className="relative aspect-[320/720] [container-type:inline-size]">
        <div className="absolute left-[13.8%] top-[20.6%] z-10 h-[61.4%] w-[74.4%] overflow-hidden rounded-[4cqw] bg-linear-to-b from-secondary to-background">
          <div className="flex h-full flex-col gap-[3.5cqw] p-[4cqw] text-[5.4cqw]">
            <div className="flex items-center justify-between text-[0.7em] font-semibold text-primary">
              <span>{c.deviceTeam}</span>
              <Radio className="size-[1.2em] animate-pulse" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-[3cqw]">
              {c.deviceMessages.map((msg, i) => {
                const Icon = DEVICE_ICONS[i]
                return (
                  <div
                    key={msg}
                    className="flex animate-in fade-in slide-in-from-bottom-2 fill-mode-both items-center gap-[0.5em] rounded-[0.8em] bg-primary/15 px-[0.6em] py-[0.6em] text-foreground ring-1 ring-primary/40 duration-700 motion-reduce:animate-none"
                    style={{ animationDelay: `${1200 + i * 450}ms` }}
                  >
                    <Icon className="size-[1.1em] shrink-0 text-primary" aria-hidden="true" />
                    <span className="flex-1 text-[0.72em] font-semibold leading-tight">{msg}</span>
                    <CheckCircle2 className="size-[0.95em] shrink-0 text-primary" aria-hidden="true" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <Image src="/images/anvurm-device.png" alt="" fill sizes="240px" className="pointer-events-none object-contain drop-shadow-[0_2rem_3rem_rgba(0,255,255,0.28)]" priority />
      </div>
    </div>
  )
}
