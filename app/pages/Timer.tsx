'use client'

import { useEffect, useState } from 'react'
import { Metadata } from 'next'
import { Pause, Play, RotateCcw } from 'lucide-react'


export const metadata: Metadata = {
  title: "Free Timer Tool",
  description:
    "Easily manage your time with our free online timer.",
  alternates: {
    canonical: "/timer",
  },
}

type TimerMode = 'focus' | 'short' | 'long'

const breakDurations: Record<Exclude<TimerMode, 'focus'>, number> = {
  short: 5,
  long: 15,
}

const modes: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Focus' },
  { id: 'short', label: 'Short break' },
  { id: 'long', label: 'Long break' },
]

function getDuration(mode: TimerMode, focusMinutes: number) {
  return mode === 'focus' ? focusMinutes : breakDurations[mode]
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export default function TimerTool() {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [focusMinutes, setFocusMinutes] = useState(25)
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [completedSessions, setCompletedSessions] = useState(0)
  const [finished, setFinished] = useState(false)

  const durationSeconds = getDuration(mode, focusMinutes) * 60
  const progress = durationSeconds > 0 ? 1 - remainingSeconds / durationSeconds : 0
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
    setRemainingSeconds(getDuration(nextMode, focusMinutes) * 60)
    setIsRunning(false)
    setFinished(false)
  }

  const updateFocusDuration = (minutes: number) => {
    setFocusMinutes(minutes)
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
    <section className='mx-auto w-full max-w-2xl overflow-hidden rounded-[24px] border border-[#293d32] bg-[#101c16] shadow-[0_24px_70px_rgba(0,0,0,0.2)]'>
      <div className='flex flex-wrap items-center justify-center gap-2 border-b border-[#293d32] p-4'>
        {modes.map(({ id, label }) => (
          <button
            key={id}
            type='button'
            onClick={() => selectMode(id)}
            aria-pressed={mode === id}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              mode === id ? 'bg-[#d8f277] text-[#17210d]' : 'text-[#aab8ad] hover:bg-[#1b2b20] hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className='px-5 py-9 text-center sm:px-8 sm:py-11'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-[#a2b197]'>
          {mode === 'focus' ? 'One thing at a time' : 'You’ve earned a little pause'}
        </p>
        <div className='relative mx-auto mt-6 grid h-[230px] w-[230px] place-items-center'>
          <svg aria-hidden='true' className='absolute inset-0 -rotate-90' viewBox='0 0 220 220'>
            <circle cx='110' cy='110' r='94' fill='none' stroke='#293d32' strokeWidth='5' />
            <circle
              cx='110'
              cy='110'
              r='94'
              fill='none'
              stroke='#d8f277'
              strokeWidth='5'
              strokeLinecap='round'
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className='transition-[stroke-dashoffset] duration-500'
            />
          </svg>
          <div>
            <p role='timer' aria-live='off' className='font-mono text-6xl font-medium tracking-[-0.06em] text-[#f3f5ec]'>
              {formatTime(remainingSeconds)}
            </p>
            <p className='mt-2 text-sm text-[#9eafa3]'>{isRunning ? 'You’re doing great' : 'Ready when you are'}</p>
          </div>
        </div>

        <div className='mt-7 flex items-center justify-center gap-3'>
          <button
            type='button'
            onClick={() => {
              setIsRunning((running) => !running)
              setFinished(false)
            }}
            disabled={remainingSeconds === 0}
            className='inline-flex min-w-36 items-center justify-center gap-2 rounded-full bg-[#d8f277] px-6 py-3.5 text-sm font-semibold text-[#17210d] transition hover:bg-[#e4fb9a] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8f277]'
          >
            {isRunning ? <Pause size={17} /> : <Play size={17} fill='currentColor' />}
            {isRunning ? 'Pause' : mode === 'focus' ? 'Start focus' : 'Start break'}
          </button>
          <button
            type='button'
            onClick={resetTimer}
            aria-label='Reset timer'
            className='grid h-12 w-12 place-items-center rounded-full border border-[#34473b] text-[#b8c5b9] transition hover:border-[#d8f277] hover:text-[#d8f277]'
          >
            <RotateCcw size={17} />
          </button>
        </div>

        {finished && (
          <p role='status' className='mx-auto mt-5 max-w-sm text-sm text-[#d8f277]'>
            {mode === 'focus' ? 'Lovely work. Take a moment to reset.' : 'Break time is over. Ready to get back to it?'}
          </p>
        )}

        {mode === 'focus' && (
          <div className='mx-auto mt-8 max-w-sm border-t border-[#293d32] pt-5'>
            <div className='flex items-center justify-between gap-4'>
              <label htmlFor='focus-duration' className='text-sm text-[#aab8ad]'>Focus length</label>
              <span className='text-sm font-medium text-[#eff3e8]'>{focusMinutes} min</span>
            </div>
            <input
              id='focus-duration'
              type='range'
              min='5'
              max='60'
              step='5'
              value={focusMinutes}
              onChange={(event) => updateFocusDuration(Number(event.currentTarget.value))}
              disabled={isRunning}
              className='mt-3 h-2 w-full cursor-pointer accent-[#d8f277] disabled:cursor-not-allowed disabled:opacity-50'
            />
            <div className='mt-1 flex justify-between text-[11px] text-[#829187]'><span>5 min</span><span>60 min</span></div>
          </div>
        )}

        <p className='mt-6 text-xs text-[#8fa18f]'>
          {completedSessions === 0
            ? 'Every focused minute counts.'
            : `${completedSessions} focus ${completedSessions === 1 ? 'session' : 'sessions'} completed this visit.`}
        </p>
      </div>
    </section>
  )
}
