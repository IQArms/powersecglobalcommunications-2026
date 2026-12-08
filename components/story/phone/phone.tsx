import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { StatusBar, type SignalState } from './status-bar'

type PhoneProps = {
  children: ReactNode
  signal?: SignalState
  className?: string
  label?: string
  dimmed?: boolean
}

export function Phone({ children, signal = 'full', className, label, dimmed }: PhoneProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn('relative aspect-[9/19.5] shrink-0 [container-type:inline-size]', className)}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[15cqw] bg-linear-to-br from-frame via-bezel to-frame p-[1.1cqw] shadow-[0_3rem_6rem_-1.5rem_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.07),inset_0_0_0_1px_rgba(255,255,255,0.12)]"
      >
        <span className="absolute -left-[0.7cqw] top-[18%] h-[5%] w-[0.9cqw] rounded-l-sm bg-frame" />
        <span className="absolute -left-[0.7cqw] top-[26%] h-[9%] w-[0.9cqw] rounded-l-sm bg-frame" />
        <span className="absolute -left-[0.7cqw] top-[37%] h-[9%] w-[0.9cqw] rounded-l-sm bg-frame" />
        <span className="absolute -right-[0.7cqw] top-[28%] h-[13%] w-[0.9cqw] rounded-r-sm bg-frame" />

        <div className="h-full rounded-[14cqw] bg-bezel p-[2.6cqw]">
          <div
            className={cn(
              'phone-screen relative h-full overflow-hidden rounded-[11.6cqw] bg-linear-to-b from-secondary via-background to-background transition-[filter] duration-1000',
              dimmed && 'saturate-50 brightness-90',
            )}
          >
            <div className="absolute left-1/2 top-[2.4cqw] z-30 h-[8.4cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-bezel" />
            <StatusBar signal={signal} />
            <div className="relative z-10 flex h-full flex-col gap-[0.6em] px-[0.85em] pb-[1.6em] pt-[3.4em]">
              {children}
            </div>
            <div className="absolute bottom-[0.5em] left-1/2 z-30 h-[0.28em] w-[34%] -translate-x-1/2 rounded-full bg-foreground/70" />
            <div className="pointer-events-none absolute inset-0 z-40 bg-linear-to-tr from-transparent via-foreground/[0.035] to-transparent" />
          </div>
        </div>
      </div>
    </div>
  )
}
