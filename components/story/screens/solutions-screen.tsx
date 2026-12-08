'use client'

import { useState } from 'react'
import {
  Check,
  ChevronDown,
  Compass,
  Map as MapIcon,
  MessageCircle,
  Network,
  Radar,
  RotateCcw,
  Route,
  Share2,
  Signal,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { ScenarioId } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { Bubble, MapCard } from '../phone/widgets'
import { Eyebrow, Reveal } from '../stage'

const CARDS: { key: 'planning' | 'training' | 'awareness' | 'resilient'; icon: LucideIcon }[] = [
  { key: 'planning', icon: Route },
  { key: 'training', icon: Users },
  { key: 'awareness', icon: MapIcon },
  { key: 'resilient', icon: Signal },
]

const CAPABILITIES: {
  key: 'communication' | 'coordination' | 'awareness' | 'decision'
  icon: LucideIcon
  position: string
  line: { x: number; y: number }
}[] = [
  { key: 'communication', icon: MessageCircle, position: 'left-0 top-[12%]', line: { x: 16, y: 16 } },
  { key: 'coordination', icon: Network, position: 'right-0 top-[12%]', line: { x: 84, y: 16 } },
  { key: 'awareness', icon: Radar, position: 'bottom-[12%] left-0', line: { x: 16, y: 84 } },
  { key: 'decision', icon: Compass, position: 'bottom-[12%] right-0', line: { x: 84, y: 84 } },
]

export function SolutionsScreen({ scenario, onRestart }: { scenario: ScenarioId; onRestart: () => void }) {
  const { t } = useLanguage()
  const sol = t.solutions

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center gap-16 py-6" aria-labelledby="solutions-title">
      <header className="flex max-w-2xl flex-col items-center gap-4 text-center">
        <Eyebrow>{sol.eyebrow}</Eyebrow>
        <Reveal as="h2" delay={150} className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
          <span id="solutions-title">{sol.title}</span>
        </Reveal>
        <Reveal delay={500} className="flex flex-col gap-1 text-lg leading-relaxed text-muted-foreground text-pretty">
          {sol.intro.map((line, i) => (
            <p key={line} className={cn(i === 1 && 'text-foreground')}>
              {line}
            </p>
          ))}
        </Reveal>
      </header>

      <Reveal delay={900} className="w-full">
        <CapabilityVisual scenario={scenario} />
      </Reveal>

      <ul className="grid w-full gap-4 sm:grid-cols-2">
        {CARDS.map(({ key, icon: Icon }, i) => (
          <Reveal
            as="li"
            key={key}
            delay={200 + i * 120}
            className="flex flex-col gap-4 rounded-3xl bg-card p-6 text-card-foreground ring-1 ring-foreground/10 sm:p-8"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/25">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-xl font-semibold tracking-tight">{sol.cards[key].title}</h3>
              <p className="leading-relaxed text-muted-foreground text-pretty">{sol.cards[key].body}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
        <p className="font-display text-2xl font-semibold tracking-tight text-muted-foreground sm:text-3xl">{sol.finalA}</p>
        <p className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">{sol.finalB}</p>
        <span className="mt-2 h-px w-24 bg-primary" aria-hidden="true" />
      </div>

      <details className="group w-full max-w-2xl rounded-3xl bg-card ring-1 ring-foreground/10">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          {sol.learnMoreTitle}
          <ChevronDown className="size-5 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p className="px-6 pb-6 leading-relaxed text-muted-foreground text-pretty">{sol.learnMoreBody}</p>
        <a
          href="https://anvurm.com/user?ref=KNOCHL"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-6 mb-6 flex flex-col gap-2 rounded-2xl bg-cyan-400/[0.04] px-5 py-4 text-center ring-1 ring-cyan-400/20 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          <span className="font-semibold text-cyan-300">A kommunikáció nem áll meg a történet végén.</span>
          <span className="leading-relaxed text-muted-foreground text-pretty">
            Fedezze fel, hogyan lehet felkészülni arra, amikor a megszokott kommunikációs rendszerek nem állnak rendelkezésre.
          </span>
        </a>
      </details>

      <EndButtons onRestart={onRestart} />
    </section>
  )
}

function CapabilityVisual({ scenario }: { scenario: ScenarioId }) {
  const { t } = useLanguage()
  const sol = t.solutions
  const s = t.scenarios[scenario]

  return (
    <div role="img" aria-label={sol.visualLabel} className="relative mx-auto aspect-square w-full max-w-xl sm:aspect-[4/3]">
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {CAPABILITIES.map(({ key, line }) => (
          <g key={key}>
            <line x1="50" y1="50" x2={line.x} y2={line.y} className="stroke-primary/15" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <line
              x1="50"
              y1="50"
              x2={line.x}
              y2={line.y}
              className="animate-dash stroke-primary/80"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ filter: 'drop-shadow(0 0 4px var(--primary))' }}
            />
          </g>
        ))}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <span className="absolute inset-0 -z-10 rounded-[3rem] bg-primary/20 blur-3xl" aria-hidden="true" />
          <Phone signal="local" className="w-[min(36vw,190px)]">
            <p className="border-b border-foreground/10 pb-[0.5em] text-center text-[0.85em] font-semibold">{t.phone.contactTeam}</p>
            <div className="flex flex-1 flex-col justify-end gap-[0.55em]">
              <Bubble from="them">{s.team}</Bubble>
              <Bubble from="me" status={t.phone.delivered} statusTone="good">
                {t.restored.statusSafe}
              </Bubble>
            </div>
            <MapCard state="shared" title={s.place} subtitle={t.phone.teamNearby} />
          </Phone>
        </div>
      </div>

      {CAPABILITIES.map(({ key, icon: Icon, position }, i) => (
        <div
          key={key}
          className={cn(
            'absolute flex max-w-[42%] items-center gap-2 rounded-full bg-card/90 py-2 pl-2 pr-3 ring-1 ring-primary/30 backdrop-blur-md animate-in fade-in zoom-in-90 fill-mode-both duration-700 motion-reduce:animate-none sm:gap-3 sm:pr-4',
            position,
          )}
          style={{ animationDelay: `${1300 + i * 200}ms` }}
        >
          <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground glow-cyan sm:size-9">
            <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/40" aria-hidden="true" />
            <Icon className="relative size-4" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold leading-tight sm:text-sm">{t.solutions.capabilities[key]}</span>
        </div>
      ))}
    </div>
  )
}

function EndButtons({ onRestart }: { onRestart: () => void }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.origin + window.location.pathname
    const data = { title: t.welcome.title, text: t.final.shareText, url }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
      await navigator.clipboard.writeText(`${t.final.shareText} ${url}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // User dismissed the share sheet.
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={onRestart}
        className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full font-semibold text-foreground ring-1 ring-foreground/20 transition-colors hover:bg-foreground/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <RotateCcw className="size-5" aria-hidden="true" />
        {t.solutions.restart}
      </button>
      <button
        type="button"
        onClick={share}
        className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-foreground font-semibold text-background transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {copied ? <Check className="size-5" aria-hidden="true" /> : <Share2 className="size-5" aria-hidden="true" />}
        <span aria-live="polite">{copied ? t.ui.shared : t.solutions.share}</span>
      </button>
    </div>
  )
}
