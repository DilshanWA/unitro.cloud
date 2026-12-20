import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PageHero } from '@/components/PageHero'

type ContentPageProps = {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}

export function ContentPage({ eyebrow, title, description, children }: ContentPageProps) {
  return (
    <main className='w-full pb-16'>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <div className='mx-auto w-full max-w-6xl px-5 pt-6 sm:px-8 sm:pt-8'>
        <Link href='/' className='inline-flex items-center gap-2 rounded-full text-sm font-medium text-slate-500 transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'>
          <ArrowLeft size={16} />
          Back to tools
        </Link>
        <div className='mt-6 max-w-6xl'>{children}</div>
      </div>
    </main>
  )
}
