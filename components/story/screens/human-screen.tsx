'use client'

import { Eye, Heart, MessageCircle, Users } from 'lucide-react'
import type { ScenarioId } from '@/lib/i18n'
import { format } from '@/lib/i18n'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { MapCard, Notification } from '../phone/widgets'
import { Eyebrow, Reveal, StoryStage, phoneSize } from '../stage'

export function HumanScreen({ scenario }: { scenario: ScenarioId }) {
  const { t } = useLanguage()
  const s = t.scenarios[scenario]
  const p = t.phone
  const icons = [Heart, Users, Eye]

  return (
    <StoryStage
      visual={
        <Phone signal="none" className={phoneSize} dimmed label={t.human.lines.join(' ')}>
          <div className="flex flex-col items-center pt-[0.4em] text-center">
            <p className="font-display text-[3.2em] font-semibold leading-none tracking-tight">14:27</p>
            <p className="text-[0.72em] text-muted-foreground">{format(p.unread, { count: 7 })}</p>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-[0.45em]">
            <Reveal delay={300}>
              <Notification
                app={p.messages}
                title={p.contactFamily}
                body={s.incoming}
                time={p.now}
                icon={<MessageCircle className="size-[0.9em]" />}
              />
            </Reveal>
            <Reveal delay={1500}>
              <Notification
                app={p.messages}
                title={p.contactTeam}
                body={s.team}
                time={p.now}
                icon={<Users className="size-[0.9em]" />}
                alert={p.notDelivered}
              />
            </Reveal>
            <Reveal delay={2700}>
              <MapCard state="stale" title={p.unknown} subtitle={p.lastSeen} />
            </Reveal>
          </div>
        </Phone>
      }
    >
      <Eyebrow>{t.human.eyebrow}</Eyebrow>
      <ul className="flex flex-col gap-5">
        {t.human.lines.map((line, i) => {
          const Icon = icons[i]
          return (
            <Reveal as="li" key={line} delay={300 + i * 1200} className="flex items-start gap-4 text-left">
              <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-primary ring-1 ring-foreground/10">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-semibold leading-snug tracking-tight text-balance sm:text-2xl">{line}</span>
            </Reveal>
          )
        })}
      </ul>
    </StoryStage>
  )
}
