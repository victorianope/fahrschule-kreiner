import Layout from 'components/shared/Layout'
import Image from 'next/image'
import { BasicPagePayload, SettingsPayload } from 'types'

import HomePageHead from '../home/HomePageHead'

export interface AGBPageProps {
  settings?: SettingsPayload
  page?: BasicPagePayload
  preview?: boolean
}

export function AGBPage({ page, settings }: AGBPageProps) {
  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="space-y-20 mx-auto max-w-(--breakpoint-2xl) flex flex-col items-center">
          <span className='mt-20 text-gray-600 font-bold text-3xl -mb-10'>Allgemeine Geschäftsbedingungen der Farhschule</span>
          <a className='w-fit' href="/AGB.jpg" target="_blank">
            <Image
              height={1000}
              width={1000}
              alt="Allgemeine Geschäftsbedingungen der Farhschule"
              src={'/AGB.jpg'}
              className="cursor-pointer shadow-lg rounded-lg"
              onClick={() => console.log('heh')}
            />
          </a>
          <a className='text-blue-500 underline' href="/FahrschuleKreiner_AGB.pdf" target='_blank'>Die allgemeinen Geschäftsbedingungen der Fahrschule können hier heruntergeladen werden.</a>
        </div>
      </Layout>
    </>
  )
}
