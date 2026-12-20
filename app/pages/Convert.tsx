'use client'

import { useState } from 'react'
import { ArrowDownUp, ChevronDown } from 'lucide-react'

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
  'h-12 w-full appearance-none rounded-xl border border-blue-100 bg-white px-3 pr-9 text-sm text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
const referenceConversions: Record<Category, { amount: number; from: Unit; to: Unit }[]> = {
  Cooking: [
    { amount: 1, from: 'teaspoon', to: 'milliliter' },
    { amount: 1, from: 'cup', to: 'milliliter' },
    { amount: 1, from: 'liter', to: 'cup' },
  ],
  Length: [
    { amount: 1, from: 'inch', to: 'centimeter' },
    { amount: 1, from: 'foot', to: 'meter' },
    { amount: 1, from: 'mile', to: 'kilometer' },
  ],
  Weight: [
    { amount: 1, from: 'ounce', to: 'gram' },
    { amount: 1, from: 'pound', to: 'kilogram' },
    { amount: 1, from: 'kilogram', to: 'pound' },
  ],
  Temperature: [
    { amount: 0, from: 'Celsius', to: 'Fahrenheit' },
    { amount: 100, from: 'Celsius', to: 'Fahrenheit' },
    { amount: 0, from: 'Celsius', to: 'Kelvin' },
  ],
}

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
    <div className='grid w-full gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.75fr)]'>
    <section className='w-full rounded-[24px] border border-blue-100 bg-white p-5 shadow-[0_24px_70px_rgba(37,99,235,0.1)] sm:p-7'>
      <div>
        <label htmlFor='measurement-category' className='mb-2 block text-xs font-medium text-slate-600'>Convert</label>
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
          <ChevronDown aria-hidden='true' className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500' size={18} />
        </div>
      </div>

      <div className='mt-5'>
        <label htmlFor='measurement-amount' className='mb-2 block text-xs font-medium text-slate-600'>Amount</label>
        <input
          id='measurement-amount'
          type='number'
          step='any'
          value={amount}
          onChange={(event) => {
            setAmount(event.currentTarget.value)
            setCopyMessage('Tap the result to copy')
          }}
          className='h-16 w-full rounded-xl border border-blue-100 bg-white px-4 text-2xl font-semibold text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
        />
      </div>

      <div className='mt-5 grid grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] items-end gap-2 sm:gap-3'>
        <div className='min-w-0'>
          <label htmlFor='from-unit' className='mb-2 block text-xs font-medium text-slate-600'>From</label>
          <div className='relative'>
            <select id='from-unit' value={fromUnit} onChange={(event) => setFromUnit(event.currentTarget.value as Unit)} className={controlClass}>
              {units.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
            </select>
            <ChevronDown aria-hidden='true' className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500' size={18} />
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
          className='grid h-11 w-11 place-items-center rounded-xl border border-blue-100 bg-white text-blue-600 transition hover:border-blue-300 hover:bg-blue-50'
        >
          <ArrowDownUp size={17} />
        </button>
        <div className='min-w-0'>
          <label htmlFor='to-unit' className='mb-2 block text-xs font-medium text-slate-600'>To</label>
          <div className='relative'>
            <select id='to-unit' value={toUnit} onChange={(event) => setToUnit(event.currentTarget.value as Unit)} className={controlClass}>
              {units.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
            </select>
            <ChevronDown aria-hidden='true' className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500' size={18} />
          </div>
        </div>
      </div>

      <button
        type='button'
        onClick={copyResult}
        disabled={result === null}
        aria-live='polite'
        className='mt-5 block w-full rounded-2xl border border-[#2563EB] bg-gradient-to-r from-blue-700 to-blue-500 p-5 text-left text-white shadow-md shadow-blue-100 transition hover:from-blue-800 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60'
      >
        <span className='block text-xs text-white'>
          {amountIsValid ? `${formatNumber(parsedAmount)} ${fromUnit} equals` : 'Enter a valid amount'}
        </span>
        <span className='mt-1 block break-words text-3xl font-semibold leading-tight text-white'>
          {result === null ? '—' : `${formatNumber(result)} ${toUnit}`}
        </span>
        <span className='mt-3 block text-right text-[11px] text-white'>{copyMessage}</span>
      </button>
      <p className='mt-4 text-[11px] leading-5 text-slate-500'>Cooking measures use US customary volume. Results are rounded for readability.</p>
    </section>
    <aside className='h-fit rounded-[24px] border border-blue-100 bg-white p-5 shadow-[0_24px_70px_rgba(37,99,235,0.08)] sm:p-6'>
      <div className='flex items-center gap-3'>
        <div className='grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#4F46E5] text-white'>
          <ArrowDownUp size={18} />
        </div>
        <div>
          <h2 className='text-sm font-semibold text-slate-800'>Quick reference</h2>
          <p className='mt-1 text-xs text-slate-600'>Common {category.toLowerCase()} conversions</p>
        </div>
      </div>

      <div className='mt-5 space-y-2'>
        {referenceConversions[category].map((conversion) => {
          const value = convertValue(
            conversion.amount,
            category,
            conversion.from,
            conversion.to,
          )

          return (
            <button
              key={`${conversion.amount}-${conversion.from}-${conversion.to}`}
              type='button'
              onClick={() => {
                setAmount(String(conversion.amount))
                setFromUnit(conversion.from)
                setToUnit(conversion.to)
                setCopyMessage('Tap the result to copy')
              }}
              className='w-full rounded-xl border border-blue-100 bg-slate-50 p-3 text-left text-slate-800 transition hover:border-blue-300 hover:bg-blue-50'
            >
              <span className='block text-xs text-slate-600'>Quick convert</span>
              <span className='mt-1 block text-sm font-semibold text-slate-800'>
                {formatNumber(conversion.amount)} {conversion.from} = {formatNumber(value)} {conversion.to}
              </span>
            </button>
          )
        })}
      </div>
      <p className='mt-4 border-t border-blue-100 pt-4 text-xs leading-5 text-slate-600'>
        Select an example to load it into the converter.
      </p>
    </aside>
    </div>
  )
}
