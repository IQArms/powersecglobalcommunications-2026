'use client'

import { Activity, Check, CircleAlert, MapPinned, Radio, ShieldCheck, Users } from 'lucide-react'
import { useLanguage } from '../language-provider'
import { Eyebrow, Reveal } from '../stage'

export function AnvurmCommandScreen() {
  const { t } = useLanguage()
  return (
    <section className="relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] bg-[#061318] px-5 py-7 text-white ring-1 ring-cyan-300/25 sm:px-8 sm:py-10">
      <div className="absolute inset-0 -z-10 bg-[url('/images/scenario-border.png')] bg-cover bg-center opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-cyan-950/85 via-[#061318]/90 to-[#071b20]/95" aria-hidden="true" />
      <header className="mb-8 flex items-center justify-between gap-4">
        <div><Eyebrow>ANVURM · Operatív nézet</Eyebrow><h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-5xl">A rendszer figyel.</h2></div>
        <div className="hidden items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-300/30 sm:flex"><span className="size-2 animate-pulse rounded-full bg-emerald-300" /> Élő kapcsolat</div>
      </header>
      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Reveal className="relative min-h-[330px] overflow-hidden rounded-3xl bg-[#071c25]/80 p-5 ring-1 ring-cyan-300/20 sm:min-h-[430px]">
          <div className="absolute inset-0 opacity-35" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(35,235,255,.35) 0 2px, transparent 3px), linear-gradient(35deg, transparent 48%, rgba(35,235,255,.16) 49%, transparent 50%)', backgroundSize: '56px 56px, 100% 100%' }} aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Budapest · Élő műveleti térkép</p><p className="mt-2 text-sm text-white/60">A csapatok helyzete és elérhetősége</p></div><div className="relative mx-auto flex size-44 items-center justify-center rounded-full border border-cyan-300/60 bg-cyan-400/10 shadow-[0_0_5rem_rgba(34,211,238,.5)] sm:size-56"><div className="absolute inset-5 animate-pulse rounded-full border border-cyan-200/50" /><Radio className="size-12 text-cyan-200" /></div><div className="flex items-center justify-between gap-3 text-sm"><span className="flex items-center gap-2"><Users className="size-4 text-cyan-200" /> 6 / 6 elérhető</span><span className="flex items-center gap-2 text-emerald-300"><Check className="size-4" /> Hálózat stabil</span></div></div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Reveal className="rounded-3xl bg-black/25 p-5 ring-1 ring-white/10"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Minden rendben</p><p className="mt-3 font-display text-4xl font-semibold">100%</p><p className="mt-1 text-sm text-white/60">Rendszerkészenlét</p><div className="mt-5 h-2 rounded-full bg-cyan-300/20"><div className="h-2 w-full rounded-full bg-cyan-300 shadow-[0_0_1rem_rgba(34,211,238,.8)]" /></div></Reveal>
          <Reveal delay={150} className="rounded-3xl bg-black/25 p-5 ring-1 ring-white/10"><div className="flex items-center gap-2 text-amber-200"><CircleAlert className="size-5" /><span className="text-xs font-semibold uppercase tracking-[0.2em]">Készenléti terv</span></div><p className="mt-3 text-lg font-semibold">Tartalék útvonal előkészítve</p><button className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-cyan-300 px-4 py-3 font-semibold text-[#061318] transition-transform hover:scale-[1.02]"><Activity className="size-4" /> Terv megnyitása</button></Reveal>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3"><Status label="A1 csapat" value="Elérhető" /><Status label="A2 csapat" value="Elérhető" /><Status label="Utolsó ellenőrzés" value="10:32" /></div>
      <div className="mt-6 flex items-center gap-2 text-sm text-white/55"><MapPinned className="size-4 text-cyan-200" /> Helyzetfrissítés automatikusan · {t.phone.now}</div>
    </section>
  )
}

function Status({ label, value }: { label: string; value: string }) { return <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10"><span className="text-sm text-white/60">{label}</span><span className="flex items-center gap-2 text-sm font-semibold text-emerald-300"><ShieldCheck className="size-4" />{value}</span></div> }


