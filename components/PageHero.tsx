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
    <section className='w-full bg-[#2563EB] px-5 py-10 text-white sm:px-8 sm:py-12'>
      <div className='mx-auto flex w-full max-w-5xl items-start gap-4'>
        
        <div className='min-w-0'>
          <h1 className='mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl'>
            {title}
          </h1>
          <p className='mt-3 max-w-3xl text-sm leading-6 text-white/90 sm:text-base sm:leading-7'>
            {description}
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
