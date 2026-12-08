import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export const phoneSize = 'w-[min(64vw,26dvh,300px)] lg:w-[min(320px,34dvh)]'

export function StoryStage({ visual, children, className }: { visual: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-md flex-col items-center gap-6 lg:max-w-5xl lg:flex-row lg:justify-center lg:gap-20',
        className,
      )}
    >
      <div className="flex justify-center">{visual}</div>
      <div className="flex w-full max-w-md flex-col items-center gap-3 text-center lg:items-start lg:text-left">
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
