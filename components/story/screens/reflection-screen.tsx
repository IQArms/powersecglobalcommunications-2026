'use client'

import { useLanguage } from '../language-provider'
import { Reveal } from '../stage'

export function ReflectionScreen() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-8 py-8 sm:gap-12">
      <Reveal as="p" delay={200} className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-muted-foreground text-balance sm:text-6xl">
        {t.reflection.a}
      </Reveal>
      <Reveal as="p" delay={1600} className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl">
        {t.reflection.b}
      </Reveal>
      <Reveal delay={2600} className="h-px w-24 bg-primary">
        <span className="sr-only">{''}</span>
      </Reveal>
    </section>
  )
}
