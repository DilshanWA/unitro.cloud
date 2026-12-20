import type { Metadata } from 'next'
import { UsersRound } from 'lucide-react'
import Splitbills from '@/app/pages/Splitbills'
import { ToolPage } from '@/components/ToolPage'

export const metadata: Metadata = {
  title: 'Free Split Bill Calculator',
  description: 'Easily split bills with friends and family using our free online bill splitter.',
  alternates: { canonical: '/split-bill' },
}

export default function SplitBillPage() {
  return (
    <ToolPage
      eyebrow='Good times, fair totals'
      title='Split a bill'
      description='Add your people, pop in the details, and let everyone know what they owe.'
      icon={UsersRound}
    >
      <Splitbills />
    </ToolPage>
  )
}
