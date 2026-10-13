// Imóveis fictícios e regras da demo Solare Imóveis (sem backend: tudo roda no navegador)

export type Deal = 'venda' | 'aluguel'
export type Kind = 'casa' | 'apartamento' | 'cobertura' | 'studio' | 'chacara'
export type Property = {
  id: string // também é o nome da foto em /public/portfolio/solare/<id>.webp
  title: string
  kind: Kind
  deal: Deal
  hood: string
  price: number // venda: valor do imóvel; aluguel: valor mensal
  condo: number
  iptu: number // mensal
  beds: number
  suites: number
  baths: number
  parking: number
  area: number
  badges: string[]
  desc: string
  features: string[]
}

export const kinds: { id: Kind; label: string }[] = [
  { id: 'casa', label: 'Casa' },
  { id: 'apartamento', label: 'Apartamento' },
  { id: 'cobertura', label: 'Cobertura' },
  { id: 'studio', label: 'Studio' },
  { id: 'chacara', label: 'Chácara' },
]

export const properties: Property[] = [
  { id: 'piscina', title: 'Casa com piscina de borda infinita', kind: 'casa', deal: 'venda', hood: 'Sousas', price: 3_450_000, condo: 1_200, iptu: 980, beds: 4, suites: 4, baths: 6, parking: 4, area: 520, badges: ['Exclusivo', 'Vista definitiva'],
    desc: 'Casa térrea em condomínio fechado, com piscina de borda infinita voltada para a serra e área gourmet integrada.', features: ['Piscina aquecida', 'Área gourmet', 'Energia solar', 'Automação'] },
  { id: 'contemporanea', title: 'Casa contemporânea envidraçada', kind: 'casa', deal: 'venda', hood: 'Alphaville Dom Pedro', price: 2_890_000, condo: 1_450, iptu: 860, beds: 4, suites: 3, baths: 5, parking: 4, area: 410, badges: ['Novo'],
    desc: 'Projeto autoral com pé-direito duplo, fachada em vidro e esquadrias de alumínio. Pronta para morar.', features: ['Pé-direito duplo', 'Home office', 'Adega', 'Segurança 24 h'] },
  { id: 'terrea', title: 'Casa térrea com jardim', kind: 'casa', deal: 'venda', hood: 'Nova Campinas', price: 1_390_000, condo: 0, iptu: 520, beds: 3, suites: 1, baths: 3, parking: 2, area: 210, badges: ['Aceita financiamento'],
    desc: 'Casa térrea reformada, quintal com jardim e edícula. Rua arborizada, perto de escolas e do comércio.', features: ['Edícula', 'Quintal', 'Churrasqueira', 'Reformada em 2025'] },
  { id: 'sobrado', title: 'Sobrado em rua tranquila', kind: 'casa', deal: 'venda', hood: 'Taquaral', price: 1_080_000, condo: 0, iptu: 410, beds: 3, suites: 1, baths: 3, parking: 2, area: 180, badges: ['Aceita financiamento'],
    desc: 'Sobrado a duas quadras da Lagoa do Taquaral, com sala em dois ambientes e varanda nos quartos.', features: ['Varanda', 'Lavabo', 'Área de serviço', 'Perto da Lagoa'] },
  { id: 'condominio', title: 'Casa em condomínio', kind: 'casa', deal: 'aluguel', hood: 'Barão Geraldo', price: 6_800, condo: 780, iptu: 290, beds: 3, suites: 2, baths: 3, parking: 2, area: 160, badges: ['Pet friendly'],
    desc: 'Casa em condomínio com portaria, perto da Unicamp. Ideal para família que quer segurança e área verde.', features: ['Portaria 24 h', 'Playground', 'Quintal', 'Armários planejados'] },
  { id: 'chacara', title: 'Chácara com casa sede', kind: 'chacara', deal: 'venda', hood: 'Joaquim Egídio', price: 1_750_000, condo: 0, iptu: 310, beds: 4, suites: 2, baths: 4, parking: 6, area: 5_000, badges: ['Escritura'],
    desc: 'Chácara de 5.000 m² com casa sede, varanda gourmet, pomar e nascente. A 20 minutos do centro.', features: ['Pomar', 'Nascente', 'Varanda gourmet', 'Poço artesiano'] },
  { id: 'cobertura', title: 'Cobertura com terraço', kind: 'cobertura', deal: 'venda', hood: 'Cambuí', price: 2_350_000, condo: 2_100, iptu: 720, beds: 3, suites: 3, baths: 4, parking: 3, area: 240, badges: ['Vista panorâmica'],
    desc: 'Cobertura duplex com terraço, sala de estar com lareira e vista para a cidade. Prédio com lazer completo.', features: ['Terraço', 'Lareira', 'Piscina no prédio', 'Academia'] },
  { id: 'varanda', title: 'Apartamento com varanda verde', kind: 'apartamento', deal: 'venda', hood: 'Cambuí', price: 980_000, condo: 1_150, iptu: 380, beds: 3, suites: 1, baths: 2, parking: 2, area: 112, badges: ['Aceita financiamento'],
    desc: 'Andar alto, varanda com jardineira e sol da manhã. Prédio com fachada verde e lazer no térreo.', features: ['Varanda', 'Sol da manhã', 'Salão de festas', 'Bicicletário'] },
  { id: 'sala', title: 'Apartamento mobiliado', kind: 'apartamento', deal: 'aluguel', hood: 'Cambuí', price: 4_200, condo: 890, iptu: 210, beds: 2, suites: 1, baths: 2, parking: 1, area: 78, badges: ['Mobiliado'],
    desc: 'Apartamento mobiliado e decorado, pronto para entrar. A pé de restaurantes, academia e mercado.', features: ['Mobiliado', 'Ar-condicionado', 'Varanda', 'Portaria 24 h'] },
  { id: 'jardins', title: 'Apartamento com cozinha integrada', kind: 'apartamento', deal: 'venda', hood: 'Mansões Santo Antônio', price: 640_000, condo: 720, iptu: 240, beds: 2, suites: 1, baths: 2, parking: 1, area: 68, badges: ['Aceita financiamento', 'Novo'],
    desc: 'Planta inteligente com cozinha integrada à sala de jantar e varanda gourmet. Primeiro morador.', features: ['Varanda gourmet', 'Cozinha integrada', 'Piscina', 'Coworking'] },
  { id: 'loft', title: 'Loft com pé-direito alto', kind: 'apartamento', deal: 'aluguel', hood: 'Centro', price: 2_900, condo: 520, iptu: 120, beds: 1, suites: 0, baths: 1, parking: 1, area: 54, badges: ['Mobiliado', 'Pet friendly'],
    desc: 'Loft com vigas de madeira, cozinha americana e mezanino. Perto do BRT e da Estação Cultura.', features: ['Mezanino', 'Cozinha americana', 'Mobiliado', 'Perto do BRT'] },
  { id: 'studio', title: 'Studio perto da Unicamp', kind: 'studio', deal: 'aluguel', hood: 'Barão Geraldo', price: 1_900, condo: 380, iptu: 80, beds: 1, suites: 0, baths: 1, parking: 0, area: 32, badges: ['Mobiliado'],
    desc: 'Studio mobiliado a 5 minutos da Unicamp, com lavanderia e coworking no prédio. Água inclusa no condomínio.', features: ['Mobiliado', 'Lavanderia', 'Coworking', 'Água inclusa'] },
]

