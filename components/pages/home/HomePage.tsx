import 'dayjs/locale/de'

import Layout from 'components/shared/Layout'
import ScrollUp from 'components/shared/ScrollUp'
import dayjs from 'dayjs'
import Image from 'next/image'
import { FaCar, FaCaravan, FaCarSide, FaMotorcycle } from 'react-icons/fa'
import { GiTeacher } from 'react-icons/gi'
import { MdLocationOn, MdPhone } from 'react-icons/md'
import { SiTicktick } from 'react-icons/si'
import { PiBuildingOfficeFill, PiCertificate } from 'react-icons/pi'
import type { HomePagePayload } from 'types'
import { SettingsPayload } from 'types'

import HomePageHead from './HomePageHead'
import {
  HomePageReviewCard,
  HomePageReviewCardProps,
} from './HomePageReviewCard'

export interface HomePageProps {
  settings?: SettingsPayload
  page?: HomePagePayload
  preview?: boolean
}

const GOOGLE_REVIEWS: HomePageReviewCardProps[] = [
  {
    author: 'Taran König',
    color: '#fa6400',
    score: 5,
    date: new Date('03-30-2025'),
    description: `Es gibt nichts, was ich an der Fahrschule Kreiner auszusetzen habe. Man lernt hier in sehr kurzer Zeit effektiv und sicher zu fahren.

Im Auto herrschte immer eine angenehme Atmosphäre und mein Fahrlehrer Herbert ist sehr sympathisch und war stets entspannt. Dadurch konnte ich ohne Stress und Komplikationen das Fahren lernen.

Vor allem jetzt, da der Führerschein immer teurer und gefragter wird, sollte man die richtige Entscheidung bei der Wahl seiner Fahrschule treffen und deshalb kann ich jedem die Fahrschule Kreiner sehr ans Herz legen.`,
  },
  {
    author: 'Annika Luschtinetz',
    color: '#8f57ef',
    score: 5,
    date: new Date('04-19-2025'),
    description: `Es war sehr praktisch, dass man Theorie und Praxisstunden nebeneinander machen kann. Die Zuteilung zu einem Fahrlehrer ging sehr schnell sodass ich auch zeitig mit dem Fahren anfangen konnte.

Es war auch einfach wieder zu wechseln, nachdem mein erster Fahrlehrer und ich nicht so gut zusammengepasst haben. Die Fahrstunden mit Herbert waren super und kann ich nur empfehlen, besonders für Schüler:innen die vielleicht sich selbst schon genug kritisieren, seid ihr da gut aufgehoben :).

Mit Geduld und guter Laune war es stehts eine angenehme Fahrstunde. Genauso wie man es sich von einem guten Lehrer erhofft.`,
  },
  {
    author: 'Lili F',
    color: '#04b8be',
    score: 5,
    date: new Date('11-15-2024'),
    description: `Man kann nach ein paar Theoriestunden parallel schon mit der Praxis anfangen, sofern es die Fahrlehrer Kapazitäten erlauben. Hatte auch Glück, dass ich mich direkt anmelden konnte.

Die Fahrstunden mit Kurt waren sehr lehrreich und haben immer Spaß gemacht. Ich wurde von ihm wirklich top ausgebildet und habe viele Tipps mit auf den Weg bekommen. Ein großes Dankeschön besonders an Kurt :)`,
  },
]

