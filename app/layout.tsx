import "server-only"

import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css'
import 'styles/index.css'

import { SanityLive } from 'lib/sanity.live'
import { Inter, Open_Sans, PT_Serif } from 'next/font/google'
import localFont from 'next/font/local'

const rezland = localFont({
  src: '../public/rezland_font.ttf',
  variable: '--font-rezland',
})
const serif = PT_Serif({
  variable: '--font-serif',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  weight: ['400', '700'],
})
const open_sans = Open_Sans({
  variable: '--font-open-sans',
  subsets: ['latin'],
  weight: ['500', '700'],
})
const sans = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  // @todo: understand why extrabold (800) isn't being respected when explicitly specified in this weight array
  weight: ['500', '600', '700', '800'],
})

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${open_sans.className}  ${sans.className} ${serif.className}  ${rezland.className}`}
    >
      <body>
        {children}
        <SanityLive />
      </body>
    </html>
  )
}
