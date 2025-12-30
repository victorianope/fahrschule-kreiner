import { DerWegZuUnsPage } from 'components/pages/der_weg_zu_uns/DerWegZuUnsPage'
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'

const fallbackPage: HomePagePayload = {
  title: 'Der Weg zu Uns - Fahrschule Herbert Kreiner',
}

async function getData() {
  const settings = await sanityFetchSettings()

  return {
    page: fallbackPage,
    settings: settings ?? {},
    token: null,
  }
}

export default async function DerWegZuUnsLinkPage() {
  const { page, settings } = await getData()

  return <DerWegZuUnsPage page={page} settings={settings} />
}
