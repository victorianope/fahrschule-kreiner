import { DatenschutzPage } from 'components/pages/datenschutz/DatenschutzPage'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AGB - Fahrschule Herbert Kreiner',
  description:
    'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988',
}

export default async function DatenschutzLinkPage() {
  return <DatenschutzPage />
}
