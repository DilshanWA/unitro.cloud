'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Banknote, Timer, ReceiptText, ArrowLeftRight } from 'lucide-react'
import Image from 'next/image'

const navigation = [
  { href: '/split-bill', label: 'Split bill', shortLabel: 'Split', icon: ReceiptText },
  { href: '/convert', label: 'Convert', shortLabel: 'Units', icon: ArrowLeftRight },
  { href: '/currency', label: 'Currency', shortLabel: 'Money', icon: Banknote },
  { href: '/timer', label: 'Focus timer', shortLabel: 'Focus', icon: Timer },
]

export function Navbar() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  return (
    <header className={`z-50 border-b border-transparent bg-transparent ${isHomePage ? 'absolute inset-x-0 top-0' : 'relative'}`}>
      <nav aria-label='Main navigation' className='mx-auto flex min-h-[88px] w-full max-w-6xl flex-col items-stretch justify-center gap-1 px-5 py-2 sm:min-h-[72px] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0 sm:px-8'>
        <Link href='/' aria-label='Unitro home' className='flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'>
          <Image src='/unitro-logo-5.png' alt='Unitro logo' width={32} height={32} />
          <span className='text-lg font-semibold tracking-tight text-white'>unitro<span className='text-white/50'>.</span></span>
        </Link>
        <div className='flex items-center justify-between gap-1 py-1 sm:justify-start sm:py-2'>
          <Link href='/' aria-current={pathname === '/' ? 'page' : undefined} className={`hidden rounded-full px-3 py-2 text-sm transition sm:block ${pathname === '/' ? 'bg-white/10 font-medium text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}>Home</Link>
          {navigation.map(({ href, label, shortLabel, icon: Icon }) => (
            <Link key={href} href={href} aria-label={label} aria-current={pathname === href ? 'page' : undefined} className={`flex shrink-0 items-center gap-1 rounded-full px-1.5 py-2 text-xs transition sm:gap-1.5 sm:px-3 sm:text-sm ${pathname === href ? 'bg-white/10 font-medium text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={15} strokeWidth={1.8} />
              <span className='sm:hidden'>{shortLabel}</span>
              <span className='hidden sm:inline'>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
