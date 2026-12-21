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
      <div className='mx-auto w-full max-w-6xl px-5 pt-6 sm:px-8 sm:pt-8'>
        <p className='text-2xl font-bold text-center'>{title}</p>
        <p className='text-center'>{description}</p>
        <div className='mt-6 max-w-6xl'>{children}</div>
      </div>
    </main>
  )
}
