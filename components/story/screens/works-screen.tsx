'use client'

import { Globe, MessageCircle, Signal, Map as MapIcon } from 'lucide-react'
import type { ScenarioId } from '@/lib/i18n'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { MapCard, Tile } from '../phone/widgets'
import { Reveal, StoryStage, phoneSize } from '../stage'

export function WorksScreen({ scenario }: { scenario: ScenarioId }) {
  const { t } = useLanguage()
  const s = t.scenarios[scenario]
  const p = t.phone

  return (
    <StoryStage backdrop="sunny"
      visual={
        <Phone signal="full" className={phoneSize} label={`${p.signal}, ${p.internet}, ${p.messages}, ${p.maps}: ${p.online}`}>
          <MapCard state="live" title={s.place} subtitle={p.eta} />
          <div className="grid grid-cols-2 gap-[0.5em]">
            <Tile icon={<Signal className="size-[1em]" />} label={`${p.signal} · 5G`} value={p.online} ok />
            <Tile icon={<Globe className="size-[1em]" />} label={p.internet} value={p.online} ok />
            <Tile icon={<MessageCircle className="size-[1em]" />} label={p.messages} value={p.delivered} ok />
            <Tile icon={<MapIcon className="size-[1em]" />} label={p.navigation} value={p.online} ok />
          </div>
        </Phone>
      }
    >
      <Reveal delay={200} as="h2" className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t.works.title}
      </Reveal>
      <Reveal delay={500} as="p" className="text-lg leading-relaxed text-muted-foreground text-pretty">
        {t.works.body}
      </Reveal>
    </StoryStage>
  )
}
