import { ImpressumPage } from 'components/pages/impressum/ImpressumPage';
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'

const fallbackPage: HomePagePayload = {
  title: 'Impressum - Fahrschule Herbert Kreiner',
}

async function getData() {
  const settings = await sanityFetchSettings()

  return {
    page: fallbackPage,
    settings: settings ?? {},
    token: null,
  }
}

export default async function ImpressumLinkPage() {
  const { page, settings } = await getData()

  return <ImpressumPage page={page} settings={settings} />
}