export const hoods = [...new Set(properties.map((p) => p.hood))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
export const propertyOf = (id: string) => properties.find((p) => p.id === id) ?? properties[0]
export const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
export const priceLabel = (p: Property) => (p.deal === 'aluguel' ? `${brl(p.price)}/mês` : brl(p.price))

export type Filters = { deal: Deal; hood: string; kind: Kind | 'todos'; minBeds: number; maxPrice: number; sort: 'relevancia' | 'menor' | 'maior' | 'area'; onlyFavs: boolean }
export const MAX_PRICE: Record<Deal, number> = { venda: 3_500_000, aluguel: 7_000 }
export const defaultFilters: Filters = { deal: 'venda', hood: 'todos', kind: 'todos', minBeds: 0, maxPrice: MAX_PRICE.venda, sort: 'relevancia', onlyFavs: false }

export function filterProperties(list: Property[], f: Filters, favs: string[] = []) {
  const out = list.filter((p) =>
    p.deal === f.deal &&
    (f.hood === 'todos' || p.hood === f.hood) &&
    (f.kind === 'todos' || p.kind === f.kind) &&
    p.beds >= f.minBeds &&
    p.price <= f.maxPrice &&
    (!f.onlyFavs || favs.includes(p.id)))
  if (f.sort === 'menor') out.sort((a, b) => a.price - b.price)
  if (f.sort === 'maior') out.sort((a, b) => b.price - a.price)
  if (f.sort === 'area') out.sort((a, b) => b.area - a.area)
  return out
}

// Financiamento pela tabela SAC (padrão da Caixa): amortização fixa, parcela cai mês a mês.
// Taxa anual ilustrativa, sem seguros e tarifas.
export const ANNUAL_RATE = 0.115
export function financing(price: number, downPct: number, years: number, annual = ANNUAL_RATE) {
  const financed = Math.max(0, price * (1 - downPct / 100))
  const n = years * 12
  const i = Math.pow(1 + annual, 1 / 12) - 1
  const amort = financed / n
  const totalInterest = (i * amort * n * (n + 1)) / 2 // juros sobre o saldo, que cai "amort" por mês
  return { financed, first: amort + financed * i, last: amort * (1 + i), total: financed + totalInterest }
}

// Aluguel: o que sai do bolso por mês
export const monthlyCost = (p: Property) => p.price + p.condo + p.iptu

// Próximos dias para visita (domingo a imobiliária não abre)
export function visitDays(from: Date, count = 6) {
  const days: Date[] = []
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  while (days.length < count) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0) days.push(new Date(d))
  }
  return days
}
export const PERIODS = ['Manhã', 'Tarde', 'Fim de tarde'] as const
