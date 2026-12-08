'use client'

import { MessageCircle } from 'lucide-react'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { Eyebrow, Reveal } from '../stage'

const miniPhone = 'w-[min(24vw,120px)]'

export function AnotherWayScreen() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-10 text-center" aria-labelledby="another-title">
      <div className="flex flex-col items-center gap-3">
        <Eyebrow>{t.another.eyebrow}</Eyebrow>
        <Reveal as="h2" delay={150} className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
          <span id="another-title">{t.another.title}</span>
        </Reveal>
      </div>

      <Reveal delay={700} className="flex w-full flex-col items-center gap-5">
        <div
          role="img"
          aria-label={t.another.caption}
          className="flex w-full items-center justify-center gap-1 sm:gap-4"
        >
          <figure className="flex flex-col items-center gap-2">
            <Phone signal="local" className={miniPhone}>
              <MiniScreen />
            </Phone>
            <figcaption className="text-sm font-medium text-muted-foreground">{t.another.you}</figcaption>
          </figure>

          <div className="relative -mt-7 flex flex-1 items-center justify-between sm:max-w-80">
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-linear-to-r from-primary/10 via-primary/50 to-primary/10" />
            <span aria-hidden="true" className="absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-primary glow-cyan [animation:travel-x_2.6s_ease-in-out_infinite] motion-reduce:hidden" />
            {[0, 1, 2].map((n) => (
              <span key={n} aria-hidden="true" className="relative flex size-8 items-center justify-center sm:size-11">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/25" style={{ animationDelay: `${n * 0.6}s` }} />
                <span className="relative flex size-full items-center justify-center rounded-full bg-card ring-1 ring-primary/40">
                  <span className="size-2 rounded-full bg-primary" />
                </span>
              </span>
            ))}
          </div>

          <figure className="flex flex-col items-center gap-2">
            <Phone signal="local" className={miniPhone}>
              <MiniScreen incoming />
            </Phone>
            <figcaption className="text-sm font-medium text-muted-foreground">{t.another.them}</figcaption>
          </figure>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground text-pretty">{t.another.caption}</p>
      </Reveal>
    </section>
  )
}

function MiniScreen({ incoming }: { incoming?: boolean }) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <span
        className={
          incoming
            ? 'flex size-[3.5em] items-center justify-center rounded-full bg-primary text-primary-foreground [animation:pop_2.6s_ease-in-out_infinite] motion-reduce:animate-none'
            : 'flex size-[3.5em] items-center justify-center rounded-full bg-secondary text-primary'
        }
      >
        <MessageCircle className="size-[1.6em]" aria-hidden="true" />
      </span>
    </div>
  )
}
