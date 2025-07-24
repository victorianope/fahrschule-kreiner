import { CustomPortableText } from 'components/shared/CustomPortableText'
import Image from 'next/image'
import Link from 'next/link'
import { MdLocationOn, MdOutlineEmail, MdPhone } from 'react-icons/md'

import { FahrschuleLogo } from './Navbar'

const FooterContactUs = () => (
  <div className={'flex flex-col text-left gap-3 text-gray-600'}>
    <span className={'font-bold mb-1'}>Contact us</span>
    <div className={'flex flex-row gap-1'}>
      <MdLocationOn size={'22px'} className="text-[#0077B6]" />
      <div className={'flex flex-col gap-1 items-left'}>
        <span className={'text-gray-600'}>Addresse</span>
        <a className={'text-gray-600 hover:underline'} href='https://maps.app.goo.gl/CxyzbziA7avbqcBL7' target='_blank'>
          Hilpertstraße 19 - 91052 Erlangen
        </a>
      </div>
    </div>
    <div className={'flex flex-row gap-1'}>
      <MdPhone size={'22px'} className="text-[#0077B6]" />
      <div className={'flex flex-col gap-1 items-left'}>
        <span className={'text-gray-600 '}>Telefonnummer</span>
        <a className={'text-gray-600 hover:underline'} href="tel:+4909131303506">
          09131/303506
        </a>
      </div>
    </div>
    <div className={'flex flex-row gap-1 '}>
      <MdOutlineEmail size={'22px'} className="text-[#0077B6]" />
      <div className={'flex flex-col gap-1 items-left'}>
        <span className={'text-gray-600'}>E-Mail</span>
        <a className={'text-gray-600 hover:underline'} href="mailto:info@fahrschule-kreiner.de">
          info@fahrschule-kreiner.de
        </a>
      </div>
    </div>
  </div>
)

const FooterResources = () => (
  <div className={'flex flex-col text-left gap-3'}>
    <span className={'font-bold text-gray-600 mb-1'}>Andere links</span>
    <div className={'flex flex-col gap-4'}>
      <Link href={'/datenschutz'}>
        <span className="font-medium text-gray-600 hover:underline">
          Datenschutz
        </span>
      </Link>
      <Link href={'/agb'}>
        <span className="font-medium text-gray-600 hover:underline">AGB</span>
      </Link>
      <Link href={'/impressum'}>
        <span className="font-medium text-gray-600 hover:underline">
          Impressum
        </span>
      </Link>
    </div>
  </div>
)

export function Footer() {
  return (
    <footer className="bottom-0 w-full mx-auto max-w-(--breakpoint-2xl) px-12 py-12 text-center md:py-20 bg-white font-sans">
      <div className={'flex flex-col md:flex-row md:justify-between gap-5'}>
        <FooterContactUs />
        <FooterResources />
        <div className="flex flex-row-reverse sm:flex-row items-center justify-left md:justify-start gap-10 w-base">
          <FahrschuleLogo textColor='#000' />
          <Image className='block md:hidden lg:block' src={'/black_corner.png'} width={200} height={150} alt="Schwarzes Auto" />
        </div>
      </div>
      <div className={'mt-10 text-gray-600'}>
        Copyright © 2014-{new Date().getFullYear()} Fahrschule Kreiner, alle
        Rechte vorbehalten.
      </div>
    </footer>
  )
}
