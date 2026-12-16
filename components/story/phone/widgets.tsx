import type { ReactNode } from 'react'
import { Check, CircleAlert, Navigation } from 'lucide-react'
import { cn } from '@/lib/utils'

type MapState = 'live' | 'stale' | 'shared'

const teamDots = [
  { x: 28, y: 36 },
  { x: 70, y: 30 },
  { x: 62, y: 72 },
  { x: 22, y: 70 },
]

export function MapCard({
  state,
  title,
  subtitle,
}: {
  state: MapState
  title: string
  subtitle: string
}) {
  const stale = state === 'stale'
  return (
    <div className="relative h-[9.5em] shrink-0 overflow-hidden rounded-[1.1em] bg-muted ring-1 ring-foreground/5">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn('absolute inset-0 size-full transition-opacity duration-1000', stale && 'opacity-40')}
      >
        <rect x="8" y="8" width="26" height="22" rx="2" className="fill-secondary" />
        <rect x="42" y="6" width="22" height="30" rx="2" className="fill-secondary" />
        <rect x="70" y="10" width="24" height="18" rx="2" className="fill-secondary" />
        <rect x="6" y="44" width="30" height="20" rx="2" className="fill-secondary" />
        <rect x="74" y="42" width="22" height="26" rx="2" className="fill-secondary" />
        <rect x="10" y="76" width="22" height="18" rx="2" className="fill-secondary" />
        <rect x="44" y="78" width="26" height="16" rx="2" className="fill-secondary" />
        <path d="M0 38 H100 M0 70 H100 M38 0 V100 M68 0 V100" className="stroke-foreground/15" strokeWidth="3" fill="none" />
        <path d="M0 88 C30 80 55 60 100 52" className="stroke-accent/30" strokeWidth="5" fill="none" />
        {state === 'live' && (
          <path
            d="M50 54 L68 54 L68 20 L90 20"
            className="animate-dash stroke-primary"
            strokeWidth="2.5"
            strokeDasharray="5 3"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </svg>

      {state === 'shared' &&
        teamDots.map((d) => (
          <span
            key={`${d.x}-${d.y}`}
            className="absolute size-[0.6em] -translate-1/2 rounded-full border-[0.12em] border-foreground bg-accent"
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          />
        ))}

      <span className="absolute left-1/2 top-[54%] -translate-1/2" aria-hidden="true">
        {!stale && <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/50" />}
        <span
          className={cn(
            'relative block size-[0.9em] rounded-full border-[0.16em] border-foreground transition-colors duration-700',
            stale ? 'bg-muted-foreground' : 'bg-primary glow-cyan',
          )}
        />
      </span>

      <div className="absolute inset-x-[0.5em] bottom-[0.5em] flex items-center gap-[0.45em] rounded-[0.7em] bg-background/85 px-[0.6em] py-[0.45em] backdrop-blur">
        {stale ? (
          <CircleAlert className="size-[1em] shrink-0 text-muted-foreground" aria-hidden="true" />
        ) : (
          <Navigation className="size-[1em] shrink-0 text-primary" aria-hidden="true" />
        )}
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[0.78em] font-semibold">{title}</p>
          <p className={cn('truncate text-[0.68em]', stale ? 'text-destructive' : 'text-muted-foreground')}>
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  )
}

export function Bubble({
  children,
  from,
  status,
  statusTone = 'muted',
  className,
}: {
  children: ReactNode
  from: 'me' | 'them'
  status?: string
  statusTone?: 'muted' | 'bad' | 'good'
  className?: string
}) {
  const mine = from === 'me'
  return (
    <div className={cn('flex flex-col gap-[0.2em]', mine ? 'items-end' : 'items-start', className)}>
      <p
        className={cn(
          'max-w-[85%] rounded-[1.1em] px-[0.8em] py-[0.5em] text-[0.82em] leading-snug transition-all duration-700',
          mine ? 'rounded-br-[0.3em] bg-primary text-primary-foreground' : 'rounded-bl-[0.3em] bg-secondary text-foreground',
          mine && statusTone === 'bad' && 'bg-primary/40',
        )}
      >
        {children}
      </p>
      {status && (
        <span
          className={cn(
            'flex items-center gap-[0.25em] px-[0.3em] text-[0.64em] font-medium',
            statusTone === 'bad' && 'text-destructive',
            statusTone === 'good' && 'text-primary',
            statusTone === 'muted' && 'text-muted-foreground',
          )}
        >
          {statusTone === 'bad' && <CircleAlert className="size-[1.1em]" aria-hidden="true" />}
          {statusTone === 'good' && <Check className="size-[1.1em]" aria-hidden="true" />}
          {status}
        </span>
      )}
    </div>
  )
}

export function Tile({
  icon,
  label,
  value,
  ok,
}: {
  icon: ReactNode
  label: string
  value: string
  ok: boolean
}) {
  return (
    <div className="flex flex-col gap-[0.35em] rounded-[0.9em] bg-card/80 p-[0.65em] ring-1 ring-foreground/5">
      <span className={cn('flex size-[1.8em] items-center justify-center rounded-[0.55em]', ok ? 'bg-primary/15 text-primary' : 'bg-foreground/5 text-muted-foreground')}>
        {icon}
      </span>
      <div className="leading-tight">
        <p className="text-[0.74em] font-semibold">{label}</p>
        <p className={cn('flex items-center gap-[0.3em] text-[0.64em]', ok ? 'text-muted-foreground' : 'text-destructive')}>
          <span className={cn('size-[0.5em] rounded-full', ok ? 'bg-primary' : 'bg-destructive')} />
          {value}
        </p>
      </div>
    </div>
  )
}

export function Notification({
  app,
  title,
  body,
  time,
  icon,
  alert,
  className,
}: {
  app: string
  title: string
  body: string
  time: string
  icon: ReactNode
  alert?: string
  className?: string
}) {
  return (
    <div className={cn('rounded-[1.1em] bg-card/75 p-[0.7em] ring-1 ring-foreground/5 backdrop-blur', className)}>
      <div className="flex items-center justify-between text-[0.62em] uppercase tracking-wide text-muted-foreground">
        <span className="flex items-center gap-[0.4em]">
          <span className="flex size-[1.6em] items-center justify-center rounded-[0.45em] bg-primary/15 text-primary">{icon}</span>
          {app}
        </span>
        <span>{time}</span>
      </div>
      <p className="mt-[0.35em] text-[0.8em] font-semibold leading-tight">{title}</p>
      <p className="text-[0.76em] leading-snug text-foreground/80">{body}</p>
      {alert && (
        <p className="mt-[0.25em] flex items-center gap-[0.25em] text-[0.62em] font-medium text-destructive">
          <CircleAlert className="size-[1.1em]" aria-hidden="true" />
          {alert}
        </p>
      )}
    </div>
  )
}
