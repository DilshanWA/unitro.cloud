'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import { ArrowDownUp, ChevronDown } from 'lucide-react'

export const metadata: Metadata = {
  title: "Free Online Unit Converter",
  description:
    "Convert length, weight, temperature and cooking measurements instantly with Unitro's free online unit converter.",
  alternates: {
    canonical: "/convert",
  },
};

const measurementFactors = {
  Cooking: {
    teaspoon: 4.92892159,
    tablespoon: 14.7867648,
    'fluid ounce': 29.5735296,
    cup: 236.588237,
    pint: 473.176473,
    quart: 946.352946,
    gallon: 3785.41178,
    milliliter: 1,
    liter: 1000,
  },
  Length: {
    millimeter: 1,
    centimeter: 10,
    meter: 1000,
    kilometer: 1_000_000,
    inch: 25.4,
    foot: 304.8,
    yard: 914.4,
    mile: 1_609_344,
  },
  Weight: {
    milligram: 1,
    gram: 1000,
    kilogram: 1_000_000,
    ounce: 28_349.523125,
    pound: 453_592.37,
  },
} as const

const temperatureUnits = ['Celsius', 'Fahrenheit', 'Kelvin'] as const
type MeasurementCategory = keyof typeof measurementFactors
type Category = MeasurementCategory | 'Temperature'
type MeasurementUnit = {
  [Key in MeasurementCategory]: keyof (typeof measurementFactors)[Key]
}[MeasurementCategory]
type Unit = MeasurementUnit | (typeof temperatureUnits)[number]

const formatNumber = (value: number) => Number(value.toFixed(8)).toString()
const controlClass =
  'h-12 w-full appearance-none rounded-xl border border-[#30453a] bg-[#0d1913] px-3 pr-9 text-sm text-[#f3f5ec] outline-none transition focus:border-[#a8cb6a]'

function convertValue(value: number, category: Category, from: Unit, to: Unit) {
  if (category === 'Temperature') {
    const celsius =
      from === 'Celsius'
        ? value
        : from === 'Fahrenheit'
          ? ((value - 32) * 5) / 9
          : value - 273.15
    return to === 'Celsius'
      ? celsius
      : to === 'Fahrenheit'
        ? (celsius * 9) / 5 + 32
        : celsius + 273.15
  }

  const factors = measurementFactors[category] as Record<string, number>
  return (value * factors[from]) / factors[to]
}

