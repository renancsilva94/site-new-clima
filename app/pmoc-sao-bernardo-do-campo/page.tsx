import { Metadata } from 'next'
import App from '@/src/App'

export const metadata: Metadata = {
  title: 'PMOC em São Bernardo do Campo para Empresas | New Clima',
  description: 'PMOC para empresas em São Bernardo do Campo conforme a Lei 13.589 e a Portaria 3.523: plano, manutenções, relatórios e ART. Proposta por escrito.',
  alternates: {
    canonical: 'https://www.newclimaar.com.br/pmoc-sao-bernardo-do-campo',
  },
  openGraph: {
    title: 'PMOC em São Bernardo do Campo para Empresas | New Clima',
    description: 'PMOC para empresas em São Bernardo do Campo conforme a Lei 13.589 e a Portaria 3.523: plano, manutenções, relatórios e ART. Proposta por escrito.',
    url: 'https://www.newclimaar.com.br/pmoc-sao-bernardo-do-campo',
    type: 'website',
    images: [{ url: 'https://www.newclimaar.com.br/images/logo-new-clima.png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function Page() {
  return <App pathname="/pmoc-sao-bernardo-do-campo" />
}
