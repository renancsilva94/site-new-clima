import { Metadata } from 'next'
import App from '@/src/App'

export const metadata: Metadata = {
  title: 'Ar Condicionado para Apartamento em São Paulo | New Clima',
  description: 'Instalação de ar condicionado em apartamentos em SP. Obra limpa, normas do condomínio e garantia por escrito. Orçamento pelo WhatsApp. (11) 96346-2516.',
  alternates: {
    canonical: 'https://www.newclimaar.com.br/ar-condicionado-apartamento-sp',
  },
  openGraph: {
    title: 'Ar Condicionado para Apartamento em São Paulo | New Clima',
    description: 'Instalação de ar condicionado em apartamentos em SP. Obra limpa, normas do condomínio e garantia por escrito. (11) 96346-2516.',
    url: 'https://www.newclimaar.com.br/ar-condicionado-apartamento-sp',
    type: 'website',
    images: [{ url: 'https://www.newclimaar.com.br/images/logo-new-clima.png' }],
  },
  robots: { index: true, follow: true },
}

export default function Page() {
  return <App pathname="/ar-condicionado-apartamento-sp" />
}
