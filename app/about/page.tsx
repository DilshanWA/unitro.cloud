import type { Metadata } from 'next'
import { ContentPage } from '@/components/ContentPage'

export const metadata: Metadata = {
  title: 'About Unitro',
  description: 'Learn about Unitro and the everyday tools it brings together.',
}

const principles = [
  {
    title: 'Useful by design',
    description: 'Straightforward tools that help with common everyday tasks.',
  },
  {
    title: 'No account needed',
    description: 'Open a tool and use it without creating an account.',
  },
  {
    title: 'Clear about estimates',
    description: 'Currency conversions are indicative and may differ from the rate your provider gives you.',
  },
]

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow='A little about us'
      title='Small tools for everyday moments.'
      description='Unitro brings a few handy calculators and utilities together in one simple place.'
    >
      <section className='mb-4 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-6'>
        <h2 className='text-base font-semibold text-foreground'>Our mission</h2>
        <p className='mt-2 max-w-2xl text-sm leading-6 text-slate-600'>
          Our mission is to make everyday tasks easier with free, straightforward tools anyone can use, without unnecessary steps or sign-ups.
        </p>
      </section>
      <div className='grid gap-3 sm:grid-cols-3'>
        {principles.map(({ title, description }) => (
          <section key={title} className='rounded-2xl border border-blue-100 bg-white p-5'>
            <h2 className='text-sm font-semibold text-foreground'>{title}</h2>
            <p className='mt-2 text-sm leading-6 text-slate-600'>{description}</p>
          </section>
        ))}
      </div>
    </ContentPage>
  )
}
