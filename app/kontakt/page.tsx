import { KontaktPage } from 'components/pages/kontakt/Kontakt'
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'

const fallbackPage: HomePagePayload = {
  title: 'Kontakt - Fahrschule Herbert Kreiner',
}

async function getData() {
  const settings = await sanityFetchSettings()

  return {
    page: fallbackPage,
    settings: settings ?? {},
    token: null,
  }
}

export default async function KontaktLinkPage() {
  const { page, settings } = await getData()

  return <KontaktPage page={page} settings={settings} />
}
