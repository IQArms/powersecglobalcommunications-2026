'use client'

import { Radio } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '../language-provider'

export type SignalState = 'full' | 'weak' | 'none' | 'local'

const activeBars: Record<SignalState, number> = { full: 4, weak: 1, none: 0, local: 4 }

export function StatusBar({ signal }: { signal: SignalState }) {
  const { t } = useLanguage()
  const bars = activeBars[signal]

  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-[3em] items-center justify-between px-[1.5em] pt-[0.5em] text-[0.78em] font-semibold tracking-tight text-foreground">
      <span className="w-[4em] tabular-nums">9:41</span>
      <div className="flex items-center gap-[0.35em]">
        {signal === 'none' ? (
          <span className="text-[0.82em] font-medium text-muted-foreground">{t.phone.noService}</span>
        ) : (
          <span className="flex h-[0.85em] items-end gap-[0.12em]">
            {[0.35, 0.55, 0.75, 1].map((h, i) => (
              <span
                key={h}
                className={cn(
                  'w-[0.22em] rounded-[0.06em] transition-colors duration-500',
                  i < bars ? (signal === 'local' ? 'bg-primary' : 'bg-foreground') : 'bg-foreground/25',
                )}
                style={{ height: `${h * 100}%` }}
              />
            ))}
          </span>
        )}
        {signal === 'full' && <span className="text-[0.85em]">5G</span>}
        {signal === 'weak' && <span className="text-[0.85em] text-muted-foreground">E</span>}
        {signal === 'local' && <Radio className="size-[1em] text-primary" aria-hidden="true" />}
        <span className="relative ml-[0.15em] flex h-[0.9em] w-[1.8em] items-center rounded-[0.25em] border border-foreground/40 p-[0.1em]">
          <span
            className={cn(
              'h-full rounded-[0.12em] transition-all duration-700',
              signal === 'full' ? 'w-[80%] bg-foreground' : 'w-[38%] bg-foreground/80',
            )}
          />
          <span className="absolute -right-[0.2em] h-[0.35em] w-[0.12em] rounded-r-sm bg-foreground/40" />
        </span>
      </div>
    </div>
  )
}
