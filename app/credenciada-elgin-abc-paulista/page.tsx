import { Metadata } from 'next'
import App from '@/src/App'

export const metadata: Metadata = {
  title: 'Assistência Técnica Autorizada Elgin no ABC Paulista | New Clima',
  description: 'Instalação de ar-condicionado Elgin em Santo André, São Bernardo, São Caetano, Diadema e Mauá por assistência autorizada Elgin. Garantia preservada e CTI preenchido.',
  alternates: {
    canonical: 'https://www.newclimaar.com.br/credenciada-elgin-abc-paulista',
  },
  openGraph: {
    title: 'Assistência Técnica Autorizada Elgin no ABC Paulista | New Clima',
    description: 'Instalação de ar-condicionado Elgin em Santo André, São Bernardo, São Caetano, Diadema e Mauá por assistência autorizada Elgin. Garantia preservada e CTI preenchido.',
    url: 'https://www.newclimaar.com.br/credenciada-elgin-abc-paulista',
    type: 'website',
    images: [{ url: 'https://www.newclimaar.com.br/certificado-elgin-new-clima.webp' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function Page() {
  return <App pathname="/credenciada-elgin-abc-paulista" />
}
