'use client'

import { useEffect, useState } from 'react'

type HistoricalRate = {
  date: string
  rate: number
}

type CurrencyTrend = {
  currency: string
  rates: HistoricalRate[]
}

type Props = {
  from: string
}

type RequestState = 'loading' | 'ready' | 'error'

const currencies = ['EUR', 'GBP', 'JPY', 'CAD']
const trendColors = ['#2563EB', '#4F46E5', '#06B6D4']
const rateFormatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 4 })

function getSparklinePath(rates: HistoricalRate[]) {
  const values = rates.map(({ rate }) => rate)
  const minimum = Math.min(...values)
  const spread = Math.max(...values) - minimum

  return values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 64
      const y = spread === 0 ? 12 : 22 - ((value - minimum) / spread) * 18
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')
}

export default function CurrencyRateTrends({ from }: Props) {
  const [trends, setTrends] = useState<CurrencyTrend[]>([])
  const [requestState, setRequestState] = useState<RequestState>('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const targets = currencies.filter((currency) => currency !== from)

    async function loadTrends() {
      setRequestState('loading')
      setErrorMessage('')

      try {
        const results = await Promise.all(
          targets.map(async (currency) => {
            const params = new URLSearchParams({ from, to: currency, days: '30' })
            const response = await fetch(`/api/history?${params}`, {
              signal: controller.signal,
            })

            if (!response.ok) {
              throw new Error(`Could not load the ${currency} exchange-rate trend.`)
            }

            const result: unknown = await response.json()
            if (!Array.isArray(result)) {
              throw new Error(`The ${currency} exchange-rate history is invalid.`)
            }

            const points: unknown[] = result
            const rates = points
              .filter(
                (point): point is { date: string; rate: number } =>
                  typeof point === 'object' &&
                  point !== null &&
                  'date' in point &&
                  'rate' in point &&
                  typeof point.date === 'string' &&
                  typeof point.rate === 'number' &&
                  Number.isFinite(point.rate) &&
                  point.rate > 0,
              )
              .map(({ date, rate }) => ({ date, rate }))
              .sort((a, b) => a.date.localeCompare(b.date))

            if (rates.length < 2) {
              throw new Error(`Not enough ${currency} history is available to show a trend.`)
            }

            return { currency, rates }
          }),
        )

        if (!controller.signal.aborted) {
          setTrends(results)
          setRequestState('ready')
        }
      } catch (error) {
        if (controller.signal.aborted) return
        setErrorMessage(
          error instanceof Error ? error.message : 'Could not load popular exchange-rate trends.',
        )
        setRequestState('error')
      }
    }

    void loadTrends()
    return () => controller.abort()
  }, [from])

  return (
    <section aria-labelledby='currency-trends-heading' className='mt-5 border-t border-blue-100 pt-5'>
      <div className='mb-3'>
        <h2 id='currency-trends-heading' className='text-sm font-semibold text-foreground'>
          Quick exchange rate trends
        </h2>
        <p className='mt-1 text-xs text-slate-600'>
          Popular currencies over the last 30 days
        </p>
      </div>

      {requestState === 'loading' && (
        <div className='grid gap-2 sm:grid-cols-2' aria-label='Loading exchange-rate trends'>
          {currencies.slice(0, 4).map((currency) => (
            <div key={currency} className='h-[76px] animate-pulse rounded-xl bg-slate-100' />
          ))}
        </div>
      )}

      {requestState === 'error' && (
        <p role='alert' className='rounded-xl bg-slate-50 p-3 text-sm text-slate-600'>
          {errorMessage}
        </p>
      )}

      {requestState === 'ready' && (
        <div className='grid gap-2 sm:grid-cols-2'>
          {trends.map(({ currency, rates }, index) => {
            const firstRate = rates[0].rate
            const latestRate = rates[rates.length - 1].rate
            const change = ((latestRate - firstRate) / firstRate) * 100
            const color = trendColors[index % trendColors.length]

            return (
              <div key={currency} className='rounded-xl border border-blue-100 bg-slate-50 p-3'>
                <div className='flex items-center justify-between gap-2'>
                  <span className='text-sm font-semibold text-foreground'>{currency}</span>
                  <svg
                    aria-label={`${change >= 0 ? 'Up' : 'Down'} ${Math.abs(change).toFixed(2)} percent over 30 days`}
                    role='img'
                    viewBox='0 0 64 24'
                    className='h-6 w-16'
                  >
                    <path
                      d={getSparklinePath(rates)}
                      fill='none'
                      stroke={color}
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                    />
                  </svg>
                </div>
                <p className='mt-1 text-xs text-slate-600'>
                  1 {from} = {rateFormatter.format(latestRate)} {currency}
                </p>
                <p className='mt-1 text-xs font-medium' style={{ color }}>
                  {change >= 0 ? '+' : '−'}{Math.abs(change).toFixed(2)}% over 30 days
                </p>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
