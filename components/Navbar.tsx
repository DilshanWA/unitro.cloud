import Link from 'next/link'
import { Coins, Ruler, Timer, UsersRound } from 'lucide-react'
import Image from 'next/image'

const navigation = [
  { href: '/split-bill', label: 'Split bill', shortLabel: 'Split', icon: UsersRound },
  { href: '/convert', label: 'Convert', shortLabel: 'Units', icon: Ruler },
  { href: '/currency', label: 'Currency', shortLabel: 'Money', icon: Coins },
  { href: '/timer', label: 'Focus timer', shortLabel: 'Focus', icon: Timer },
]

export function Navbar() {
  return (
    <header className='sticky top-0 z-50 border-b border-[#20332a] bg-[#0a1510]/95 backdrop-blur-xl'>
      <nav aria-label='Main navigation' className='mx-auto flex min-h-[104px] w-full max-w-6xl flex-col items-stretch justify-center gap-1 px-5 py-2 sm:min-h-[68px] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0 sm:px-8'>
        <Link href='/' aria-label='Unitro home' className='flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8f277]'>
          <Image src='/unitro-logo-1.png' alt='Unitro logo' width={32} height={32} className='rounded-xl' />
          <span className='text-lg font-semibold tracking-tight text-[#f3f5ec]'>unitro<span className='text-[#d8f277]'>.</span></span>
        </Link>
        <div className='flex items-center justify-between gap-1 py-1 sm:justify-start sm:py-2'>
          <Link href='/' className='hidden rounded-full px-3 py-2 text-sm text-[#aab8ad] transition hover:bg-[#15241c] hover:text-white sm:block'>Home</Link>
          {navigation.map(({ href, label, shortLabel, icon: Icon }) => (
            <Link key={href} href={href} aria-label={label} className='flex shrink-0 items-center gap-1 rounded-full px-1.5 py-2 text-xs text-[#aab8ad] transition hover:bg-[#15241c] hover:text-[#d8f277] sm:gap-1.5 sm:px-3 sm:text-sm'>
              <Icon size={15} />
              <span className='sm:hidden'>{shortLabel}</span>
              <span className='hidden sm:inline'>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
