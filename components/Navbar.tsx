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
    <header className={isHomePage ? 'absolute inset-x-0 top-0 z-50 border-b border-transparent bg-transparent' : 'relative z-50 border-b border-transparent bg-transparent'}>
      <nav aria-label='Main navigation' className='mx-auto flex min-h-[88px] w-full max-w-6xl flex-col items-stretch justify-center gap-1 px-5 py-2 sm:min-h-[72px] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0 sm:px-8'>
        <Link href='/' aria-label='Unitro home' className='flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'>
          <Image src='/unitro-logo-4.png' alt='Unitro logo' width={32} height={32} />
          <span className={`text-lg font-semibold tracking-tight ${isHomePage ? 'text-white' : 'text-foreground'}`}>unitro<span className={isHomePage ? 'text-white' : 'text-primary'}>.</span></span>
        </Link>
        <div className='flex items-center justify-between gap-1 py-1 sm:justify-start sm:py-2'>
          <Link href='/' aria-current={pathname === '/' ? 'page' : undefined} className={`hidden rounded-full px-3 py-2 text-sm transition sm:block ${isHomePage ? 'bg-white/15 font-medium text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`}>Home</Link>
          {navigation.map(({ href, label, shortLabel, icon: Icon }) => (
            <Link key={href} href={href} aria-label={label} aria-current={pathname === href ? 'page' : undefined} className={`flex shrink-0 items-center gap-1 rounded-full px-1.5 py-2 text-xs transition sm:gap-1.5 sm:px-3 sm:text-sm ${pathname === href ? 'bg-primary font-medium text-white' : isHomePage ? 'text-white hover:bg-white/15 hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`}>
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
