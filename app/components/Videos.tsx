'use client'

import { useRef } from 'react'
import { ArrowUpRight, Volume2 } from 'lucide-react'

// Vídeos de anúncio feitos pela Cubo para marcas-conceito (fictícias); arquivos em public/videos
const videos = [
  { slug: 'burger', client: 'Brasa Burger', segment: 'Hamburgueria' },
  { slug: 'barbearia', client: 'Navalha de Ouro', segment: 'Barbearia' },
  { slug: 'acai', client: 'Açaí da Praia', segment: 'Açaiteria' },
  { slug: 'roupa', client: 'Bella Moda', segment: 'Loja de roupas' },
  { slug: 'salao', client: 'Studio Glamour', segment: 'Salão de beleza' },
]

const whatsapp = `https://wa.me/5521920428152?text=${encodeURIComponent('Olá! Vim pelo site e quero um vídeo para o meu negócio.')}`

function Phone({ slug, client, segment }: (typeof videos)[number]) {
  const ref = useRef<HTMLVideoElement>(null)
  // toca no mudo em loop; clique liga o som daquele vídeo
  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted) v.play()
  }

  return (
    <figure className="group min-w-[220px] snap-start border-2 border-line bg-card p-2 transition-all hover:-translate-y-1 hover:border-ink hover:shadow-brutal">
      <button type="button" onClick={toggleSound} className="relative block aspect-[9/16] w-full overflow-hidden border-2 border-ink bg-black" aria-label={`Ativar som do vídeo ${client}`}>
        <video ref={ref} src={`/videos/${slug}.mp4`} poster={`/videos/${slug}.jpg`} className="size-full object-cover" autoPlay muted loop playsInline preload="metadata" />
        <span className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-full bg-black/60 text-white">
          <Volume2 size={18} aria-hidden="true" />
        </span>
      </button>
      <figcaption className="px-1 pb-1 pt-3">
        <p className="text-xs font-extrabold uppercase tracking-[.16em] text-primary">{segment}</p>
        <p className="mt-1 text-lg font-extrabold tracking-[-.03em]">{client}</p>
      </figcaption>
    </figure>
  )
}

export default function Videos() {
  return (
    <section id="videos" className="site-grid border-b-2 border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow text-primary">Vídeos e criativos</p>
            <h2 className="section-title mt-6 max-w-4xl text-balance">Anúncio que para o dedo no feed.</h2>
          </div>
          <p className="max-w-sm text-base font-medium text-subtle">
            Vídeos curtos para Reels, Stories e tráfego pago: edição, legenda, narração e chamada para o direct. Exemplos feitos para marcas-conceito.
          </p>
        </div>

        <div className="mt-14 flex snap-x gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {videos.map((v) => <Phone key={v.slug} {...v} />)}
        </div>

        <a href={whatsapp} className="mt-10 inline-flex min-h-14 items-center justify-center gap-3 border-2 border-ink bg-accent px-7 font-extrabold text-black shadow-brutal transition-transform hover:-translate-y-1">
          Quero um vídeo assim <ArrowUpRight size={21} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
