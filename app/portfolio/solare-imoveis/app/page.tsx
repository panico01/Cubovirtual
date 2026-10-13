import type { Metadata } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import SolareApp from './SolareApp'

const displayFont = Playfair_Display({ subsets: ['latin'], weight: ['500', '600'], variable: '--s-display', display: 'swap' })
const sans = Manrope({ subsets: ['latin'], variable: '--s-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'Solare Imóveis · Demo de site para imobiliária — Cubo Virtual',
  description: 'Demonstração interativa de site para imobiliária com busca, filtros, favoritos, simulador de financiamento e agendamento de visita, criada pela Cubo Virtual.',
  // Marca fictícia: não indexar como se fosse uma imobiliária real
  robots: { index: false, follow: true },
}

export default function Page() {
  return (
    <div className={`${displayFont.variable} ${sans.variable}`}>
      <SolareApp />
    </div>
  )
}
