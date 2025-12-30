import { DerWegZuUnsPage } from 'components/pages/der_weg_zu_uns/DerWegZuUnsPage'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Der Weg zu Uns - Fahrschule Herbert Kreiner',
  description:
    'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988',
}

export default async function DerWegZuUnsLinkPage() {

  return <DerWegZuUnsPage  />
}
