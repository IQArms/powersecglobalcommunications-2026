'use client'

import { useLanguage } from '../language-provider'
import { Eyebrow, Reveal } from '../stage'

export function FinalScreen() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 py-6 text-center" aria-labelledby="final-question">
      <Eyebrow>{t.final.eyebrow}</Eyebrow>
      <Reveal as="h2" delay={200} className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
        <span id="final-question">{t.final.question}</span>
      </Reveal>
      <Reveal as="p" delay={1200} className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
        {t.final.prompt}
      </Reveal>
    </section>
  )
}
