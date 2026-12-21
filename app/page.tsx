import Link from 'next/link'
import {
  ArrowUpRight,
  Timer,
  ReceiptText,
  ArrowLeftRight,
  Banknote
} from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Free Online Tools & Calculators",
  description:
    "Free online unit converters, currency converters, calculators and timers for everyday tasks.",
  alternates: {
    canonical: "https://unitro.cloud",
  },
};


const tools = [
  {
    href: '/split-bill',
    title: 'Split a bill',
    description: 'Make group dinners and shared plans feel effortless.',
    detail: 'ITEMIZED OR EVEN',
    icon: ReceiptText,
    number: '01',
  },
  {
    href: '/convert',
    title: 'Unit converter',
    description: 'Switch between everyday measurements in a snap.',
    detail: 'KITCHEN, LENGTH & MORE',
    icon: ArrowLeftRight,
    number: '02',
  },
  {
    href: '/currency',
    title: 'Currency',
    description: 'Check the latest exchange rate before you go.',
    detail: 'LIVE EXCHANGE RATES',
    icon: Banknote,
    number: '03',
  },
  {
    href: '/timer',
    title: 'Focus timer',
    description: 'Find your rhythm with a little time to focus.',
    detail: 'FOCUS & BREAKS',
    icon: Timer,
    number: '04',
  },
]

export default function Home() {
  return (
    <main className='w-full pb-20'>
      <section
        aria-labelledby='home-hero-heading'
        className='w-full bg-[#2563EB] px-5 pb-12 pt-28 text-white sm:px-8 sm:pb-16 sm:pt-32'
      >
        <div className='mx-auto max-w-6xl px-10'>
          <p className='text-xs font-semibold uppercase tracking-[0.18em] text-white/85'>
            Everyday tools, made simple
          </p>
          <h1 id='home-hero-heading' className='mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl'>
            Make everyday tasks easier.
          </h1>
          <p className='mt-4 max-w-2xl text-base leading-7 text-white/90'>
            Convert units, split bills, check exchange rates, and make time to focus—all in one place.
          </p>
          <Link
            href='#tools-heading'
            className='mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#2563EB] transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
          >
            Explore tools
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section aria-labelledby='tools-heading' className='mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-12'>
        <div className='mb-6 flex flex-col gap-2 sm:mb-7 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <h2 id='tools-heading' className='text-2xl font-semibold tracking-tight text-foreground sm:text-3xl'>What can we help with?</h2>
          </div>
          <p className='max-w-sm text-sm leading-6 text-slate-600'>Simple tools for everyday tasks.</p>
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          {tools.map(({ href, title, description, detail, icon: Icon, number }) => (
            <Link
              key={href}
              href={href}
              className='group flex min-h-44 items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:p-6'
            >
              <div className='flex min-w-0 items-start gap-4'>
                <span className='grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700'>
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <div className='min-w-0'>
                  <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                    <span className='text-xs font-medium text-[#94A3B8]'>{number}</span>
                    <p className='text-lg font-semibold tracking-tight text-foreground'>{title}</p>
                  </div>
                  <p className='mt-2 text-sm leading-6 text-slate-600'>{description}</p>
                  <p className='mt-4 text-[10px] font-semibold tracking-[0.14em] text-[#94A3B8]'>{detail}</p>
                </div>
              </div>
              <ArrowUpRight size={17} className='mt-1 shrink-0 text-[#94A3B8] transition group-hover:text-blue-600' />
            </Link>
          ))}
        </div>
      </section>

    </main>
  )
}
