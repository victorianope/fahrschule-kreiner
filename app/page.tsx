import 'server-only'

import sanityFetchHomepage from 'plugins/sanityFetchHome'
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'
import { HomePage } from 'components/pages/home/HomePage'

const fallbackPage: HomePagePayload = {
  title: 'Fahrschule Herbert Kreiner',
}

async function getData() {
  const page = await sanityFetchHomepage()
  const settings = await sanityFetchSettings()

  return {
    page: page ? { ...page, title: fallbackPage.title } : fallbackPage,
    settings: settings ?? {},
    token: null,
  }
}

export default async function IndexPage() {
  const { page, settings } = await getData()

  return <HomePage page={page} settings={settings} />
}
