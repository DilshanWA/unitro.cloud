import { UsersRound } from 'lucide-react'
import Splitbills from '@/app/pages/Splitbills'
import { ToolPage } from '@/components/ToolPage'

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
