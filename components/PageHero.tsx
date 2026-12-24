import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  icon?: LucideIcon
  children?: ReactNode
}

export function PageHero({ eyebrow, title, description, icon: Icon, children }: PageHeroProps) {
  return (
    <section className='relative isolate w-full overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.13),_transparent_55%),linear-gradient(180deg,_#080b10_0%,_#0b1017_100%)] px-5 py-10 text-white sm:px-8 sm:py-12'>
      <div className='mx-auto flex w-full max-w-6xl items-start gap-4'>
        <div className='min-w-0'>
          <p className='flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45'>
            {Icon && <Icon size={14} strokeWidth={1.8} />}
            {eyebrow}
          </p>
          <h1 className='mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl'>
            {title}
          </h1>
          <p className='mt-3 max-w-3xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7'>
            {description}
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
