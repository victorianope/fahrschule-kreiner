import { DatenschutzPage } from 'components/pages/datenschutz/DatenschutzPage'
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'

const fallbackPage: HomePagePayload = {
  title: 'Datenschutz - Fahrschule Herbert Kreiner',
}

async function getData() {
  const settings = await sanityFetchSettings()

  return {
    page: fallbackPage,
    settings: settings ?? {},
    token: null,
  }
}

export default async function DatenschutzLinkPage() {
  const { page, settings } = await getData()

  return <DatenschutzPage page={page} settings={settings} />
}
