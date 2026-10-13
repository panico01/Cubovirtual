'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Bath, BedDouble, CalendarCheck, Car, Heart, MapPin, Ruler, Search, X } from 'lucide-react'
import credits from './credits.json'
import { MAX_PRICE, PERIODS, brl, defaultFilters, filterProperties, financing, hoods, kinds, monthlyCost, priceLabel, properties, propertyOf, visitDays, type Deal, type Filters, type Property } from './data'

const WHATSAPP = `https://wa.me/5517991191582?text=${encodeURIComponent('Vi a demo da Solare Imóveis no portfólio e quero um site assim para minha imobiliária.')}`
const FAVS = 'solare-favs'
const display = 'font-[family-name:var(--s-display)]'
const control = 'min-h-11 cursor-pointer rounded-xl border border-[#0F2A3D]/15 bg-white px-3 text-sm font-semibold text-[#13212C] outline-none focus-visible:ring-2 focus-visible:ring-[#B9853A]'
const photo = (id: string) => `/portfolio/solare/${id}.webp`

export default function SolareApp() {
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [favs, setFavs] = useState<string[]>([])
  const [open, setOpen] = useState<Property | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem(FAVS) ?? '[]')) } catch {}
  }, [])

  const notify = useCallback((msg: string) => {
    clearTimeout(timer.current)
    setToast(msg)
    timer.current = setTimeout(() => setToast(null), 4000)
  }, [])

  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }))
  const setDeal = (deal: Deal) => setFilters((f) => ({ ...f, deal, maxPrice: MAX_PRICE[deal] }))
  const toggleFav = (id: string) => setFavs((list) => {
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    try { localStorage.setItem(FAVS, JSON.stringify(next)) } catch {}
    return next
  })

  const list = filterProperties(properties, filters, favs)
  const dirty = JSON.stringify({ ...filters, maxPrice: 0 }) !== JSON.stringify({ ...defaultFilters, deal: filters.deal, maxPrice: 0 }) || filters.maxPrice !== MAX_PRICE[filters.deal]
  const results = () => document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="min-h-dvh bg-[#F6F3EE] font-[family-name:var(--s-sans)] text-[#13212C]">
      <header className="sticky top-0 z-30 flex h-12 items-center justify-between gap-3 bg-[#0B1D2A] px-3 text-white sm:px-5">
        <Link href="/portfolio/solare-imoveis" aria-label="Voltar ao case" className="flex min-h-11 items-center gap-2 text-xs font-semibold text-white/70 hover:text-white">
          <ArrowLeft size={15} aria-hidden="true" /> <span className="hidden sm:inline">Voltar ao case</span>
        </Link>
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-white/70">Demo · Site de imobiliária</p>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hidden min-h-8 items-center gap-1.5 rounded-full bg-[#EA580C] px-3 text-xs font-bold text-black md:inline-flex">
          Quero um assim <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <span className="w-6 md:hidden" />
      </header>

      {/* topo: foto é o LCP, sai no HTML sem animação */}
      <section className="relative isolate overflow-hidden text-white">
        <img src={photo('hero')} srcSet={`${photo('hero-800')} 800w, ${photo('hero')} 1600w`} sizes="100vw" alt="" fetchPriority="high" width={1600} height={900} className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B1D2A]/80 via-[#0B1D2A]/45 to-[#0B1D2A]/85" aria-hidden="true" />
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5" aria-label="Solare Imóveis">
          <p className={`${display} text-2xl tracking-wide`}>Solare <span className="text-[#E2B872]">Imóveis</span></p>
          <button type="button" onClick={() => { set({ onlyFavs: true }); results() }} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-semibold hover:bg-white/10">
            <Heart size={16} aria-hidden="true" /> Favoritos <span className="tabular-nums">({favs.length})</span>
          </button>
        </nav>

        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:pb-24 sm:pt-16">
          <p className="text-sm font-semibold uppercase tracking-[.25em] text-[#E2B872]">Campinas e região</p>
          <h1 className={`${display} mt-4 max-w-2xl text-4xl leading-[1.08] sm:text-6xl`}>O lugar certo para a próxima fase da sua vida.</h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">Casas, apartamentos e chácaras selecionados a dedo, com visita agendada em dois cliques.</p>

          <form onSubmit={(e) => { e.preventDefault(); set({ onlyFavs: false }); results() }} className="mt-10 max-w-4xl rounded-3xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
            <div className="flex gap-1 p-1" role="group" aria-label="Comprar ou alugar">
              {(['venda', 'aluguel'] as const).map((d) => (
                <button key={d} type="button" aria-pressed={filters.deal === d} onClick={() => setDeal(d)}
                  className={`min-h-10 cursor-pointer rounded-full px-5 text-sm font-bold transition-colors ${filters.deal === d ? 'bg-white text-[#0F2A3D]' : 'text-white hover:bg-white/10'}`}>
                  {d === 'venda' ? 'Comprar' : 'Alugar'}
                </button>
              ))}
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <select className={`${control} w-full`} value={filters.hood} onChange={(e) => set({ hood: e.target.value })} aria-label="Bairro">
                <option value="todos">Todos os bairros</option>
                {hoods.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
              <select className={`${control} w-full`} value={filters.kind} onChange={(e) => set({ kind: e.target.value as Filters['kind'] })} aria-label="Tipo de imóvel">
                <option value="todos">Todos os tipos</option>
                {kinds.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}
              </select>
              <button type="submit" className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B9853A] px-6 text-sm font-extrabold text-[#0B1D2A] transition-colors hover:bg-[#E2B872]">
                <Search size={16} aria-hidden="true" /> Buscar imóveis
              </button>
            </div>
          </form>
        </div>
      </section>

      <main id="imoveis" className="mx-auto max-w-6xl scroll-mt-12 px-5 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className={`${display} text-3xl`}>{filters.onlyFavs ? 'Seus favoritos' : filters.deal === 'venda' ? 'Imóveis à venda' : 'Imóveis para alugar'}</h2>
            <p className="mt-1 text-sm text-[#5B6670]" aria-live="polite"><span className="font-bold tabular-nums text-[#13212C]">{list.length}</span> {list.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}</p>
          </div>
          <select className={`${control} w-auto`} value={filters.sort} onChange={(e) => set({ sort: e.target.value as Filters['sort'] })} aria-label="Ordenar">
            <option value="relevancia">Mais relevantes</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="area">Maior área</option>
          </select>
        </div>

        <div className="mt-6 grid gap-4 rounded-3xl bg-white p-4 shadow-sm md:grid-cols-[auto_1fr_auto] md:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Quartos">
            {[0, 1, 2, 3, 4].map((n) => (
              <button key={n} type="button" aria-pressed={filters.minBeds === n} onClick={() => set({ minBeds: n })}
                className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors ${filters.minBeds === n ? 'border-[#0F2A3D] bg-[#0F2A3D] text-white' : 'border-[#0F2A3D]/15 hover:border-[#0F2A3D]/40'}`}>
                {n === 0 ? 'Quartos' : `${n}+`}
              </button>
            ))}
          </div>
          <label className="block">
            <span className="flex justify-between text-xs font-bold"><span>Até</span><span className="tabular-nums">{brl(filters.maxPrice)}{filters.deal === 'aluguel' && '/mês'}</span></span>
            <input type="range" min={filters.deal === 'venda' ? 500_000 : 1_500} max={MAX_PRICE[filters.deal]} step={filters.deal === 'venda' ? 50_000 : 100}
              value={filters.maxPrice} onChange={(e) => set({ maxPrice: Number(e.target.value) })} className="mt-2 w-full cursor-pointer accent-[#B9853A]" aria-label="Preço máximo" />
          </label>
          <div className="flex items-center gap-3">
            <button type="button" aria-pressed={filters.onlyFavs} onClick={() => set({ onlyFavs: !filters.onlyFavs })}
              className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors ${filters.onlyFavs ? 'border-[#B42318] bg-[#B42318] text-white' : 'border-[#0F2A3D]/15 hover:border-[#0F2A3D]/40'}`}>
              <Heart size={15} fill={filters.onlyFavs ? 'currentColor' : 'none'} aria-hidden="true" /> Favoritos
            </button>
            {dirty && <button type="button" onClick={() => setFilters({ ...defaultFilters, deal: filters.deal, maxPrice: MAX_PRICE[filters.deal] })} className="min-h-10 cursor-pointer text-sm font-bold text-[#8A5F22] underline underline-offset-4">Limpar</button>}
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#0F2A3D]/20 p-10 text-center">
            <p className="font-bold">{filters.onlyFavs ? 'Você ainda não favoritou nenhum imóvel desta aba.' : 'Nenhum imóvel com esses filtros.'}</p>
            <p className="mt-1 text-sm text-[#5B6670]">{filters.onlyFavs ? 'Toque no coração das fotos para guardar os que gostar.' : 'Aumente o preço máximo ou escolha outro bairro.'}</p>
          </div>
        ) : (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <Card key={p.id} p={p} fav={favs.includes(p.id)} onFav={() => toggleFav(p.id)} onOpen={() => setOpen(p)} />)}
          </ul>
        )}
      </main>

      <footer className="bg-[#0B1D2A] px-5 py-10 text-sm text-white/70">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2">
          <div>
            <p className={`${display} text-xl text-white`}>Solare <span className="text-[#E2B872]">Imóveis</span></p>
            <p className="mt-2">Projeto demonstrativo da Cubo Virtual: marca, imóveis e preços são fictícios.</p>
          </div>
          <details className="sm:text-right">
            <summary className="cursor-pointer">Créditos das fotos (Wikimedia Commons)</summary>
            <ul className="mt-2 grid gap-1 text-xs">
              {Object.entries(credits).map(([id, c]) => (
                <li key={id}>{id === 'hero' ? 'Capa' : propertyOf(id).title}: <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline">{c.author}</a> ({c.license})</li>
              ))}
            </ul>
          </details>
        </div>
      </footer>

      {open && <Sheet p={open} fav={favs.includes(open.id)} onFav={() => toggleFav(open.id)} onClose={() => setOpen(null)} notify={notify} />}

      {toast && (
        <div role="status" className="fixed inset-x-3 bottom-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl bg-[#0B1D2A] p-4 text-sm text-white shadow-2xl">
          <CalendarCheck size={20} className="shrink-0 text-[#E2B872]" aria-hidden="true" /> {toast}
        </div>
      )}
    </div>
  )
}

