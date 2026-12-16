'use client'

import { AlertTriangle, Heart, Users } from 'lucide-react'
import { useLanguage } from '../language-provider'
import { Phone } from '../phone/phone'
import { Notification } from '../phone/widgets'
import { Eyebrow, Reveal, StoryStage, phoneSize } from '../stage'

const icons = [Heart, Heart, Users, AlertTriangle]

export function ContactScreen({ contactIndex }: { contactIndex: 0 | 1 | 2 | 3 }) {
  const { t } = useLanguage()
  const contact = t.human.contacts[contactIndex]
  const Icon = icons[contactIndex]

  return (
    <StoryStage
      visual={
        <Reveal delay={250} className="flex justify-center">
          <Phone signal="none" className={phoneSize} dimmed label={`${contact.phoneName}: ${contact.message}`}>
            <div className="flex flex-1 flex-col justify-end gap-[0.45em]">
              <Notification
                app={t.phone.messages}
                title={contact.phoneName}
                body={contact.message}
                time={t.phone.now}
                icon={<Icon className="size-[0.9em]" />}
                alert={contactIndex === 3 ? 'Sürgős' : undefined}
                className="text-[1.2em]"
              />
            </div>
          </Phone>
        </Reveal>
      }
    >
      <Eyebrow>{t.human.eyebrow}</Eyebrow>
      <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-6xl">{contact.label}</h2>
      <p className="max-w-md text-xl leading-relaxed text-muted-foreground text-pretty">{contact.message}</p>
    </StoryStage>
  )
}
