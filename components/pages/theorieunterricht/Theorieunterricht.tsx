import Layout from 'components/shared/Layout'
import { BasicPagePayload, SettingsPayload } from 'types'

import HomePageHead from '../home/HomePageHead'
import Image from 'next/image'

interface TheorieunterrichtPageProps {
  settings?: SettingsPayload
  page?: BasicPagePayload
  preview?: boolean
}

export function TheorieunterrichtPage({
  page,
  settings,
}: TheorieunterrichtPageProps) {
  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="mx-auto max-w-(--breakpoint-2xl) flex flex-col 2xl:flex-row gap-4 2xl:gap-20 mt-20">
          <div className="flex flex-col gap-4">
            <h1 className="text-gray-600 font-bold text-3xl">
              Theorieunterricht
            </h1>

            <div className="flex flex-col gap-2 text-gray-600">
              <h2 className=" font-bold text-2xl">Unterrichtszeiten:</h2>
              <span>Dienstag und Donnerstag von 18.30 bis 20.00 Uhr</span>
            </div>
            <div className="flex flex-col gap-2 text-gray-600">
              <h2 className=" font-bold text-2xl">Intensivkurse</h2>
              <span>
                Intensivkurse und Unterrichtszeiten nach Ihren persönlichen
                Belangen sind bei uns kein Problem.
              </span>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <Image
              className="py-10 w-3/4"
              src={'/black_side.png'}
              width={750}
              height={750}
              alt={'Schwarzes Auto'}
            />
          </div>
        </div>
      </Layout>
    </>
  )
}
