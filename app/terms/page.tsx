import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentPage } from '@/components/ContentPage'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using Unitro tools and information.',
}

const sectionClass = 'rounded-2xl border border-blue-100 bg-white p-5 sm:p-6'

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow='Using Unitro'
      title='Terms of service'
      description='A few important notes about using these everyday tools.'
    >
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>For general information</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          Unitro provides calculators and conversions for convenience. Results depend on the values you enter and are not professional, financial, or legal advice. Check important calculations before relying on them.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Currency estimates</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          Exchange rates are indicative and may be delayed or differ from the rates used by banks, card issuers, or payment providers. Confirm the final rate and any fees with your provider before making a transaction.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Your use of the tools</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          You are responsible for checking the inputs and results that matter to you. Unitro is provided as available, and its tools or information may change over time.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Questions?</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          Visit the <Link href='/contact' className='font-medium text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-blue-900'>Contact us</Link> page to send a message.
        </p>
      </section>
    </ContentPage>
  )
}
