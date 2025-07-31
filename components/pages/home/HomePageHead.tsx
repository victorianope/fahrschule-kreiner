import { toPlainText } from '@portabletext/react'
import { SiteMeta } from 'components/global/SiteMeta'
import { HomePagePayload, SettingsPayload } from 'types'

export interface HomePageHeadProps {
  settings?: SettingsPayload
  page?: HomePagePayload
}

export default function HomePageHead({ settings, page }: HomePageHeadProps) {
  return (
    <SiteMeta
      description={'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988'}
      image={settings?.ogImage}
      title={page?.title}
    />
  )
}
