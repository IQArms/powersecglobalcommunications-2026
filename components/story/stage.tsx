import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export const phoneSize = 'w-[min(64vw,26dvh,300px)] lg:w-[min(320px,34dvh)]'

export function StoryStage({ visual, children, className, backdrop }: { visual: ReactNode; children: ReactNode; className?: string; backdrop?: 'sunny' }) {
  return (
    <div
      className={cn(
        'relative isolate mx-auto flex w-full max-w-md flex-col items-center gap-6 overflow-hidden rounded-[2rem] lg:max-w-5xl lg:flex-row lg:justify-center lg:gap-20',
        backdrop === 'sunny' && 'px-5 py-8 ring-1 ring-amber-200/20 sm:px-10 sm:py-12',
        className,
      )}
    >
      {backdrop === 'sunny' && <><div className="absolute inset-0 -z-20 bg-[url('/images/scenario-remote.png')] bg-cover bg-center brightness-125 saturate-110" aria-hidden="true" /><div className="absolute inset-0 -z-10 bg-linear-to-br from-sky-100/80 via-white/55 to-background/55" aria-hidden="true" /></>}
      <div className="relative z-10 flex justify-center">{visual}</div>
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-3 text-center lg:items-start lg:text-left">
        {children}
      </div>
    </div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{children}</p>
}

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'p' | 'h2' | 'li'
}) {
  return (
    <Tag
      className={cn(
        'animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-700 motion-reduce:animate-none',
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