export function HomePage({ page, settings }: HomePageProps) {
  const { holidays } = page ?? {}

  const MAP_LOCATION_URL =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d323.3260219308173!2d11.005146764063545!3d49.58627958655757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a1f8d793dfe401%3A0x677a457f333ef40c!2sFahrschule%20Kreiner!5e0!3m2!1sde!2sde!4v1753023100110!5m2!1sde!2sde'

  dayjs().locale('de')

  return (
    <>
      <HomePageHead page={page} settings={settings} />

      <Layout>
        <div className="space-y-20">
          {/* Picture of car with a bit of text */}
          {holidays && (
            <div className="grid grid-rows-2 md:grid-rows-1 md:grid-cols-3 gap-2 w-full mt-20 py-6 items-center justify-around rounded-md border-4 border-gray-200 bg-gray-100/30 backdrop-blur-md">
              <div className="flex flex-col gap-2 items-center md:col-span-2">
                <span className="font-bold text-center font-open_sans text-[#0077B670] text-6xl md:text-7xl xl:text-8xl">
                  Wir machen
                </span>
                <span className="font-bold text-center font-open_sans text-[#0077B6] text-6xl md:text-7xl xl:text-8xl mb-5">
                  Ferien
                </span>
                <span className="font-medium text-center text-gray-600 text-2xl lg:text-3xl text-center">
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

          <div className="flex flex-col lg:grid lg:grid-cols-5 gap-4 mb-0">
            <div className="lg:col-span-2 flex flex-col gap-4 justify-center items-center lg:items-left py-10 lg:py-00">
              <h1 className="font-bold text-4xl text-center text-gray-700">
                Grünes Licht für deine Prüfung!
              </h1>
              <h2 className="text-xl text-center text-gray-600">
                Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in
                deiner Hand :)
              </h2>
              <Image
                className="py-4"
                src={'/blue_side.png'}
                width={300}
                height={300}
                alt={'Schwarzes Auto'}
              />
            </div>
            <div className="lg:col-span-3 flex flex-col gap-6 bg-[#0077B675] py-16 px-6">
              <div className="flex gap-4">
                <div className="w-10 h-10">
                  <GiTeacher size={'40px'} className="text-white" />
                </div>
                <div className="flex flex-col gap-3 pt-2">
                  <h3 className="font-bold text-xl text-gray-700">
                    Online-Lernplattform
                  </h3>
                  <span className="text-lg text-gray-600">
                    Hier kannst du alle Fragen der Prüfung finden und üben.{' '}
                    <br /> Bei Fragen, kannst du jederzeit unsere Lehrer im
                    Theorieunterricht ansprechen!
                  </span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 pl-1 pr-2">
                  <SiTicktick size={'30px'} className="text-white" />
                </div>
                <div className="flex flex-col gap-3 pt-2">
                  <h3 className="font-bold text-xl text-gray-700">
                    Übung macht den Meister
                  </h3>
                  <span className="text-lg text-gray-600">
                    Die Lernplattform merkt sich falsche Antworten und hilft dir
                    durch zusätzliche Übungen auch die schwierigsten Fragen zu
                    meistern.
                  </span>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10">
                  <PiCertificate size={'40px'} className="text-white" />
                </div>
                <div className="flex flex-col gap-3 pt-2">
                  <h3 className="font-bold text-xl text-gray-700">
                    Prüfungsmodus
                  </h3>
                  <span className="text-lg text-gray-600">
                    Eine Simulation der offiziellen Prüfung in der du testen
                    kannst ob du bereit bist.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Our classes */}
          <div className="bg-linear-to-r from-[#0077B6] to-[#023E8A] px-4 md:px-16 lg:px-32 -mx-4 md:-mx-16 lg:-mx-32">
            <div className="flex flex-col gap-10 w-full justify-center pt-6 pb-7">
              <span className="text-white font-semibold text-2xl text-center">
                Unsere Führerscheine
              </span>
              <div className="grid grid-rows-3 md:grid-rows-1 md:grid-cols-3 gap-6 md:gap-4 justify-around">
                <div className="flex flex-col gap-2 items-center">
                  <FaMotorcycle size={'60px'} color={'#fff'} />
                  <span className="text-center text-white">
                    Klasse <br /> A, A1 und A2
                  </span>
                </div>
                <div className="flex flex-col gap-2 items-center">
                  <FaCar size={'60px'} color={'#fff'} />
                  <span className="text-center text-white">
                    Klasse <br /> B
                  </span>
                </div>
                <div className="flex flex-col gap-2 items-center">
                  <div className="flex flex-row">
                    <FaCaravan size={'60px'} color={'#fff'} />
                    <FaCarSide size={'60px'} color={'#fff'} />
                  </div>
                  <span className="text-center text-white">
                    Klasse <br /> BE und B96
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mini texts */}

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
          </div>

          {/* Location */}
          <div className="bg-linear-to-r from-[#0077B6] to-[#023E8A] px-4 md:px-16 lg:px-32 -mx-4 md:-mx-16 lg:-mx-32">
            <div className="flex flex-col md:flex-row gap-5 w-full justify-around items-center pt-6 pb-7">
              <div className="flex flex-col items-center gap-3">
                <MdLocationOn size={'60px'} color="#fff" />
                <span className="text-white font-semibold text-2xl text-center">
                  Komm vorbei <br />{' '}
                </span>
                <a
                  className={
                    'text-white font-medium text-xl text-center underline'
                  }
                  href="https://maps.app.goo.gl/CxyzbziA7avbqcBL7"
                  target="_blank"
                >
                  Hilpertstraße 19
                  <br />
                  91052, Erlangen
                </a>
                <span className="mt-2 text-white font-medium text-xl text-center">
                  Öffnungszeiten:
                  <br />
                  Di-Mi-Do: 15:30-18:30
                </span>
              </div>
              <iframe
              className='w-full md:w-1/3'
                width="450"
                height="250"
                frameBorder="0"
                referrerPolicy="no-referrer-when-downgrade"
                src={MAP_LOCATION_URL}
                allowFullScreen
              />
            </div>
          </div>

          {/* Ratings from google */}
          <div className="flex flex-col gap-20 items-center">
            <span className="text-3xl text-gray-700 font-bold">
              Das sagen unsere Schüler:innen
            </span>
            <div className="flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-4 justify-around">
              {GOOGLE_REVIEWS.map(
                ({ date, description, author, score, color }, key) => (
                  <HomePageReviewCard
                    author={author}
                    score={score}
                    color={color}
                    description={description}
                    date={date}
                    key={key}
                  />
                ),
              )}
            </div>
          </div>

          {/* Workaround: scroll to top on route change */}
          <ScrollUp />
        </div>
      </Layout>
    </>
  )
}
