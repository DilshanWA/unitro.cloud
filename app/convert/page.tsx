import type { Metadata } from 'next'
import { Ruler } from 'lucide-react'
import Convert from '@/app/pages/Convert'
import { ToolPage } from '@/components/ToolPage'

export const metadata: Metadata = {
  title: 'Free Online Unit Converter',
  description: "Convert length, weight, temperature and cooking measurements instantly with Unitro's free online unit converter.",
  alternates: { canonical: '/convert' },
}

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
