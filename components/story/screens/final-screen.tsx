'use client'

import { useState } from 'react'
import { Check, RotateCcw, Share2 } from 'lucide-react'
import { useLanguage } from '../language-provider'
import { Eyebrow, Reveal } from '../stage'

export function FinalScreen({ onRestart }: { onRestart: () => void }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.origin + window.location.pathname
    const data = { title: t.welcome.title, text: t.final.shareText, url }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
      await navigator.clipboard.writeText(`${t.final.shareText} ${url}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // User dismissed the share sheet.
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 py-6 text-center" aria-labelledby="final-question">
      <Eyebrow>{t.final.eyebrow}</Eyebrow>
      <Reveal as="h2" delay={200} className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
        <span id="final-question">{t.final.question}</span>
      </Reveal>
      <Reveal as="p" delay={1200} className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
        {t.final.prompt}
      </Reveal>
      <Reveal delay={2000} className="flex w-full max-w-sm flex-col gap-3">
        <button
          type="button"
          onClick={share}
          className="flex h-14 items-center justify-center gap-2 rounded-full bg-foreground font-semibold text-background transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {copied ? <Check className="size-5" aria-hidden="true" /> : <Share2 className="size-5" aria-hidden="true" />}
          <span aria-live="polite">{copied ? t.ui.shared : t.ui.share}</span>
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="flex h-14 items-center justify-center gap-2 rounded-full font-semibold text-foreground ring-1 ring-foreground/20 transition-colors hover:bg-foreground/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <RotateCcw className="size-5" aria-hidden="true" />
          {t.ui.restart}
        </button>
      </Reveal>
    </section>
  )
}
