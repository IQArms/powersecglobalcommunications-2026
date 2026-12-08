'use client'

import { dictionaries, locales } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLanguage } from './language-provider'

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div role="group" aria-label={t.ui.language} className="flex rounded-full bg-background/60 p-1 ring-1 ring-foreground/15 backdrop-blur">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          aria-label={dictionaries[l].meta.languageName}
          className={cn(
            'h-9 min-w-11 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary',
            locale === l ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {dictionaries[l].meta.shortName}
        </button>
      ))}
    </div>
  )
}