function Specs({ p, className = '' }: { p: Property; className?: string }) {
  const item = 'flex items-center gap-1.5'
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#5B6670] ${className}`}>
      <li className={item}><BedDouble size={16} aria-hidden="true" /> {p.beds} {p.beds === 1 ? 'quarto' : 'quartos'}</li>
      <li className={item}><Bath size={16} aria-hidden="true" /> {p.baths} {p.baths === 1 ? 'banheiro' : 'banheiros'}</li>
      <li className={item}><Car size={16} aria-hidden="true" /> {p.parking} {p.parking === 1 ? 'vaga' : 'vagas'}</li>
      <li className={item}><Ruler size={16} aria-hidden="true" /> {p.area.toLocaleString('pt-BR')} m²</li>
    </ul>
  )
}

function FavButton({ fav, onFav, title }: { fav: boolean; onFav: () => void; title: string }) {
  return (
    <button type="button" onClick={onFav} aria-pressed={fav} aria-label={fav ? `Tirar ${title} dos favoritos` : `Favoritar ${title}`}
      className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/90 text-[#B42318] shadow transition-transform hover:scale-110">
      <Heart size={19} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
    </button>
  )
}

function Card({ p, fav, onFav, onOpen }: { p: Property; fav: boolean; onFav: () => void; onOpen: () => void }) {
  return (
    <li className="group relative overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-xl">
      <div className="relative overflow-hidden">
        <img src={photo(p.id)} alt={p.title} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {p.badges.map((b) => <span key={b} className="rounded-full bg-[#0B1D2A]/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">{b}</span>)}
        </div>
        <div className="absolute right-3 top-3 z-10"><FavButton fav={fav} onFav={onFav} title={p.title} /></div>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#8A5F22]"><MapPin size={13} aria-hidden="true" /> {p.hood}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug">
          {/* o botão cobre o card todo; o coração fica acima dele */}
          <button type="button" onClick={onOpen} className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#B9853A]">{p.title}</button>
        </h3>
        <Specs p={p} className="mt-3" />
        <p className={`${display} mt-4 text-2xl font-semibold text-[#0F2A3D]`}>{priceLabel(p)}</p>
        {p.condo > 0 && <p className="text-xs text-[#5B6670]">Condomínio {brl(p.condo)} · IPTU {brl(p.iptu)}/mês</p>}
      </div>
    </li>
  )
}

function Sheet({ p, fav, onFav, onClose, notify }: { p: Property; fav: boolean; onFav: () => void; onClose: () => void; notify: (m: string) => void }) {
  const [down, setDown] = useState(20)
  const [years, setYears] = useState(30)
  const [day, setDay] = useState(0)
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>('Manhã')
  const [name, setName] = useState('')
  const [days] = useState(() => visitDays(new Date()))
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    box.current?.focus()
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', esc) }
  }, [onClose])

  const sim = financing(p.price, down, years)
  const dateLabel = (d: Date) => d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '')
  const chip = (on: boolean) => `min-h-11 cursor-pointer rounded-xl border px-3 text-sm font-bold transition-colors ${on ? 'border-[#0F2A3D] bg-[#0F2A3D] text-white' : 'border-[#0F2A3D]/15 hover:border-[#0F2A3D]/40'}`

  const schedule = (e: React.FormEvent) => {
    e.preventDefault()
    notify(`Visita pedida para ${dateLabel(days[day])}, ${period.toLowerCase()}${name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}. Um corretor confirma pelo WhatsApp em minutos.`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-[#0B1D2A]/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={p.title}
        className="solare-sheet relative h-full w-full max-w-xl overflow-y-auto bg-[#F6F3EE] shadow-2xl outline-none">
        <div className="relative">
          <img src={photo(p.id)} alt={p.title} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
          <div className="absolute right-3 top-3 flex gap-2">
            <FavButton fav={fav} onFav={onFav} title={p.title} />
            <button type="button" onClick={onClose} aria-label="Fechar" className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/90 shadow"><X size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div className="p-6">
          <p className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#8A5F22]"><MapPin size={13} aria-hidden="true" /> {p.hood} · Campinas</p>
          <h2 className={`${display} mt-2 text-3xl leading-tight`}>{p.title}</h2>
          <p className={`${display} mt-3 text-3xl font-semibold text-[#0F2A3D]`}>{priceLabel(p)}</p>
          <Specs p={p} className="mt-4" />
          <p className="mt-5 leading-relaxed">{p.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.features.map((f) => <li key={f} className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold">{f}</li>)}
          </ul>

          <section className="mt-8 rounded-3xl bg-white p-5" aria-labelledby="sim">
            {p.deal === 'venda' ? (
              <>
                <h3 id="sim" className="font-bold">Simule o financiamento</h3>
                <label className="mt-4 block">
                  <span className="flex justify-between text-sm"><span>Entrada</span><span className="font-bold tabular-nums">{down}% · {brl(p.price * down / 100)}</span></span>
                  <input type="range" min={20} max={80} step={5} value={down} onChange={(e) => setDown(Number(e.target.value))} className="mt-2 w-full cursor-pointer accent-[#B9853A]" aria-label="Entrada em porcentagem" />
                </label>
                <div className="mt-4 flex gap-2" role="group" aria-label="Prazo">
                  {[20, 30, 35].map((y) => <button key={y} type="button" aria-pressed={years === y} onClick={() => setYears(y)} className={`${chip(years === y)} flex-1`}>{y} anos</button>)}
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-[#F6F3EE] p-3"><dt className="text-[#5B6670]">1ª parcela</dt><dd className={`${display} text-xl font-semibold tabular-nums`}>{brl(sim.first)}</dd></div>
                  <div className="rounded-2xl bg-[#F6F3EE] p-3"><dt className="text-[#5B6670]">Última parcela</dt><dd className={`${display} text-xl font-semibold tabular-nums`}>{brl(sim.last)}</dd></div>
                </dl>
                <p className="mt-3 text-xs text-[#5B6670]">Tabela SAC, taxa ilustrativa de 11,5% ao ano, sem seguros. Valor financiado: {brl(sim.financed)}.</p>
              </>
            ) : (
              <>
                <h3 id="sim" className="font-bold">Quanto custa por mês</h3>
                <dl className="mt-4 grid gap-2 text-sm">
                  {[['Aluguel', p.price], ['Condomínio', p.condo], ['IPTU', p.iptu]].map(([k, v]) => (
                    <div key={k} className="flex justify-between"><dt className="text-[#5B6670]">{k}</dt><dd className="tabular-nums">{brl(v as number)}</dd></div>
                  ))}
                  <div className="flex justify-between border-t border-[#0F2A3D]/10 pt-2 font-bold"><dt>Total</dt><dd className="tabular-nums">{brl(monthlyCost(p))}</dd></div>
                </dl>
                <p className="mt-3 text-xs text-[#5B6670]">Garantia por seguro-fiança ou título de capitalização, sem fiador.</p>
              </>
            )}
          </section>

          <form onSubmit={schedule} className="mt-6 rounded-3xl bg-white p-5" aria-labelledby="visita">
            <h3 id="visita" className="font-bold">Agende uma visita</h3>
            <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Dia">
              {days.map((d, i) => <button key={i} type="button" aria-pressed={day === i} onClick={() => setDay(i)} className={`${chip(day === i)} capitalize`}>{dateLabel(d)}</button>)}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Período">
              {PERIODS.map((x) => <button key={x} type="button" aria-pressed={period === x} onClick={() => setPeriod(x)} className={chip(period === x)}>{x}</button>)}
            </div>
            <label className="mt-4 block text-sm font-semibold">Seu nome
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${control} mt-1 w-full cursor-text`} placeholder="Como o corretor deve te chamar" />
            </label>
            <button type="submit" className="mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B9853A] font-extrabold text-[#0B1D2A] transition-colors hover:bg-[#E2B872]">
              <CalendarCheck size={18} aria-hidden="true" /> Pedir visita
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
