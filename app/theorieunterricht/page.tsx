import { TheorieunterrichtPage } from 'components/pages/theorieunterricht/Theorieunterricht';
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'

const fallbackPage: HomePagePayload = {
  title: 'AGB - Fahrschule Herbert Kreiner',
}

async function getData() {
  const settings = await sanityFetchSettings()

  return {
    page: fallbackPage,
    settings: settings ?? {},
    token: null,
  }
}

export default async function TheorieunterrichtLinkPage() {
  const { page, settings } = await getData()

  return <TheorieunterrichtPage page={page} settings={settings} />
}
