
import { ImpressumPage } from 'components/pages/impressum/ImpressumPage'
import { readToken } from 'lib/sanity.api'
import { getClient } from 'lib/sanity.client'
import { settingsQuery } from 'lib/sanity.queries'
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

  export default function ImpressumLinkPage(props: PageProps) {
  const { page, settings } = props

  return <ImpressumPage page={page} settings={settings} />
}

const fallbackPage: HomePagePayload = {
  title: 'Impressum - Fahrschule Herbert Kreiner',
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings] = await Promise.all([
    client.fetch<SettingsPayload | null>(settingsQuery),
  ])

  return {
    props: {
      page: fallbackPage,
      settings: settings ?? {},
      draftMode,
      token: draftMode ? readToken : null,
    },
  }
}
