import { KontaktPage } from 'components/pages/kontakt/Kontakt'
import { readToken } from 'lib/sanity.api'
import { getClient } from 'lib/sanity.client'
import { homePageQuery, settingsQuery } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import { HomePagePayload, SettingsPayload } from 'types'

import type { SharedPageProps } from './_app'

interface PageProps extends SharedPageProps {
  page: HomePagePayload
  settings: SettingsPayload
}

interface Query {
  [key: string]: string
}

export default function KontaktLinkPage(props: PageProps) {
  const { page, settings } = props

  return <KontaktPage page={page} settings={settings} />
}

const fallbackPage: HomePagePayload = {
  title: 'Kontakt - Fahrschule Herbert Kreiner',
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, page] = await Promise.all([
    client.fetch<SettingsPayload | null>(settingsQuery),
    client.fetch<HomePagePayload | null>(homePageQuery),
  ])

  return {
    props: {
      page: page ? {...page, title: fallbackPage.title} : fallbackPage,
      settings: settings ?? {},
      draftMode,
      token: draftMode ? readToken : null,
    },
  }
}
