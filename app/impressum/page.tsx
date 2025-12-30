import { ImpressumPage } from 'components/pages/impressum/ImpressumPage'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impressum - Fahrschule Herbert Kreiner',
  description:
    'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988',
}

export default async function ImpressumLinkPage() {
  return <ImpressumPage />
}
