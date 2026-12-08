'use client'

import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { scenarioIds, scenarioImages, type ScenarioId } from '@/lib/i18n'
import { useLanguage } from '../language-provider'
import { Eyebrow, Reveal } from '../stage'

export function ChooseScreen({ onSelect }: { onSelect: (id: ScenarioId) => void }) {
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-6" aria-labelledby="choose-title">
      <div className="flex flex-col items-center gap-2 text-center">
        <Eyebrow>{t.choose.eyebrow}</Eyebrow>
        <h2 id="choose-title" className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t.choose.title}
        </h2>
        <p className="text-muted-foreground">{t.choose.hint}</p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {scenarioIds.map((id, i) => {
          const s = t.scenarios[id]
          return (
            <Reveal as="li" key={id} delay={120 * i} className={i === 0 ? 'sm:col-span-2' : undefined}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                className="group relative flex h-32 w-full items-end overflow-hidden rounded-3xl text-left ring-1 ring-foreground/10 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-40"
              >
                <Image
                  src={scenarioImages[id] || '/placeholder.svg'}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background/95 via-background/50 to-transparent" />
                <span className="relative flex w-full items-end justify-between gap-3 p-4">
                  <span className="flex flex-col">
                    <span className="font-display text-xl font-semibold">{s.title}</span>
                    <span className="text-sm leading-relaxed text-foreground/75">{s.description}</span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground/10 backdrop-blur transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
