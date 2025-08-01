import Layout from 'components/shared/Layout'
import Image from 'next/image'
import { MdLocationOn, MdPhone } from 'react-icons/md'
import { PiBuildingOfficeFill } from 'react-icons/pi'
import { HomePagePayload, SettingsPayload } from 'types'

import HomePageHead from '../home/HomePageHead'

interface KontaktPageProps {
  settings?: SettingsPayload
  page?: HomePagePayload
  preview?: boolean
}

export function KontaktPage({ page, settings }: KontaktPageProps) {
  const { holidays } = page ?? {}

  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="mx-auto max-w-(--breakpoint-2xl) space-y-20 mt-20 mb-10">
          {holidays && (
            <div className="grid grid-rows-2 md:grid-rows-1 md:grid-cols-3 gap-2 w-full py-6 items-center justify-around rounded-md border-4 border-gray-200 bg-gray-100/30 backdrop-blur-md">
              <div className="flex flex-col gap-2 items-center md:col-span-2">
                <span className="font-bold text-center font-open_sans text-[#0077B670] text-6xl md:text-7xl xl:text-8xl">
                  Wir machen
                </span>
                <span className="font-bold text-center font-open_sans text-[#0077B6] text-6xl md:text-7xl xl:text-8xl mb-5">
                  Ferien
                </span>
                <span className="font-medium text-gray-600 text-2xl lg:text-3xl text-center">
                  {holidays}
                </span>
              </div>
              <div className="flex mx-6 md:ml-2 md:mr-4 justify-center">
                <Image
                  src={'/black_corner.png'}
                  width={400}
                  height={150}
                  alt="Blau auto"
                />
              </div>
            </div>
          )}
          <div className="flex flex-col gap-10 items-center">
            <span className="text-3xl text-gray-700 font-bold">
              Wo Sie uns finden
            </span>
            <div className="flex flex-col md:grid md:grid-cols-3 gap-4 justify-around w-full">
              <div className="flex flex-col gap-3 text-center items-center px-1 py-3">
                <MdLocationOn size={'60px'} className="text-[#0077B6]" />
                <span className="text-gray-600 text-xl">E-Mail</span>
                <a
                  className={'text-blue-500 underline'}
                  href="mailto:info@fahrschule-kreiner.de"
                >
                  info@fahrschule-kreiner.de
                </a>
              </div>
              <div className="flex flex-col gap-3 text-center items-center px-1 py-3">
                <PiBuildingOfficeFill
                  size={'60px'}
                  className="text-[#0077B6]"
                />
                <span className="text-gray-600 text-xl">Büro</span>
                <a
                  className={'text-blue-500 underline'}
                  href="https://maps.app.goo.gl/CxyzbziA7avbqcBL7"
                  target="_blank"
                >
                  Hilpertstraße 19
                  <br />
                  91052, Erlangen
                </a>
                <span className={'text-gray-600'}>
                  Büro Öffnungszeiten: <br />
                  Di-Mi-Do: 15:30-18:30
                </span>
              </div>
              <div className="flex flex-col gap-3 text-center items-center px-1 py-3">
                <MdPhone size={'60px'} className="text-[#0077B6]" />
                <span className="text-gray-600 text-xl">Telefonnummer</span>
                <a
                  className={'text-blue-500 underline'}
                  href="tel:+4909131303506"
                >
                  09131/303506
                </a>
              </div>
            </div>
            {!holidays && (
              <Image
                className="py-10 w-3/4 md:w-1/2 xl:w-1/3"
                src={'/black_side_nobg.png'}
                width={750}
                height={750}
                alt={'Schwarzes Auto'}
              />
            )}
          </div>
        </div>
      </Layout>
    </>
  )
}
