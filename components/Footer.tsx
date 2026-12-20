import Link from 'next/link'
import Image from 'next/image'

const aboutLinks = [
  { href: '/about', label: 'About us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact us' },
]

const legalLinks = [
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of service' },
]

const toolLinks = [
  { href: '/split-bill', label: 'Split a bill' },
  { href: '/convert', label: 'Unit converter' },
  { href: '/currency', label: 'Currency converter' },
  { href: '/timer', label: 'Focus timer' },
]

export function Footer() {
  return (
    <footer className='mt-16 border-t border-blue-100 bg-white/85'>
      <div className='mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12'>
        <div className='grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]'>
          <div className='max-w-xs'>
            <Link href='/' className='inline-flex items-center gap-1 text-lg font-semibold tracking-tight text-foreground'>
              <Image src='/unitro-logo-4.png' alt='Unitro logo' width={24} height={24} />
              unitro<span className='text-blue-600'>.</span>
            </Link>
            <p className='mt-3 text-sm leading-6 text-slate-600'>
              Simple tools for the moments that need them. Split dinner, convert a measurement, check an exchange rate, or set a timer.
            </p>
          </div>

          <nav aria-label='Tools' className='flex flex-col items-start gap-2.5'>
            <h2 className='mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-800'>Tools</h2>
            {toolLinks.map(({ href, label }) => (
              <Link key={href} href={href} className='text-sm text-slate-600 transition hover:text-blue-700'>
                {label}
              </Link>
            ))}
          </nav>

          <nav aria-label='About Unitro' className='flex flex-col items-start gap-2.5'>
            <h2 className='mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-800'>About</h2>
            {aboutLinks.map(({ href, label }) => (
              <Link key={href} href={href} className='text-sm text-slate-600 transition hover:text-blue-700'>
                {label}
              </Link>
            ))}
          </nav>

          <nav aria-label='Policies' className='flex flex-col items-start gap-2.5'>
            <h2 className='mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-800'>Policies</h2>
            {legalLinks.map(({ href, label }) => (
              <Link key={href} href={href} className='text-sm text-slate-600 transition hover:text-blue-700'>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className='mt-9 flex flex-col gap-3 border-t border-blue-100 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between'>
          <p>Free to use · No account needed · Currency rates are estimates</p>
          <p>© Unitro</p>
        </div>
      </div>
    </footer>
  )
}
