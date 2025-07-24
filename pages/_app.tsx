import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css'
import 'styles/index.css'

import { VisualEditing } from '@sanity/visual-editing/next-pages-router'
import { AppProps } from 'next/app'
import { IBM_Plex_Mono, Inter, Open_Sans, PT_Serif } from 'next/font/google'
import localFont from 'next/font/local';
import { lazy, useSyncExternalStore } from 'react'

export interface SharedPageProps {
  draftMode: boolean
  token: string
}

const PreviewProvider = lazy(() => import('components/preview/PreviewProvider'))


const rezland = localFont({
  src: '../public/rezland_font.ttf',
  variable: '--font-rezland',
})
const mono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['500', '700'],
})

const open_sans = Open_Sans({
  variable: '--font-open-sans',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

const sans = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['500', '700', '800'],
})

const serif = PT_Serif({
  variable: '--font-serif',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  weight: ['400', '700'],
})

const subscribe = () => () => {}

export default function App({
  Component,
  pageProps,
}: AppProps<SharedPageProps>) {
  const { draftMode, token } = pageProps
  const isMaybeInsidePresentation = useSyncExternalStore(
    subscribe,
    () =>
      window !== parent ||
      !!opener ||
      process.env.NEXT_PUBLIC_SANITY_VISUAL_EDITING === 'true',
    () => process.env.NEXT_PUBLIC_SANITY_VISUAL_EDITING === 'true',
  )
  return (
    <>
      <style jsx global>
        {`
          :root {
            --font-rezland: ${rezland.style.fontFamily};
            --font-mono: ${mono.style.fontFamily};
            --font-sans: ${sans.style.fontFamily};
            --font-serif: ${serif.style.fontFamily};
            --font-open-sans: ${open_sans.style.fontFamily};
          }
        `}
      </style>

      {draftMode ? (
        <PreviewProvider token={token}>
          <Component {...pageProps} />
        </PreviewProvider>
      ) : (
        <Component {...pageProps} />
      )}

      {isMaybeInsidePresentation && <VisualEditing />}
    </>
  )
}
