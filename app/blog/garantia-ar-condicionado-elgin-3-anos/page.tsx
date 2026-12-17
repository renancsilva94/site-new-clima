import { Metadata } from 'next'
import App from '@/src/App'

export const metadata: Metadata = {
  title: 'Garantia do Ar-Condicionado Elgin: Como Não Perder os 3 Anos',
  description: 'A garantia estendida Elgin (3 anos no aparelho e 10 no compressor) exige instalação por empresa credenciada e CTI preenchido. Veja como garantir a sua.',
  alternates: {
    canonical: 'https://www.newclimaar.com.br/blog/garantia-ar-condicionado-elgin-3-anos',
  },
  openGraph: {
    title: 'Garantia do Ar-Condicionado Elgin: Como Não Perder os 3 Anos',
    description: 'A garantia estendida Elgin (3 anos no aparelho e 10 no compressor) exige instalação por empresa credenciada e CTI preenchido. Veja como garantir a sua.',
    url: 'https://www.newclimaar.com.br/blog/garantia-ar-condicionado-elgin-3-anos',
    type: 'article',
    images: [{ url: 'https://www.newclimaar.com.br/certificado-elgin-new-clima.webp' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function Page() {
  return <App pathname="/blog/garantia-ar-condicionado-elgin-3-anos" />
}
