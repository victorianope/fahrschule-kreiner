import { Footer } from 'components/global/Footer'
import { Navbar } from 'components/global/Navbar'
import { SettingsPayload } from 'types'

const fallbackSettings: SettingsPayload = {
  menuItems: [],
  footer: [],
}

export interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({
  children,
}: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <Navbar />
      <div className="flex-grow px-4 md:px-16 lg:px-32">{children}</div>
      <Footer />
    </div>
  )
}
