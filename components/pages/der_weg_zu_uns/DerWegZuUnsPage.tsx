import Layout from 'components/shared/Layout'
import { MdLocationOn } from 'react-icons/md'
import { BasicPagePayload, SettingsPayload } from 'types'

import HomePageHead from '../home/HomePageHead'

export interface DerWegZuUnsPageProps {
  settings?: SettingsPayload
  page?: BasicPagePayload
  preview?: boolean
}

export function DerWegZuUnsPage({
  page,
  settings,
}: DerWegZuUnsPageProps) {
  const MAP_LOCATION_URL =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d323.3260219308173!2d11.005146764063545!3d49.58627958655757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a1f8d793dfe401%3A0x677a457f333ef40c!2sFahrschule%20Kreiner!5e0!3m2!1sde!2sde!4v1753023100110!5m2!1sde!2sde'

  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="space-y-20 mx-auto max-w-(--breakpoint-2xl)">
            <div className="flex flex-col-reverse md:grid md:grid-cols-4 gap-5 w-full justify-around items-center py-10">
              <iframe
                className='md:col-span-3'
                width="100%"
                height="500"
                frameBorder="0"
                referrerPolicy="no-referrer-when-downgrade"
                src={MAP_LOCATION_URL}
                allowFullScreen
              />
              <div className="flex flex-col items-center gap-3">
                <MdLocationOn size={'60px'} color="#0077B6" />
                <span className="text-gray-700 font-semibold text-2xl text-center">
                  Komm vorbei <br />{' '}
                </span>
                <a
                  className={
                    'text-blue-500 font-medium text-xl text-center underline'
                  }
                  href="https://maps.app.goo.gl/CxyzbziA7avbqcBL7"
                  target="_blank"
                >
                  Hilpertstraße 19
                  <br />
                  91052, Erlangen
                </a>
                <span className="mt-2 text-gray-600 font-medium text-xl text-center">
                  Büro Öffnungszeiten:
                  <br />
                  Di-Mi-Do: 15:30-18:30
                </span>
              </div>
            </div>
        </div>
      </Layout>
    </>
  )
}
