import { Coins } from 'lucide-react'
import Currency from '@/app/pages/Currency'
import { ToolPage } from '@/components/ToolPage'

export default function CurrencyPage() {
  return (
    <ToolPage
      eyebrow='A world of possibility'
      title='Currency converter'
      description='A quick estimate using the latest available exchange rates.'
      icon={Coins}
    >
      <Currency />
    </ToolPage>
  )
}
