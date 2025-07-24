import Layout from 'components/shared/Layout'
import { BasicPagePayload, SettingsPayload } from 'types'

import HomePageHead from '../home/HomePageHead'

interface TheorieunterrichtPageProps {
  settings?: SettingsPayload
  page?: BasicPagePayload
  preview?: boolean
}

export function TheorieunterrichtPage({ page, settings }: TheorieunterrichtPageProps) {
  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="mx-auto max-w-(--breakpoint-2xl) flex flex-col gap-4 mt-20">
          <h1 className="text-gray-600 font-bold text-3xl">Theorieunterricht</h1>

          <div className='flex flex-col gap-2 text-gray-600'>
            <h2 className=" font-bold text-2xl">Unterrichtszeiten:</h2>
            <span>Dienstag und Donnerstag von 18.30 bis 20.00 Uhr</span>
          </div>
          <div className='flex flex-col gap-2 text-gray-600'>
            <h2 className=' font-bold text-2xl'>Intensivkurse</h2>
            <span>Intensivkurse und Unterrichtszeiten nach Ihren persönlichen Belangen sind bei uns kein Problem.</span>
          </div>
        </div>
      </Layout>
    </>
  )
}
