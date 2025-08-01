import Link from 'next/link'
import { MenuItem } from 'types'

interface NavbarProps {
  menuItems?: MenuItem[]
}

const NavbarHomeLogoEntry = ({
  color,
  message,
  textColor = '#fff',
}: {
  color: string
  message: string
  textColor?: string
}) => (
  <div className="flex flex-row font-rezland" style={{ color: textColor }}>
    <div
      className={'rounded-full base:w-4 base:h-4 w-5 h-5'}
      style={{ backgroundColor: color }}
    />
    <span className={'-ml-4 text-3xl font-bold'}>{message.charAt(0)}</span>
    <span className={'text-3xl font-light'}>{message.slice(1)}</span>
  </div>
)

export const FahrschuleLogo = ({
  textColor = '#fff',
}: {
  textColor?: string
}) => {
  return (
    <div className={'grid grid-rows-3 gap-2'}>
      <NavbarHomeLogoEntry
        color="#ef4434"
        message="Fahrschule"
        textColor={textColor}
      />
      <NavbarHomeLogoEntry
        color="#f9bc15"
        message="Herbert"
        textColor={textColor}
      />
      <NavbarHomeLogoEntry
        color="#04b97a"
        message="Kreiner"
        textColor={textColor}
      />
    </div>
  )
}

export function Navbar({ menuItems }: NavbarProps) {
  return (
    <div className="static md:sticky top-0 z-10 flex flex-wrap justify-between md:justify-start items-center w-full gap-x-3 md:gap-x-20 bg-linear-to-r from-[#0077B6] to-[#023E8A] px-4 py-4 backdrop-blur-sm md:px-16 md:py-5 lg:px-32">
      <Link
        key="home"
        className={`text-lg font-extrabold text-black hover:text-black md:text-xl`}
        href={'/'}
      >
        <FahrschuleLogo />
      </Link>
      <div className="flex flex-col md:flex-row gap-3 md:gap-6">
        <Link
          key="der_weg_zu_uns"
          className={`text-lg font-medium text-white hover:text-blue-100 md:text-xl`}
          href={'/der_weg_zu_uns'}
        >
          Der Weg zu Uns
        </Link>
        <Link
          key="kontakt"
          className={`text-lg font-medium text-white hover:text-blue-100 md:text-xl`}
          href={'/kontakt'}
        >
          Kontakt
        </Link>
        <Link
          key="theorieunterricht"
          className={`text-lg font-medium text-white hover:text-blue-100 md:text-xl`}
          href={'/theorieunterricht'}
        >
          Theorieunterricht
        </Link>
      </div>
    </div>
  )
}
