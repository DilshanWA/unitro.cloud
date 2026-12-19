import { Ruler } from 'lucide-react'
import Convert from '@/app/pages/Convert'
import { ToolPage } from '@/components/ToolPage'

export default function ConvertPage() {
  return (
    <ToolPage
      eyebrow='A little less guesswork'
      title='Unit converter'
      description='Everyday measurements, made easy to switch.'
      icon={Ruler}
    >
      <Convert />
    </ToolPage>
  )
}
