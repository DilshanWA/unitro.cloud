import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { PageHero } from '@/components/PageHero'

type ToolPageProps = {
  eyebrow: string
  title: string
  description: string
  icon: LucideIcon
  children: ReactNode
}

export function ToolPage({ eyebrow, title, description, icon: Icon, children }: ToolPageProps) {
  return (
    <main className='w-full pb-20'>
      <PageHero eyebrow={eyebrow} title={title} description={description} icon={Icon} />
      <div className='mx-auto w-full max-w-6xl px-5 pt-6 sm:px-8 sm:pt-8'>
        <Link href='/' className='inline-flex items-center gap-2 rounded-full text-sm font-medium text-slate-500 transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'>
          <ArrowLeft size={16} />
          All tools
        </Link>
        <div className='mt-6'>{children}</div>
      </div>
    </main>
  )
}
