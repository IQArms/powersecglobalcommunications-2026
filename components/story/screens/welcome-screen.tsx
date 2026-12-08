'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../language-provider'
import { Reveal } from '../stage'

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  const { t } = useLanguage()

  return (
    <section className="relative flex min-h-dvh flex-col justify-end overflow-hidden" aria-labelledby="welcome-title">
      <Image
        src="/images/hero-phone.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="animate-in fade-in zoom-in-105 object-cover object-center duration-[2000ms] motion-reduce:animate-none"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/10" />

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-6 pb-[max(3rem,env(safe-area-inset-bottom))] pt-32 text-center">
        <Reveal delay={300}>
          <h1 id="welcome-title" className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-7xl">
            {t.welcome.title}
          </h1>
        </Reveal>
        <Reveal delay={800} className="flex flex-col gap-1 text-lg leading-relaxed text-muted-foreground sm:text-xl">
          <p className="text-pretty">{t.welcome.subtitleA}</p>
          <p className="text-pretty text-foreground">{t.welcome.subtitleB}</p>
        </Reveal>
        <Reveal delay={1400} className="flex w-full flex-col items-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="group flex h-14 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-foreground text-base font-semibold text-background transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {t.ui.start}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
          <p className="text-sm text-muted-foreground">{t.welcome.duration}</p>
        </Reveal>
      </div>
    </section>
  )
}
