import { TheorieunterrichtPage } from 'components/pages/theorieunterricht/Theorieunterricht';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Theorieunterricht - Fahrschule Herbert Kreiner',
  description:
    'Wir helfen dir vom ersten Mal Schalten bis zum Führerschein in deiner Hand. In Erlangen Seit 1988',
}

export default async function TheorieunterrichtLinkPage() {
  return <TheorieunterrichtPage />
}
