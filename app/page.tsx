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
    <main className='w-full bg-[#080b10] pb-16'>
      <section
        aria-labelledby='home-hero-heading'
        className='relative isolate overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.13),_transparent_55%),linear-gradient(180deg,_#080b10_0%,_#0b1017_100%)] px-5 pb-16 pt-36 text-white sm:px-8 sm:pb-20 sm:pt-40'
      >
        <div aria-hidden='true' className='pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl' />
        <div className='relative mx-auto flex w-full max-w-6xl flex-col items-center text-center'>

          <h1 id='home-hero-heading' className='mt-7 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl'>
            Make everyday
            <span className='block text-white/65'>feel effortless.</span>
          </h1>
          <p className='mt-6 max-w-xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8'>
            The little things add up. Convert, split, check, and focus with simple tools that get out of your way.
          </p>
          <Link
            href='#tools-heading'
            className='mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#080b10] transition hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
          >
            Explore the tools
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section aria-labelledby='tools-heading' className='mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16'>
        <div className='mb-7 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40'>The toolkit</p>
            <h2 id='tools-heading' className='text-2xl font-semibold tracking-tight text-white sm:text-3xl'>A little help, right when you need it.</h2>
          </div>
          <p className='max-w-sm text-sm leading-6 text-white/45'>Everything useful. Nothing extra.</p>
        </div>

        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {tools.map(({ href, title, description, detail, icon: Icon, number }) => (
            <Link
              key={href}
              href={href}
              className='group flex min-h-56 flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-6'
            >
              <div className='flex items-center justify-between'>
                <span className='grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-white/85'>
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className='text-xs font-medium tabular-nums text-white/30'>{number}</span>
              </div>
              <div className='mt-6'>
                <p className='text-base font-semibold tracking-tight text-white'>{title}</p>
                <p className='mt-2 min-h-12 text-sm leading-6 text-white/50'>{description}</p>
              </div>
              <div className='mt-auto flex items-center justify-between border-t border-white/[0.08] pt-4'>
                <span className='text-[10px] font-semibold tracking-[0.12em] text-white/35'>{detail}</span>
                <ArrowUpRight size={16} className='text-white/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white' />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  )
}
