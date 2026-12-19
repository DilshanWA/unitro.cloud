'use client'

import { useMemo, useState } from 'react'
import { Metadata } from 'next'
import { Check, Copy, Plus, Trash2, UsersRound } from 'lucide-react'

export const metadata: Metadata = {
  title: "Free Split Bill Calculator",
  description:
    "Easily split bills with friends and family using our free online bill splitter.",
  alternates: {
    canonical: "/split-bill",
  },
};


type Person = { id: string; name: string }
type BillItem = { id: string; name: string; amount: string; personIds: string[] }
type SplitMode = 'items' | 'even'

const currencies = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'INR', 'JPY']
const inputClass =
  'h-11 w-full rounded-xl border border-[#30453a] bg-[#0d1913] px-3 text-sm text-[#f3f5ec] outline-none transition placeholder:text-[#718177] focus:border-[#a8cb6a]'
const subtleButtonClass =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#30453a] px-3 text-sm font-medium text-[#c5d2c7] transition hover:border-[#66804c] hover:bg-[#19281f] hover:text-[#e3f39b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8f277]'

export default function Splitbills() {
  const [people, setPeople] = useState<Person[]>([
    { id: 'you', name: 'You' },
    { id: 'friend', name: 'Friend' },
  ])
  const [items, setItems] = useState<BillItem[]>([
    { id: 'item-1', name: '', amount: '', personIds: [] },
  ])
  const [mode, setMode] = useState<SplitMode>('items')
  const [evenTotal, setEvenTotal] = useState('')
  const [tipPercent, setTipPercent] = useState('15')
  const [taxPercent, setTaxPercent] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [settledIds, setSettledIds] = useState<string[]>([])
  const [copyMessage, setCopyMessage] = useState('')

  const formatter = useMemo(
    () => new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 2 }),
    [currency],
  )

  const calculations = useMemo(() => {
    const subtotals = new Map(people.map((person) => [person.id, 0]))

    if (mode === 'even') {
      const total = Number(evenTotal)
      const validTotal = Number.isFinite(total) && total > 0 ? total : 0
      const share = people.length > 0 ? validTotal / people.length : 0
      for (const person of people) subtotals.set(person.id, share)
    } else {
      for (const item of items) {
        const amount = Number(item.amount)
        if (!Number.isFinite(amount) || amount <= 0) continue
        const assignedPeople = item.personIds.length
          ? people.filter((person) => item.personIds.includes(person.id))
          : people
        if (assignedPeople.length === 0) continue
        const share = amount / assignedPeople.length
        for (const person of assignedPeople) {
          subtotals.set(person.id, (subtotals.get(person.id) ?? 0) + share)
        }
      }
    }

    const subtotal = [...subtotals.values()].reduce((total, amount) => total + amount, 0)
    const taxRate = Number(taxPercent)
    const tipRate = Number(tipPercent)
    const tax = subtotal * (Number.isFinite(taxRate) && taxRate > 0 ? taxRate / 100 : 0)
    const tip = (subtotal + tax) * (Number.isFinite(tipRate) && tipRate > 0 ? tipRate / 100 : 0)
    const total = subtotal + tax + tip
    const shares = people.map((person) => {
      const personSubtotal = subtotals.get(person.id) ?? 0
      return {
        ...person,
        subtotal: personSubtotal,
        total: subtotal > 0 ? (personSubtotal / subtotal) * total : 0,
      }
    })

    return { subtotal, tax, tip, total, shares }
  }, [evenTotal, items, mode, people, taxPercent, tipPercent])

  const addPerson = () => {
    const id = crypto.randomUUID()
    setPeople((current) => [...current, { id, name: `Guest ${current.length + 1}` }])
    setCopyMessage('')
  }

  const removePerson = (id: string) => {
    if (people.length <= 1) return
    setPeople((current) => current.filter((person) => person.id !== id))
    setItems((current) =>
      current.map((item) => ({
        ...item,
        personIds: item.personIds.filter((personId) => personId !== id),
      })),
    )
    setSettledIds((current) => current.filter((personId) => personId !== id))
    setCopyMessage('')
  }

  const addItem = () => {
    setItems((current) => [
      ...current,
      { id: crypto.randomUUID(), name: '', amount: '', personIds: [] },
    ])
    setCopyMessage('')
  }

  const updateItem = (id: string, updates: Partial<BillItem>) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...updates } : item)))
    setCopyMessage('')
  }

  const copyShares = async () => {
    const text = [
      'Unitro bill split',
      ...calculations.shares.map(
        (person) => `${person.name || 'Guest'}: ${formatter.format(person.total)}`,
      ),
      `Total: ${formatter.format(calculations.total)}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopyMessage('Split copied to clipboard.')
    } catch {
      setCopyMessage('Could not copy. Check your browser clipboard permissions.')
    }
  }

  return (
    <div className='grid gap-5 lg:grid-cols-[1.25fr_0.75fr]'>
      <section className='space-y-5'>
        <div className='rounded-[22px] border border-[#293d32] bg-[#101c16] p-5 sm:p-6'>
          <div className='flex items-center justify-between gap-4'>
            <div>
              <p className='text-sm font-semibold text-[#eff3e8]'>Who’s at the table?</p>
              <p className='mt-1 text-xs text-[#99aa9d]'>Add everyone sharing this bill.</p>
            </div>
            <UsersRound size={19} className='text-[#d8f277]' />
          </div>
          <div className='mt-4 space-y-2'>
            {people.map((person) => (
              <div key={person.id} className='flex items-center gap-2'>
                <input
                  aria-label='Person name'
                  value={person.name}
                  onChange={(event) => {
                    const name = event.currentTarget.value
                    setPeople((current) =>
                      current.map((entry) =>
                        entry.id === person.id ? { ...entry, name } : entry,
                      ),
                    )
                    setCopyMessage('')
                  }}
                  className={inputClass}
                  maxLength={32}
                />
                <button
                  type='button'
                  onClick={() => removePerson(person.id)}
                  disabled={people.length <= 1}
                  aria-label={`Remove ${person.name || 'guest'}`}
                  className='grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[#899b8e] transition hover:bg-[#2b201d] hover:text-[#f0a18d] disabled:cursor-not-allowed disabled:opacity-30'
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <button type='button' onClick={addPerson} className={`${subtleButtonClass} mt-3`}>
            <Plus size={16} />
            Add person
          </button>
        </div>

        <div className='rounded-[22px] border border-[#293d32] bg-[#101c16] p-5 sm:p-6'>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div>
              <p className='text-sm font-semibold text-[#eff3e8]'>How should we split?</p>
              <p className='mt-1 text-xs text-[#99aa9d]'>Choose what works for this bill.</p>
            </div>
            <div className='flex rounded-xl border border-[#30453a] bg-[#0d1913] p-1'>
              {([
                ['items', 'By items'],
                ['even', 'Even split'],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type='button'
                  onClick={() => {
                    setMode(value)
                    setCopyMessage('')
                  }}
                  aria-pressed={mode === value}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    mode === value
                      ? 'bg-[#d8f277] text-[#17210d]'
                      : 'text-[#aab8ad] hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {mode === 'even' ? (
            <div className='mt-5 max-w-sm'>
              <label htmlFor='even-total' className='mb-2 block text-xs text-[#aebdb2]'>Bill amount</label>
              <div className='relative'>
                <span className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#829187]'>{currency}</span>
                <input
                  id='even-total'
                  type='number'
                  min='0'
                  step='0.01'
                  value={evenTotal}
                  onChange={(event) => {
                    setEvenTotal(event.currentTarget.value)
                    setCopyMessage('')
                  }}
                  placeholder='0.00'
                  className={`${inputClass} pl-14`}
                />
              </div>
              <p className='mt-2 text-xs text-[#839489]'>The bill, tax, and tip will be shared equally.</p>
            </div>
          ) : (
            <>
              <div className='mt-5 hidden grid-cols-[minmax(0,1fr)_112px] gap-3 px-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#829187] sm:grid'>
                <span>Item and who shared it</span>
                <span>Amount</span>
              </div>
              <div className='mt-3 space-y-4'>
                {items.map((item, index) => (
                  <div key={item.id} className='rounded-2xl border border-[#24372d] bg-[#0d1913] p-3.5'>
                    <div className='flex gap-2'>
                      <input
                        aria-label={`Item ${index + 1} name`}
                        value={item.name}
                        onChange={(event) => updateItem(item.id, { name: event.currentTarget.value })}
                        placeholder='e.g. Shared appetizers'
                        className={inputClass}
                        maxLength={60}
                      />
                      <div className='relative w-28 shrink-0'>
                        <span className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#829187]'>{currency}</span>
                        <input
                          aria-label={`Item ${index + 1} amount`}
                          type='number'
                          min='0'
                          step='0.01'
                          value={item.amount}
                          onChange={(event) => updateItem(item.id, { amount: event.currentTarget.value })}
                          placeholder='0.00'
                          className={`${inputClass} pl-12`}
                        />
                      </div>
                      <button
                        type='button'
                        onClick={() => {
                          setItems((current) => current.filter((entry) => entry.id !== item.id))
                          setCopyMessage('')
                        }}
                        disabled={items.length <= 1}
                        aria-label={`Remove item ${index + 1}`}
                        className='grid h-11 w-9 shrink-0 place-items-center rounded-xl text-[#899b8e] transition hover:bg-[#2b201d] hover:text-[#f0a18d] disabled:cursor-not-allowed disabled:opacity-30'
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className='mt-3 flex flex-wrap gap-2'>
                      {people.map((person) => {
                        const selected = item.personIds.includes(person.id)
                        return (
                          <button
                            key={person.id}
                            type='button'
                            aria-pressed={selected}
                            onClick={() =>
                              updateItem(item.id, {
                                personIds: selected
                                  ? item.personIds.filter((id) => id !== person.id)
                                  : [...item.personIds, person.id],
                              })
                            }
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                              selected
                                ? 'border-[#a6c76c] bg-[#26351d] text-[#e2f5a8]'
                                : 'border-[#30453a] text-[#a6b4a8] hover:border-[#6e8455]'
                            }`}
                          >
                            {selected && <Check size={12} />}
                            {person.name || 'Guest'}
                          </button>
                        )
                      })}
                    </div>
                    {item.personIds.length === 0 && (
                      <p className='mt-2 text-[11px] text-[#829187]'>No one selected — shared equally by everyone.</p>
                    )}
                  </div>
                ))}
              </div>
              <button type='button' onClick={addItem} className={`${subtleButtonClass} mt-3`}>
                <Plus size={16} />
                Add an item
              </button>
            </>
          )}
        </div>

        <div className='rounded-[22px] border border-[#293d32] bg-[#101c16] p-5 sm:p-6'>
          <p className='text-sm font-semibold text-[#eff3e8]'>The little extras</p>
          <p className='mt-1 text-xs text-[#99aa9d]'>Add tax and tip to get the full total.</p>
          <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3'>
            <div>
              <label htmlFor='bill-currency' className='mb-2 block text-xs text-[#aebdb2]'>Currency</label>
              <select id='bill-currency' value={currency} onChange={(event) => setCurrency(event.currentTarget.value)} className={inputClass}>
                {currencies.map((option) => <option key={option}>{option}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor='bill-tax' className='mb-2 block text-xs text-[#aebdb2]'>Tax (%)</label>
              <input id='bill-tax' type='number' min='0' max='100' step='0.1' value={taxPercent} onChange={(event) => setTaxPercent(event.currentTarget.value)} placeholder='0' className={inputClass} />
            </div>
            <div className='col-span-2 sm:col-span-1'>
              <label htmlFor='bill-tip' className='mb-2 block text-xs text-[#aebdb2]'>Tip (%)</label>
              <div className='flex gap-2'>
                <input id='bill-tip' type='number' min='0' max='100' step='1' value={tipPercent} onChange={(event) => setTipPercent(event.currentTarget.value)} className={inputClass} />
                <button type='button' onClick={() => setTipPercent('0')} className='rounded-xl border border-[#30453a] px-3 text-xs text-[#aab8ad] transition hover:text-white'>No tip</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <aside className='h-fit rounded-[22px] border border-[#394c36] bg-[#17251b] p-5 sm:p-6 lg:sticky lg:top-24'>
        <p className='text-xs font-semibold uppercase tracking-[0.16em] text-[#a5b993]'>The grand total</p>
        <p className='mt-2 text-4xl font-semibold tracking-tight text-[#e4f69f]'>{formatter.format(calculations.total)}</p>
        <div className='mt-5 space-y-2.5 border-b border-[#334633] pb-4 text-sm'>
          <div className='flex justify-between text-[#b3c0b1]'><span>Subtotal</span><span>{formatter.format(calculations.subtotal)}</span></div>
          <div className='flex justify-between text-[#b3c0b1]'><span>Tax</span><span>{formatter.format(calculations.tax)}</span></div>
          <div className='flex justify-between text-[#b3c0b1]'><span>Tip</span><span>{formatter.format(calculations.tip)}</span></div>
        </div>
        <div className='mt-4 flex items-center justify-between'>
          <p className='text-sm font-semibold text-[#eff3e8]'>Everyone’s share</p>
          <span className='text-xs text-[#98a897]'>{people.length} {people.length === 1 ? 'person' : 'people'}</span>
        </div>
        <div className='mt-3 space-y-2'>
          {calculations.shares.map((person) => {
            const settled = settledIds.includes(person.id)
            return (
              <div key={person.id} className='flex items-center justify-between gap-3 rounded-xl border border-[#304233] bg-[#111d15]/65 px-3 py-2.5'>
                <span className={`min-w-0 truncate text-sm ${settled ? 'text-[#899a89] line-through' : 'text-[#e7eee1]'}`}>{person.name || 'Guest'}</span>
                <div className='flex shrink-0 items-center gap-2'>
                  <span className='text-sm font-semibold text-[#f3f5ec]'>{formatter.format(person.total)}</span>
                  <button
                    type='button'
                    aria-label={`Mark ${person.name || 'guest'} as ${settled ? 'unpaid' : 'paid'}`}
                    aria-pressed={settled}
                    onClick={() =>
                      setSettledIds((current) =>
                        settled ? current.filter((id) => id !== person.id) : [...current, person.id],
                      )
                    }
                    className={`grid h-7 w-7 place-items-center rounded-full transition ${
                      settled ? 'bg-[#d8f277] text-[#17210d]' : 'border border-[#405343] text-[#8fa18f] hover:border-[#d8f277]'
                    }`}
                  >
                    <Check size={14} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
        <button type='button' onClick={copyShares} className='mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#d8f277] px-4 text-sm font-semibold text-[#17210d] transition hover:bg-[#e4fb9a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8f277]'>
          <Copy size={16} />
          Copy the split
        </button>
        {copyMessage && <p role='status' className='mt-3 text-center text-xs text-[#d3e2cf]'>{copyMessage}</p>}
        <p className='mt-3 text-center text-[11px] leading-5 text-[#8fa18f]'>Tap the check to mark someone as settled.</p>
      </aside>
    </div>
  )
}
