'use client'

import { Check } from 'lucide-react'
import type { ScenarioId } from '@/lib/i18n'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { Bubble, MapCard } from '../phone/widgets'
import { Reveal, StoryStage, phoneSize } from '../stage'

export function RestoredScreen({ scenario }: { scenario: ScenarioId }) {
  const { t } = useLanguage()
  const s = t.scenarios[scenario]
  const p = t.phone

  return (
    <StoryStage backdrop="sunny"
      visual={
        <Phone signal="local" className={phoneSize} label={t.restored.items.join(', ')}>
          <p className="border-b border-foreground/10 pb-[0.5em] text-center text-[0.85em] font-semibold">{p.contactFamily}</p>
          <div className="flex flex-1 flex-col justify-end gap-[0.55em]">
            <Bubble from="them">{s.incoming}</Bubble>
            <Reveal delay={400}>
              <Bubble from="me" status={p.delivered} statusTone="good">
                {t.restored.statusSafe}
              </Bubble>
            </Reveal>
          </div>
          <Reveal delay={1100}>
            <MapCard state="shared" title={s.place} subtitle={p.teamNearby} />
          </Reveal>
        </Phone>
      }
    >
      <Reveal as="h2" delay={150} className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t.restored.title}
      </Reveal>
      <Reveal as="p" delay={400} className="text-lg leading-relaxed text-muted-foreground text-pretty">
        {t.restored.body}
      </Reveal>
      <ul className="mt-2 flex w-full flex-col gap-2">
        {t.restored.items.map((item, i) => (
          <Reveal
            as="li"
            key={item}
            delay={700 + i * 450}
            className="flex items-center gap-3 rounded-2xl bg-card/70 px-4 py-3 text-left ring-1 ring-foreground/5"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-4" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="font-medium">{item}</span>
          </Reveal>
        ))}
      </ul>
    </StoryStage>
  )
}
