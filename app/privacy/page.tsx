import type { Metadata } from 'next'
import { ContentPage } from '@/components/ContentPage'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Unitro handles information when you use its tools.',
}

const sectionClass = 'rounded-2xl border border-blue-100 bg-white p-5 sm:p-6'

export default function PrivacyPage() {
  return (
    <ContentPage
      eyebrow='Your information'
      title='Privacy policy'
      description='A plain-language overview of what happens when you use Unitro.'
    >
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Information you enter</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          Bill details, unit values, and timer settings are handled in your browser and are not sent to or saved by Unitro. The tools do not require an account.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Currency rates</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          The currency converter requests exchange-rate data from the rate service configured for Unitro. A copy of the rates and their update times may be stored in your browser so they can be reused until they expire. The amount you enter is converted in your browser.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Site analytics</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          Unitro includes Vercel Analytics to understand general site usage. Vercel may process technical or usage information as described in its{' '}
          <a href='https://vercel.com/legal/privacy-policy' className='font-medium text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-blue-900'>
            privacy policy
          </a>.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className='text-base font-semibold text-foreground'>Contact form</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>
          If you send a message through the contact form, Unitro stores the name, email address, and message so it can be reviewed and answered. Your email address is also used as the reply-to address for the notification.
        </p>
      </section>
    </ContentPage>
  )
}
