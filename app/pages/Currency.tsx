'use client'

import { useEffect, useMemo, useState } from 'react'
import { Metadata } from 'next'
import { ArrowDownUp, TrendingUp } from 'lucide-react'
import CurrencyChartBox from "@/components/CurrencyChart";
import CurrencyRateTrends from '@/components/CurrencyRateTrends'

export const metadata: Metadata = {
  title: "Free Online currency Converter",
  description:
    "Convert currencies to any other currency instantly with our free online currency converter.",
  alternates: {
    canonical: "/currency",
  },
};


type RateResponse = {
  result: string
  base_code: string
  time_last_update_utc: string
  time_next_update_unix: number
  rates: Record<string, number>
}

type CachedRates = {
  fetchedAt: number
  nextUpdateUnix: number
  updatedAt: string
  rates: Record<string, number>
}

type RequestState = 'loading' | 'ready' | 'error'

const rateCacheKey = 'unitro-world-currency-rates-v1'
const rateCacheMaxAge = 24 * 60 * 60 * 1000
const controlClass =
  'h-12 w-full rounded-xl border border-blue-100 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100'

function isCachedRates(value: unknown): value is CachedRates {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('fetchedAt' in value) ||
    !('nextUpdateUnix' in value) ||
    !('updatedAt' in value) ||
    !('rates' in value)
  ) {
    return false
  }

  const cached = value as CachedRates
  if (
    typeof cached.fetchedAt !== 'number' ||
    !Number.isFinite(cached.fetchedAt) ||
    typeof cached.nextUpdateUnix !== 'number' ||
    !Number.isFinite(cached.nextUpdateUnix) ||
    typeof cached.updatedAt !== 'string' ||
    typeof cached.rates !== 'object' ||
    cached.rates === null
  ) {
    return false
  }

  const ratesAreValid = Object.entries(cached.rates).every(
    ([code, rate]) => /^[A-Z]{3}$/.test(code) && Number.isFinite(rate) && rate > 0,
  )
  return (
    ratesAreValid &&
    Number.isFinite(cached.rates.USD) &&
    Number.isFinite(cached.rates.EUR) &&
    Date.now() >= cached.fetchedAt &&
    Date.now() - cached.fetchedAt < rateCacheMaxAge &&
    cached.nextUpdateUnix > 0 &&
    Date.now() < cached.nextUpdateUnix * 1000
  )
}

function readCachedRates() {
  const storedRates = localStorage.getItem(rateCacheKey)
  if (!storedRates) return null

  try {
    const cached: unknown = JSON.parse(storedRates)
    return isCachedRates(cached) ? cached : null
  } catch (error) {
    if (error instanceof SyntaxError) return null
    throw error
  }
}

function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value)
}

