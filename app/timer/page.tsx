import type { Metadata } from 'next'
import { Timer } from 'lucide-react'
import TimerTool from '@/app/pages/Timer'
import { ToolPage } from '@/components/ToolPage'

export const metadata: Metadata = {
  title: 'Free Timer Tool',
  description: 'Easily manage your time with our free online timer.',
  alternates: { canonical: '/timer' },
}

export default function TimerPage() {
  return (
    <ToolPage
      eyebrow='Make room for focus'
      title='Focus timer'
      description='Work in a gentle rhythm, with a proper break waiting at the end.'
      icon={Timer}
    >
      <TimerTool />
    </ToolPage>
  )
}
