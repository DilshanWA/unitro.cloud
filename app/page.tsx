import Link from 'next/link'
import {
  ArrowUpRight,
  Timer,
  ReceiptText,
  ArrowLeftRight,
  Banknote
} from 'lucide-react'
import { Metadata } from 'next'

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
    accent: 'from-primary to-secondary text-white',
    number: '01',
  },
  {
    href: '/convert',
    title: 'Unit converter',
    description: 'Switch between everyday measurements in a snap.',
    detail: 'KITCHEN, LENGTH & MORE',
    icon: ArrowLeftRight,
    accent: 'from-secondary to-accent text-white',
    number: '02',
  },
  {
    href: '/currency',
    title: 'Currency',
    description: 'Check the latest exchange rate before you go.',
    detail: 'LIVE EXCHANGE RATES',
    icon: Banknote,
    accent: 'from-primary to-secondary text-white',
    number: '03',
  },
  {
    href: '/timer',
    title: 'Focus timer',
    description: 'Find your rhythm with a little time to focus.',
    detail: 'FOCUS & BREAKS',
    icon: Timer,
    accent: 'from-secondary to-accent text-white',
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
        <div className='mb-5 flex items-end justify-between gap-4'>
          <div>
            <h2 id='tools-heading' className='mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl'>What can we help with?</h2>
          </div>
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          {tools.map(({ href, title, description, detail, icon: Icon, accent, number }) => (
            <Link
              key={href}
              href={href}
              className='group rounded-[24px] border border-blue-100 bg-white/90 p-5 shadow-[0_8px_28px_rgba(37,99,235,0.05)] transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_38px_rgba(37,99,235,0.11)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:p-6'
            >
              <div className='flex items-start justify-between'>
                <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-[#2563EB] shadow-md shadow-blue-100`}>
                  <Icon size={22} strokeWidth={1.8}  color='white'/>
                </div>
                <span className='text-xs font-medium tracking-[0.16em] text-slate-400'>{number}</span>
              </div>
              <div className='mt-7 flex items-center justify-between gap-4'>
                <div>
                  <p className='text-xl font-semibold text-foreground'>{title}</p>
                  <p className='mt-2 max-w-sm text-sm leading-6 text-slate-600'>{description}</p>
                </div>
                <span className='grid h-9 w-9 shrink-0 place-items-center rounded-full border border-blue-100 text-blue-600 transition group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white'>
                  <ArrowUpRight size={17} />
                </span>
              </div>
              <p className='mt-5 text-[10px] font-semibold tracking-[0.17em] text-slate-400'>{detail}</p>
            </Link>
          ))}
        </div>
      </section>

    </main>
  )
}
