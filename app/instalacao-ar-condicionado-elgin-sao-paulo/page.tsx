import { Metadata } from 'next'
import App from '@/src/App'

export const metadata: Metadata = {
  title: 'Assistência Técnica Autorizada Elgin em São Paulo | Instalação com Garantia',
  description: 'Instalação de ar-condicionado Elgin em SP por Assistência Técnica Autorizada Elgin. Mantenha a garantia de 3 anos e 10 no compressor, com CTI preenchido. (11) 96346-2516.',
  alternates: {
    canonical: 'https://www.newclimaar.com.br/instalacao-ar-condicionado-elgin-sao-paulo',
  },
  openGraph: {
    title: 'Assistência Técnica Autorizada Elgin em São Paulo | Instalação com Garantia',
    description: 'Instalação de ar-condicionado Elgin em SP por Assistência Técnica Autorizada Elgin. Mantenha a garantia de 3 anos e 10 no compressor, com CTI preenchido. (11) 96346-2516.',
    url: 'https://www.newclimaar.com.br/instalacao-ar-condicionado-elgin-sao-paulo',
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
  return <App pathname="/instalacao-ar-condicionado-elgin-sao-paulo" />
}