export default function Convert() {
  const [category, setCategory] = useState<Category>('Cooking')
  const [amount, setAmount] = useState('1')
  const [fromUnit, setFromUnit] = useState<Unit>('teaspoon')
  const [toUnit, setToUnit] = useState<Unit>('tablespoon')
  const [copyMessage, setCopyMessage] = useState('Tap the result to copy')

  const units: Unit[] =
    category === 'Temperature'
      ? [...temperatureUnits]
      : (Object.keys(measurementFactors[category]) as Unit[])
  const parsedAmount = amount.trim() === '' ? null : Number(amount)
  const amountIsValid = parsedAmount !== null && Number.isFinite(parsedAmount)
  const result =
    amountIsValid && units.includes(fromUnit) && units.includes(toUnit)
      ? convertValue(parsedAmount, category, fromUnit, toUnit)
      : null

  const updateCategory = (nextCategory: Category) => {
    const nextUnits: Unit[] =
      nextCategory === 'Temperature'
        ? [...temperatureUnits]
        : (Object.keys(measurementFactors[nextCategory]) as Unit[])
    setCategory(nextCategory)
    setFromUnit(nextUnits[0])
    setToUnit(nextUnits[1])
    setCopyMessage('Tap the result to copy')
  }

  const copyResult = async () => {
    if (result === null || parsedAmount === null) {
      setCopyMessage('Enter a valid amount first')
      return
    }

    try {
      await navigator.clipboard.writeText(
        `${formatNumber(parsedAmount)} ${fromUnit} = ${formatNumber(result)} ${toUnit}`,
      )
      setCopyMessage('Copied to clipboard')
    } catch {
      setCopyMessage('Could not copy. Check clipboard permissions.')
    }
  }

  return (
    <section className='mx-auto w-full max-w-2xl rounded-[24px] border border-[#293d32] bg-[#101c16] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-7'>
      <div>
        <label htmlFor='measurement-category' className='mb-2 block text-xs text-[#aebdb2]'>Convert</label>
        <div className='relative'>
          <select
            id='measurement-category'
            value={category}
            onChange={(event) => updateCategory(event.currentTarget.value as Category)}
            className={controlClass}
          >
            {[...Object.keys(measurementFactors), 'Temperature'].map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <ChevronDown aria-hidden='true' className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#91aaa5]' size={18} />
        </div>
      </div>

      <div className='mt-5'>
        <label htmlFor='measurement-amount' className='mb-2 block text-xs text-[#aebdb2]'>Amount</label>
        <input
          id='measurement-amount'
          type='number'
          step='any'
          value={amount}
          onChange={(event) => {
            setAmount(event.currentTarget.value)
            setCopyMessage('Tap the result to copy')
          }}
          className='h-16 w-full rounded-xl border border-[#30453a] bg-[#0d1913] px-4 text-2xl font-semibold text-[#f3f5ec] outline-none transition focus:border-[#a8cb6a]'
        />
      </div>

      <div className='mt-5 grid grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] items-end gap-2 sm:gap-3'>
        <div className='min-w-0'>
          <label htmlFor='from-unit' className='mb-2 block text-xs text-[#aebdb2]'>From</label>
          <div className='relative'>
            <select id='from-unit' value={fromUnit} onChange={(event) => setFromUnit(event.currentTarget.value as Unit)} className={controlClass}>
              {units.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
            </select>
            <ChevronDown aria-hidden='true' className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#91aaa5]' size={18} />
          </div>
        </div>
        <button
          type='button'
          onClick={() => {
            setFromUnit(toUnit)
            setToUnit(fromUnit)
            setCopyMessage('Tap the result to copy')
          }}
          aria-label='Swap units'
          className='grid h-11 w-11 place-items-center rounded-xl border border-[#30453a] bg-[#0d1913] text-[#d8f277] transition hover:border-[#a8cb6a]'
        >
          <ArrowDownUp size={17} />
        </button>
        <div className='min-w-0'>
          <label htmlFor='to-unit' className='mb-2 block text-xs text-[#aebdb2]'>To</label>
          <div className='relative'>
            <select id='to-unit' value={toUnit} onChange={(event) => setToUnit(event.currentTarget.value as Unit)} className={controlClass}>
              {units.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
            </select>
            <ChevronDown aria-hidden='true' className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#91aaa5]' size={18} />
          </div>
        </div>
      </div>

      <button
        type='button'
        onClick={copyResult}
        disabled={result === null}
        aria-live='polite'
        className='mt-5 block w-full rounded-2xl border border-[#536746] bg-[#1c2b1d] p-5 text-left text-[#f3f5ec] transition hover:border-[#9dbb61] disabled:cursor-not-allowed disabled:opacity-60'
      >
        <span className='block text-xs text-[#aab8ad]'>
          {amountIsValid ? `${formatNumber(parsedAmount)} ${fromUnit} equals` : 'Enter a valid amount'}
        </span>
        <span className='mt-1 block break-words text-3xl font-semibold leading-tight text-[#e4f69f]'>
          {result === null ? '—' : `${formatNumber(result)} ${toUnit}`}
        </span>
        <span className='mt-3 block text-right text-[11px] text-[#a5b993]'>{copyMessage}</span>
      </button>
      <p className='mt-4 text-[11px] leading-5 text-[#829187]'>Cooking measures use US customary volume. Results are rounded for readability.</p>
    </section>
  )
}
