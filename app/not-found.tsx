import Link from 'next/link'
import { PageHero } from '@/components/PageHero'

export default function NotFound() {
  return (
    <main className='w-full pb-20'>
      <PageHero
        eyebrow='Page not found'
        title='We couldn’t find that page.'
        description='The page may have moved or the link may be incorrect.'
      />
      <div className='mx-auto max-w-6xl px-5 pt-8 sm:px-8'>
        <Link
          href='/'
          className='inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
        >
          Return home
        </Link>
      </div>
    </main>
  )
}
