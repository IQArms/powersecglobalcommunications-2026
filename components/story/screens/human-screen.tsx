'use client'

import { AlertTriangle, Eye, Heart, Users } from 'lucide-react'
import type { ScenarioId } from '@/lib/i18n'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { Notification } from '../phone/widgets'
import { Eyebrow, Reveal, StoryStage } from '../stage'

export function HumanScreen({ scenario }: { scenario: ScenarioId }) {
  const { t } = useLanguage()
  const p = t.phone
  const icons = [Heart, Heart, Users, AlertTriangle]

  return (
    <StoryStage
      visual={
        <div className="grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-5" role="img" aria-label={t.human.title}>
          {t.human.contacts.map((contact, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={contact.label} delay={300 + i * 350} className="flex min-w-0 flex-col items-center gap-3 rounded-2xl bg-card/60 p-3 ring-1 ring-foreground/10 sm:p-4">
                <Phone signal="none" className="w-[min(24vw,128px)]" dimmed label={`${contact.label}: ${contact.message}`}>
                  <div className="flex flex-1 flex-col justify-end gap-[0.45em]">
                    <Notification
                      app={p.messages}
                      title={contact.label}
                      body={contact.message}
                      time={p.now}
                      icon={<Icon className="size-[0.9em]" />}
                      alert={i === 3 ? 'Sürgős' : undefined}
                    />
                  </div>
                </Phone>
                <span className="text-center text-sm font-semibold text-foreground sm:text-base">{contact.label}</span>
              </Reveal>
            )
          })}
        </div>
      }
    >
      <Eyebrow>{t.human.eyebrow}</Eyebrow>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{t.human.title}</h2>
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
