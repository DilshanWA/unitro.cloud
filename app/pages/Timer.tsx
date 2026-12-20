'use client'

import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

type TimerMode = 'focus' | 'short' | 'long'
type TimePart = 'hours' | 'minutes' | 'seconds'

const breakDurations: Record<Exclude<TimerMode, 'focus'>, number> = {
  short: 5,
  long: 15,
}

const modes: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Focus' },
  { id: 'short', label: 'Short break' },
  { id: 'long', label: 'Long break' },
]

const timePartOptions: { id: TimePart; label: string; max: number }[] = [
  { id: 'hours', label: 'Hours', max: 99 },
  { id: 'minutes', label: 'Minutes', max: 59 },
  { id: 'seconds', label: 'Seconds', max: 59 },
]

function getTimeInSeconds(parts: Record<TimePart, string>) {
  return (Number(parts.hours) || 0) * 3600
    + (Number(parts.minutes) || 0) * 60
    + (Number(parts.seconds) || 0)
}

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60
  const formatPart = (part: number) => String(part).padStart(2, '0')

  return hours > 0
    ? `${formatPart(hours)}:${formatPart(minutes)}:${formatPart(remainingSeconds)}`
    : `${formatPart(minutes)}:${formatPart(remainingSeconds)}`
}

export default function TimerTool() {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [timeParts, setTimeParts] = useState<Record<TimePart, string>>({
    hours: '0',
    minutes: '25',
    seconds: '0',
  })
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)
  const [finished, setFinished] = useState(false)

  const focusDurationSeconds = getTimeInSeconds(timeParts)
  const durationSeconds = mode === 'focus' ? focusDurationSeconds : breakDurations[mode] * 60
  const progress = durationSeconds > 0
    ? Math.min(1, Math.max(0, 1 - remainingSeconds / durationSeconds))
    : 0
  const circumference = 2 * Math.PI * 94
  const dashOffset = circumference * (1 - progress)

  useEffect(() => {
    if (!isRunning) return

    const timeoutId = window.setTimeout(() => {
      if (remainingSeconds <= 1) {
        setRemainingSeconds(0)
        setIsRunning(false)
        setFinished(true)
        if (mode === 'focus') setCompletedSessions((count) => count + 1)
        return
      }
      setRemainingSeconds((seconds) => seconds - 1)
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [isRunning, mode, remainingSeconds])

  const selectMode = (nextMode: TimerMode) => {
    setMode(nextMode)
    setRemainingSeconds(nextMode === 'focus' ? focusDurationSeconds : breakDurations[nextMode] * 60)
    setIsRunning(false)
    setFinished(false)
  }

  const updateTimePart = (part: TimePart, value: string) => {
    const nextParts = { ...timeParts, [part]: value }
    setTimeParts(nextParts)
    if (mode === 'focus' && !isRunning) {
      setRemainingSeconds(getTimeInSeconds(nextParts))
      setFinished(false)
    }
  }

  const setFocusPreset = (minutes: number) => {
    const nextParts = { hours: '0', minutes: String(minutes), seconds: '0' }
    setTimeParts(nextParts)
    if (mode === 'focus' && !isRunning) {
      setRemainingSeconds(minutes * 60)
      setFinished(false)
    }
  }

  const resetTimer = () => {
    setRemainingSeconds(durationSeconds)
    setIsRunning(false)
    setFinished(false)
  }

  return (
    <section className='mx-auto grid w-full max-w-4xl overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-[0_24px_70px_rgba(37,99,235,0.1)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]'>
      <div className='order-2 border-t border-blue-100 p-5 sm:p-8 md:order-1 md:border-r md:border-t-0'>
        <p className='text-sm font-semibold text-foreground'>Choose your rhythm</p>
        <p className='mt-1 text-xs leading-5 text-slate-500'>Switch between focused work and a restorative break.</p>
        <div className='mt-5 grid grid-cols-3 gap-1 rounded-2xl bg-slate-50 p-1'>
          {modes.map(({ id, label }) => (
            <button
              key={id}
              type='button'
              onClick={() => selectMode(id)}
              aria-pressed={mode === id}
              className={`min-h-10 rounded-xl px-2 text-xs font-medium transition sm:text-sm ${
                mode === id ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-blue-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'focus' ? (
          <div className='mt-7'>
            <div className='flex items-end justify-between gap-3'>
              <div>
                <p className='text-sm font-semibold text-foreground'>Focus duration</p>
                <p className='mt-1 text-xs text-slate-500'>Set hours, minutes, and seconds.</p>
              </div>
              <span className='text-xs font-medium text-blue-700'>Custom</span>
            </div>
            <div className='mt-4 grid grid-cols-3 gap-2 sm:gap-3'>
              {timePartOptions.map(({ id, label, max }) => (
                <div key={id}>
                  <label htmlFor={`focus-${id}`} className='mb-1.5 block text-xs font-medium text-slate-600'>{label}</label>
                  <input
                    id={`focus-${id}`}
                    type='number'
                    min='0'
                    max={max}
                    step='1'
                    inputMode='numeric'
                    value={timeParts[id]}
                    onChange={(event) => updateTimePart(id, event.currentTarget.value)}
                    disabled={isRunning}
                    className='h-11 w-full rounded-xl border border-blue-100 bg-white px-2 text-center text-sm font-semibold text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-400'
                  />
                </div>
              ))}
            </div>
            <div className='mt-5'>
              <span className='text-xs font-medium text-slate-500'>Quick set</span>
              <div className='mt-2 flex flex-wrap gap-2'>
                {[15, 25, 45].map((minutes) => (
                  <button
                    key={minutes}
                    type='button'
                    onClick={() => setFocusPreset(minutes)}
                    disabled={isRunning}
                    className='rounded-full border border-blue-100 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50'
                  >
                    {minutes} min
                  </button>
                ))}
              </div>
            </div>
            {durationSeconds === 0 && (
              <p role='status' className='mt-3 text-xs text-amber-700'>Set at least one second to start the timer.</p>
            )}
          </div>
        ) : (
          <div className='mt-7 rounded-2xl bg-slate-50 p-4'>
            <p className='text-sm font-semibold text-foreground'>{mode === 'short' ? 'Short break' : 'Long break'}</p>
            <p className='mt-1 text-xs leading-5 text-slate-500'>A preset {breakDurations[mode]}-minute pause is ready whenever you are.</p>
          </div>
        )}

        <div className='mt-7 border-t border-blue-100 pt-4'>
          <p className='text-xs text-slate-500'>
            {completedSessions === 0
              ? 'Every focused minute counts.'
              : `${completedSessions} focus ${completedSessions === 1 ? 'session' : 'sessions'} completed this visit.`}
          </p>
        </div>
      </div>

      <div className='order-1 flex min-w-0 flex-col items-center justify-center px-5 py-8 text-center sm:px-8 sm:py-10 md:order-2 md:px-6'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-blue-700'>
          {mode === 'focus' ? 'One thing at a time' : 'You’ve earned a little pause'}
        </p>
        <div className='relative mt-5 grid h-[min(68vw,280px)] w-[min(68vw,280px)] place-items-center md:h-[280px] md:w-[280px]'>
          <svg aria-hidden='true' className='absolute inset-0 -rotate-90' viewBox='0 0 220 220'>
            <circle cx='110' cy='110' r='94' fill='none' stroke='#DBEAFE' strokeWidth='5' />
            <circle
              cx='110'
              cy='110'
              r='94'
              fill='none'
              stroke='#2563EB'
              strokeWidth='5'
              strokeLinecap='round'
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className='transition-[stroke-dashoffset] duration-500'
            />
          </svg>
          <div>
            <p role='timer' aria-live='off' className='font-mono text-[clamp(2rem,7vw,3.25rem)] font-medium tracking-[-0.06em] text-foreground'>
              {formatTime(remainingSeconds)}
            </p>
            <p className='mt-2 text-sm text-slate-500'>{isRunning ? 'You’re doing great' : 'Ready when you are'}</p>
          </div>
        </div>

        <div className='mt-5 flex w-full items-center justify-center gap-3'>
          <button
            type='button'
            onClick={() => {
              setIsRunning((running) => !running)
              setFinished(false)
            }}
            disabled={remainingSeconds === 0}
            className='inline-flex min-h-12 min-w-36 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:from-blue-800 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500'
          >
            {isRunning ? <Pause size={17} /> : <Play size={17} fill='currentColor' />}
            {isRunning ? 'Pause' : mode === 'focus' ? 'Start focus' : 'Start break'}
          </button>
          <button
            type='button'
            onClick={resetTimer}
            aria-label='Reset timer'
            className='grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#2563EB] bg-[#2563EB] text-white transition hover:border-blue-700 hover:bg-blue-700'
          >
            <RotateCcw size={17} />
          </button>
        </div>
        {finished && (
          <p role='status' className='mt-5 max-w-sm text-sm font-medium text-blue-700'>
            {mode === 'focus' ? 'Lovely work. Take a moment to reset.' : 'Break time is over. Ready to get back to it?'}
          </p>
        )}
      </div>
    </section>
  )
}
