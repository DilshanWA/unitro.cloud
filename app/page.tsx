import Link from 'next/link'
import {
  ArrowUpRight,
  Clock3,
  Coins,
  Ruler,
  Sparkles,
  Timer,
  UsersRound,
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
    accent: 'bg-[#d8f277] text-[#17210d]',
    number: '01',
  },
  {
    href: '/convert',
    title: 'Unit converter',
    description: 'Switch between everyday measurements in a snap.',
    detail: 'KITCHEN, LENGTH & MORE',
    icon: ArrowLeftRight,
    accent: 'bg-[#c6e8df] text-[#173c34]',
    number: '02',
  },
  {
    href: '/currency',
    title: 'Currency',
    description: 'Check the latest exchange rate before you go.',
    detail: 'LIVE EXCHANGE RATES',
    icon: Banknote,
    accent: 'bg-[#f5d6bd] text-[#49301c]',
    number: '03',
  },
  {
    href: '/timer',
    title: 'Focus timer',
    description: 'Find your rhythm with a little time to focus.',
    detail: 'FOCUS & BREAKS',
    icon: Timer,
    accent: 'bg-[#d9d3f5] text-[#302653]',
    number: '04',
  },
]

export default function Home() {
  return (
    <main className='mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14'>
      <section className='relative isolate overflow-hidden rounded-[30px] border border-[#263b33] bg-[#10201a] px-6 py-10 sm:px-10 sm:py-14 lg:px-14'>
        <div aria-hidden='true' className='pointer-events-none absolute -right-14 -top-20 -z-10 h-80 w-80 rounded-full bg-[#b6db6b]/10 blur-3xl' />
        <div className='max-w-2xl'>
          <h1 className='text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#f3f5ec] sm:text-6xl'>
            The little things,
            <br />
            <span className='text-[#d8f277]'>taken care of.</span>
          </h1>
          <p className='mt-5 max-w-xl text-base leading-7 text-[#aebdb2] sm:text-lg'>
            Handy tools for sharing a meal, converting a measurement, checking a rate, or getting in the zone.
          </p>
          <Link
            href='/split-bill'
            className='mt-8 inline-flex items-center gap-2 rounded-full bg-[#d8f277] px-5 py-3 text-sm font-semibold text-[#17210d] transition hover:bg-[#e4fb9a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8f277]'
          >
            Start with a bill
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div aria-hidden='true' className='absolute bottom-8 right-10 hidden rotate-[-8deg] rounded-2xl border border-[#354b3c] bg-[#172a21] p-5 shadow-2xl sm:block lg:right-16'>
          <div className='flex items-center gap-3'>
            <div className='grid h-10 w-10 place-items-center rounded-xl bg-[#d8f277] text-[#17210d]'>
              <Clock3 size={19} />
            </div>
            <div>
              <p className='text-xs text-[#9faf9e]'>A good day starts with</p>
              <p className='mt-0.5 text-sm font-medium text-[#f3f5ec]'>one less little thing.</p>
            </div>
          </div>
          <div className='mt-5 h-1.5 w-56 overflow-hidden rounded-full bg-[#293c30]'>
            <div className='h-full w-2/3 rounded-full bg-[#d8f277]' />
          </div>
        </div>
      </section>

      <section aria-labelledby='tools-heading' className='mt-12'>
        <div className='mb-5 flex items-end justify-between gap-4'>
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.18em] text-[#9aaa9d]'>Your toolkit</p>
            <h2 id='tools-heading' className='mt-2 text-2xl font-semibold tracking-tight text-[#f3f5ec] sm:text-3xl'>What can we help with?</h2>
          </div>
          <p className='hidden text-sm text-[#9aaa9d] sm:block'>Four useful things. Nothing extra.</p>
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          {tools.map(({ href, title, description, detail, icon: Icon, accent, number }) => (
            <Link
              key={href}
              href={href}
              className='group rounded-[24px] border border-[#273a32] bg-[#101c17] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#52664b] hover:bg-[#14231c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8f277] sm:p-6'
            >
              <div className='flex items-start justify-between'>
                <div className={`grid h-12 w-12 place-items-center rounded-2xl ${accent}`}>
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <span className='text-xs font-medium tracking-[0.16em] text-[#718278]'>{number}</span>
              </div>
              <div className='mt-7 flex items-center justify-between gap-4'>
                <div>
                  <p className='text-xl font-semibold text-[#f0f3e9]'>{title}</p>
                  <p className='mt-2 max-w-sm text-sm leading-6 text-[#a7b5aa]'>{description}</p>
                </div>
                <span className='grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#34473b] text-[#c8d6ca] transition group-hover:border-[#d8f277] group-hover:bg-[#d8f277] group-hover:text-[#17210d]'>
                  <ArrowUpRight size={17} />
                </span>
              </div>
              <p className='mt-5 text-[10px] font-semibold tracking-[0.17em] text-[#849587]'>{detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className='mt-12 flex flex-col gap-2 border-t border-[#23352d] pt-5 text-xs text-[#829187] sm:flex-row sm:items-center sm:justify-between'>
        <span>Made for the little things.</span>
        <span>Take a breath. You’ve got this.</span>
      </footer>
    </main>
  )
}
