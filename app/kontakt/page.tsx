import { KontaktPage } from 'components/pages/kontakt/Kontakt'
import { Metadata } from 'next'
import sanityFetchHomepage from 'plugins/sanityFetchHome'

export const metadata: Metadata = {
  title: 'Kontakt - Fahrschule Herbert Kreiner',
  description:
    'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988',
}

async function getData() {
  const page = await sanityFetchHomepage()

  return {
    page: page ? { ...page } : {},
    token: null,
  }
}

export default async function KontaktLinkPage() {
  const { page } = await getData()

  return <KontaktPage page={page} />
}