export default function Currency() {
  const [amount, setAmount] = useState('1')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [rates, setRates] = useState<Record<string, number> | null>(null)
  const [rateDate, setRateDate] = useState('')
  const [requestState, setRequestState] = useState<RequestState>('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [cacheNotice, setCacheNotice] = useState('')
  const currencyNames = useMemo(
    () => new Intl.DisplayNames(['en'], { type: 'currency' }),
    [],
  )

  useEffect(() => {
    const controller = new AbortController()
    const loadRates = async () => {
      setRequestState('loading')
      setErrorMessage('')
      try {
        let cachedRates: CachedRates | null = null
        try {
          cachedRates = readCachedRates()
        } catch {
          setCacheNotice('Saved rates are unavailable in this browser; rates may need to reload next visit.')
        }

        if (cachedRates) {
          setRates(cachedRates.rates)
          setRateDate(cachedRates.updatedAt)
          setRequestState('ready')
          return
        }

        const apiUrl = process.env.NEXT_PUBLIC_CURRENCY_API_URL
        if (!apiUrl) {
          throw new Error('Currency API URL is not configured.')
        }

        const response = await fetch(apiUrl, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Currency service returned ${response.status}.`)
        }
        const data = (await response.json()) as RateResponse
        if (
          data.result !== 'success' ||
          data.base_code !== 'USD' ||
          !data.rates ||
          typeof data.time_last_update_utc !== 'string' ||
          !Number.isFinite(data.time_next_update_unix)
        ) {
          throw new Error('The currency service returned an invalid rate list.')
        }
        const validRates = Object.fromEntries(
          Object.entries(data.rates).filter(
            ([code, value]) => /^[A-Z]{3}$/.test(code) && Number.isFinite(value) && value > 0,
          ),
        )
        if (!validRates.USD || !validRates.EUR) {
          throw new Error('The currency service returned an incomplete rate list.')
        }
        const cached: CachedRates = {
          fetchedAt: Date.now(),
          nextUpdateUnix: data.time_next_update_unix,
          updatedAt: data.time_last_update_utc,
          rates: validRates,
        }
        setRates(validRates)
        setRateDate(data.time_last_update_utc)
        setRequestState('ready')
        try {
          localStorage.setItem(rateCacheKey, JSON.stringify(cached))
          setCacheNotice('')
        } catch {
          setCacheNotice('Rates could not be saved in this browser and may need to reload next visit.')
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        setErrorMessage(error instanceof Error ? error.message : 'Could not load worldwide exchange rates.')
        setRequestState('error')
      }
    }

    void loadRates()
    return () => controller.abort()
  }, [])

  const sameCurrency = fromCurrency === toCurrency
  const fromRate = rates?.[fromCurrency]
  const toRate = rates?.[toCurrency]
  const activeRate =
    sameCurrency ? 1 : fromRate && toRate ? toRate / fromRate : null
  const activeDate = sameCurrency ? 'Same currency' : rateDate
  const activeState = sameCurrency ? 'ready' : requestState
  const parsedAmount = amount.trim() === '' ? null : Number(amount)
  const validAmount = parsedAmount !== null && Number.isFinite(parsedAmount) && parsedAmount >= 0
  const convertedAmount = validAmount && activeRate !== null ? parsedAmount * activeRate : null
  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(undefined, { maximumFractionDigits: 4 }),
    [],
  )
  const currencyOptions = useMemo(
    () =>
      Object.keys(rates ?? { USD: 1, EUR: 1 })
        .sort()
        .map((code) => ({ code, name: currencyNames.of(code) ?? code })),
    [currencyNames, rates],
  )
  const popularCurrencies = ['EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF'].filter(
    (code) => code !== fromCurrency && rates?.[code],
  )

  const swapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  return (
    <div className='mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-[minmax(0,1.00fr)_minmax(280px,1.00fr)]'>
    <section className='w-full rounded-[24px] border border-blue-100 bg-white p-5 shadow-[0_24px_70px_rgba(37,99,235,0.10)] sm:p-7'>
      <div className='flex items-start justify-between gap-4'>
        <div>
          <p className='text-sm font-semibold text-slate-800'>Quick conversion</p>
          <p className='mt-1 text-xs text-slate-500'>
            {rates ? `${currencyOptions.length} worldwide currencies · ` : 'Worldwide currencies · '}
            updated daily
          </p>
        </div>
      </div>

      <div className='relative mt-6 grid grid-cols-2 gap-x-8 gap-y-3 sm:gap-x-10'>
        <select
          aria-label='Currency to convert from'
          value={fromCurrency}
          onChange={(event) => setFromCurrency(event.currentTarget.value)}
          className={controlClass}
        >
          {currencyOptions.map(({ code, name }) => <option key={code} value={code}>{code} — {name}</option>)}
        </select>
        <select
          aria-label='Currency to convert to'
          value={toCurrency}
          onChange={(event) => setToCurrency(event.currentTarget.value)}
          className={controlClass}
        >
          {currencyOptions.map(({ code, name }) => <option key={code} value={code}>{code} — {name}</option>)}
        </select>

        <div className='min-w-0'>
          <label htmlFor='currency-amount' className='mb-2 block text-xs font-medium text-slate-600'>You have</label>
          <input
            id='currency-amount'
            type='number'
            min='0'
            step='any'
            value={amount}
            onChange={(event) => setAmount(event.currentTarget.value)}
            className='h-14 w-full rounded-xl border border-blue-100 bg-white px-3 text-xl font-semibold text-slate-800 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 sm:px-4 sm:text-2xl'
          />
        </div>

        <div className='min-w-0'>
          <label htmlFor='currency-result' className='mb-2 block text-xs font-medium text-slate-600 text-end'>You get</label>
          <div
            id='currency-result'
            aria-live='polite'
            className='flex h-14 items-center overflow-hidden rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white px-3 text-xl font-semibold text-[#0F172A] sm:px-4 sm:text-2xl'
          >
            <span className='truncate'>
              {activeState === 'error'
                ? '—'
                : convertedAmount === null
                  ? 'Enter an amount'
                  : formatCurrency(convertedAmount, toCurrency)}
            </span>
          </div>
        </div>

        <button
          type='button'
          onClick={swapCurrencies}
          aria-label='Swap currencies'
          className='absolute left-1/2 top-[50%] z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white bg-[#2563EB] text-white shadow-sm transition hover:rotate-180 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]'
        >
          <ArrowDownUp size={17} />
        </button>
      </div>

      <div className='mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100 pt-4'>
        <p aria-live='polite' className='text-xs text-slate-600'>
          {activeState === 'loading' && 'Fetching the latest rate…'}
          {activeState === 'ready' && activeRate !== null && (
            <>1 {fromCurrency} = {numberFormatter.format(activeRate)} {toCurrency} <span className='text-slate-400'>· updated {activeDate}</span></>
          )}
          {activeState === 'error' && <span role='alert' className='text-rose-700'>Rate unavailable: {errorMessage}</span>}
        </p>
      </div>
      <CurrencyRateTrends from={fromCurrency} />
      {cacheNotice && <p role='status' className='mt-3 text-xs text-amber-700'>{cacheNotice}</p>}
      <p className='mt-3 text-[11px] leading-5 text-slate-500'>
        Indicative mid-market rate for a quick estimate. Your bank or card provider may use a different rate or add fees.{' '}
      </p>
      
    </section>
    <aside className='h-fit rounded-[24px] border border-blue-100 bg-white p-5 shadow-[0_24px_70px_rgba(37,99,235,0.08)] sm:p-6'>
      <div className='flex items-start gap-3'>
        <div>
          <h2 className='text-sm font-semibold text-slate-800'>Currency Insights</h2>
          <p className='mt-1 text-xs text-slate-500'>Explore the latest trends and insights for your selected currencies.</p>
        </div>
      </div>

      <div className='mt-5 space-y-2'>
        <CurrencyChartBox from={fromCurrency} to={toCurrency} />
      </div>

      <p className='mt-4 border-t border-blue-100 pt-4 text-xs leading-5 text-slate-600'>
        Rates are indicative estimates and may differ from the rate offered by your bank or card provider.
      </p>
    </aside>
    </div>
  )
}
