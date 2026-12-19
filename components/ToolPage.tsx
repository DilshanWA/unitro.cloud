import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

type ToolPageProps = {
  eyebrow: string
  title: string
  description: string
  icon: LucideIcon
  children: ReactNode
}

export function ToolPage({ eyebrow, title, description, icon: Icon, children }: ToolPageProps) {
  return (
    <main className='mx-auto w-full max-w-5xl px-5 pb-20 pt-8 sm:px-8 sm:pt-10'>
      <Link href='/' className='inline-flex items-center gap-2 rounded-full text-sm text-[#9eafa3] transition hover:text-[#d8f277] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8f277]'>
        <ArrowLeft size={16} />
        All tools
      </Link>
      <header className='mb-7 mt-7 flex items-start gap-4 sm:mb-9'>
        <div className='grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#394c3e] bg-[#17271e] text-[#d8f277]'>
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <div>
          <p className='text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a2b197]'>{eyebrow}</p>
          <h1 className='mt-1 text-3xl font-semibold tracking-tight text-[#f3f5ec] sm:text-4xl'>{title}</h1>
          <p className='mt-2 max-w-2xl text-sm leading-6 text-[#a7b5aa] sm:text-base'>{description}</p>
        </div>
      </header>
      {children}
    </main>
  )
}
