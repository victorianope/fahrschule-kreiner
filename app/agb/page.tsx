import { AGBPage } from 'components/pages/agb/AGBPage'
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

export default async function AGBLinkPage() {
  const { page, settings } = await getData()

  return <AGBPage page={page} settings={settings} />
}
