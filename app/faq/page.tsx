import type { Metadata } from 'next'
import { ContentPage } from '@/components/ContentPage'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about Unitro tools.',
}

const questions = [
  {
    question: 'Is Unitro free to use?',
    answer: 'Yes. The tools are available to use without an account.',
  },
  {
    question: 'How does the bill splitter work?',
    answer: 'Add people and either enter shared items or choose an even split. You can also add tax and tip, select a currency, and mark who has settled.',
  },
  {
    question: 'Are currency conversions exact?',
    answer: 'No. The converter provides an estimate using the latest rates available to Unitro. Banks and payment providers may use different rates or add fees.',
  },
  {
    question: 'Can I set a timer for seconds or hours?',
    answer: 'Yes. Choose a focus duration in hours, minutes, and seconds, or use one of the quick minute presets. Short and long break timers are also available.',
  },
  {
    question: 'Does Unitro save the values I enter?',
    answer: 'The bill, unit, and timer tools process your entries in your browser and do not save them to a Unitro account. The currency converter stores a cache of exchange rates in your browser.',
  },
]

export default function FaqPage() {
  return (
    <ContentPage
      eyebrow='Helpful answers'
      title='Frequently asked questions'
      description='A few quick answers about using Unitro.'
    >
      <div className='space-y-3'>
        {questions.map(({ question, answer }) => (
          <details key={question} className='group rounded-2xl border border-blue-100 bg-white p-5'>
            <summary className='cursor-pointer list-none pr-6 text-sm font-semibold text-foreground marker:hidden'>
              {question}
              <span aria-hidden='true' className='float-right text-blue-600 transition group-open:rotate-45'>+</span>
            </summary>
            <p className='mt-3 text-sm leading-6 text-slate-600'>{answer}</p>
          </details>
        ))}
      </div>
    </ContentPage>
  )
}
