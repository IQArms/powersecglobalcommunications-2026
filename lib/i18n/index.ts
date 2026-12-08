import { en, type Dictionary } from './en'
import { hu } from './hu'

export const locales = ['en', 'hu'] as const
export type Locale = (typeof locales)[number]

export const dictionaries: Record<Locale, Dictionary> = { en, hu }

export const scenarioIds = ['blackout', 'flood', 'wildfire', 'remote', 'border'] as const
export type ScenarioId = (typeof scenarioIds)[number]

export const scenarioImages: Record<ScenarioId, string> = {
  blackout: '/images/scenario-blackout.png',
  flood: '/images/scenario-flood.png',
  wildfire: '/images/scenario-wildfire.png',
  remote: '/images/scenario-remote.png',
  border: '/images/scenario-border.png',
}

export function detectLocale(languages: readonly string[]): Locale {
  for (const lang of languages) {
    const base = lang.toLowerCase().split('-')[0]
    if ((locales as readonly string[]).includes(base)) return base as Locale
  }
  return 'en'
}

export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''))
}

export type { Dictionary }
