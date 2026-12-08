'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, PhoneOff, RotateCcw } from 'lucide-react'
import type { ScenarioId } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import type { SignalState } from '../phone/status-bar'
import { Bubble, MapCard } from '../phone/widgets'
import { Eyebrow, StoryStage, phoneSize } from '../stage'

const PHASE_DELAYS = [1600, 1700, 1700, 1800]
const LAST_PHASE = 3

export function CollapseScreen({ scenario, onDone }: { scenario: ScenarioId; onDone: (done: boolean) => void }) {
  const { t } = useLanguage()
  const s = t.scenarios[scenario]
  const p = t.phone
  const [phase, setPhase] = useState(-1)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (phase >= LAST_PHASE) {
      onDone(true)
      return
    }
    const id = window.setTimeout(() => setPhase((v) => v + 1), phase < 0 ? 700 : PHASE_DELAYS[phase])
    return () => window.clearTimeout(id)
  }, [phase, run, onDone])

  const replay = () => {
    onDone(false)
    setPhase(-1)
    setRun((r) => r + 1)
  }

  const signal: SignalState = phase < 1 ? 'full' : phase === 1 ? 'weak' : 'none'
  const signalSteps = ['5G', '•', p.noService]
  const signalIndex = phase < 1 ? 0 : phase === 1 ? 1 : 2

  return (
    <StoryStage
      visual={
        <Phone signal={signal} className={phoneSize} dimmed={phase >= 2} label={t.collapse.lines.slice(0, phase + 1).join(' ')}>
          {phase < 2 ? (
            <div className="flex flex-1 flex-col items-center justify-between py-[1.5em] text-center">
              <div className="flex flex-col items-center gap-[0.6em]">
                <span className="flex size-[4.5em] items-center justify-center rounded-full bg-secondary font-display text-[1.4em] font-semibold">
                  {p.contactFamily.charAt(0)}
                </span>
                <p className="font-display text-[1.5em] font-semibold">{p.contactFamily}</p>
                <p
                  key={phase}
                  className={cn(
                    'animate-in fade-in text-[0.9em] duration-500',
                    phase === 1 ? 'font-semibold text-destructive' : 'text-muted-foreground',
                  )}
                >
                  {phase === 1 ? p.callFailed : p.calling}
                </p>
              </div>
              <span
                className={cn(
                  'flex size-[3.6em] items-center justify-center rounded-full transition-colors duration-500',
                  phase === 1 ? 'bg-foreground/10 text-muted-foreground' : 'bg-destructive text-foreground',
                )}
              >
                <PhoneOff className="size-[1.4em]" aria-hidden="true" />
              </span>
            </div>
          ) : (
            <div className="flex flex-1 animate-in fade-in flex-col gap-[0.6em] duration-500">
              <p className="border-b border-foreground/10 pb-[0.5em] text-center text-[0.85em] font-semibold">{p.contactFamily}</p>
              <div className="flex flex-1 flex-col justify-end gap-[0.6em]">
                <Bubble from="them">{s.incoming}</Bubble>
                <Bubble
                  from="me"
                  status={phase >= 3 ? p.notDelivered : p.sending}
                  statusTone={phase >= 3 ? 'bad' : 'muted'}
                >
                  {s.outgoing}
                </Bubble>
              </div>
              <MapCard state="stale" title={s.place} subtitle={p.mapsNotUpdating} />
            </div>
          )}
        </Phone>
      }
    >
      <Eyebrow>{t.collapse.eyebrow}</Eyebrow>

      <ol className="flex items-center gap-2 text-sm font-medium" aria-hidden="true">
        {signalSteps.map((label, i) => (
          <li key={label} className="flex items-center gap-2">
            <span
              className={cn(
                'rounded-full px-3 py-1 transition-colors duration-500',
                i === signalIndex ? 'bg-foreground text-background' : 'bg-foreground/5 text-muted-foreground',
              )}
            >
              {i === 1 ? <WeakBars /> : label}
            </span>
            {i < signalSteps.length - 1 && <ArrowRight className="size-4 text-muted-foreground" />}
          </li>
        ))}
      </ol>

      <div className="flex min-h-44 flex-col gap-1" aria-live="polite">
        {t.collapse.lines.map((line, i) => (
          <p
            key={line}
            className={cn(
              'font-display text-2xl font-semibold leading-snug tracking-tight text-balance transition-all duration-700 sm:text-3xl motion-reduce:transition-none',
              i <= phase ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
              i % 2 === 1 ? 'text-muted-foreground' : 'text-foreground',
            )}
          >
            {line}
          </p>
        ))}
      </div>

      <button
        type="button"
        onClick={replay}
        className={cn(
          'flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted-foreground transition-opacity hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary',
          phase >= LAST_PHASE ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        tabIndex={phase >= LAST_PHASE ? 0 : -1}
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        {t.ui.replay}
      </button>
    </StoryStage>
  )
}

function WeakBars() {
  return (
    <span className="flex h-3 items-end gap-0.5 py-0.5">
      <span className="h-1/3 w-1 rounded-sm bg-current" />
      <span className="h-2/3 w-1 rounded-sm bg-current opacity-30" />
      <span className="h-full w-1 rounded-sm bg-current opacity-30" />
    </span>
  )
}
