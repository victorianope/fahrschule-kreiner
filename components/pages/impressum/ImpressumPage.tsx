import Layout from 'components/shared/Layout'
import { BasicPagePayload, SettingsPayload } from 'types'

import HomePageHead from '../home/HomePageHead'

interface ImpressumPageProps {
  settings?: SettingsPayload
  page?: BasicPagePayload
  preview?: boolean
}

export function ImpressumPage({ page, settings }: ImpressumPageProps) {
  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="mx-auto max-w-(--breakpoint-2xl) flex flex-col gap-4 mt-20">
          <span className="text-gray-600 font-bold text-3xl">Impressum</span>
          <div className="flex flex-col gap-2">
            <span className="text-gray-600">
              Texte und V.i.S.d.P.:{' '}
              <a
                className="text-blue-500 underline"
                href="mailto:info@fahrschule-kreiner.de"
              >
                Herbert Kreiner
              </a>
            </span>
            <span className="text-gray-600">
              Fotos und Grafiken: Fahrschule Kreiner
            </span>
          </div>
          <div className="flex flex-col gap-2 mt-6">
            <span className="text-gray-600 text-xl">Fahrschule Kreiner</span>
            <span className="text-gray-600">Inhaber Herbert Kreiner </span>
            <a className={'text-blue-500 underline'} href='https://maps.app.goo.gl/CxyzbziA7avbqcBL7' target='_blank'>
              Hilpertstraße 19 - 91052, Erlangen
            </a>
            <a className={'text-blue-500 underline'} href="tel:+4909131303506">Tel. 09131/303506</a>
            <a
              className="text-blue-500 underline"
              href="mailto:info@fahrschule-kreiner.de"
            >
              Herbert Kreiner
            </a>
          </div>
          <div className="flex flex-col gap-2 mt-6">
            <span className="text-gray-600 text-xl">Zuständige Erlaubnisbehörde:</span>
            <span className="text-gray-600">Stadt Erlangen</span>
            <span className="text-gray-600">Verkehrsamt</span>
          </div>
          <div className="flex flex-col gap-2 mt-6">
            <a
              className="text-blue-500 underline"
              href="http://www.disclaimer.de/disclaimer.htm?farbe=FFFFFF/000000/000000/000000"
            >
              Rechtliches und Haftungsausschluß
            </a>
          </div>
        </div>
      </Layout>
    </>
  )
}
