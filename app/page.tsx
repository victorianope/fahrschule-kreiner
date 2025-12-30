import 'server-only'

import sanityFetchHomepage from 'plugins/sanityFetchHome'
import sanityFetchSettings from 'plugins/sanityFetchSettings'
import { HomePagePayload } from 'types'
import { HomePage } from 'components/pages/home/HomePage'
import { Metadata } from 'next'


export const metadata: Metadata = {
  title: 'Fahrschule Herbert Kreiner',
  description: 'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988',
}

async function getData() {
  const page = await sanityFetchHomepage()

  return {
    page: page ? { ...page } : {},
    token: null,
  }
}

export default async function IndexPage() {
  const { page } = await getData()

  return <HomePage page={page}  />
}
