import { useRef, useState } from 'react'
import { Arrow, Eyebrow } from './Brand'

const TICKER_ITEMS = [
  'Make it yours',
  'Keep the credit',
  'Remix freely',
  'Always credited',
  'Small wonders',
]

export function MarqueeTicker() {
  const track = TICKER_ITEMS.flatMap((item, i) => [
    <span key={`a-${item}`} className="mx-6 inline-flex items-center gap-6">
      <span className="transition-colors duration-300 group-hover/ticker:text-paper">{item}</span>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-acid/70" aria-hidden />
    </span>,
    i === TICKER_ITEMS.length - 1 ? (
      <span key="a-sep" className="mx-3 text-white/20" aria-hidden>
        —
      </span>
    ) : null,
  ]).filter(Boolean)

  return (
    <div
      className="group/ticker relative overflow-hidden border-y border-white/10 bg-[#141413] py-4"
      aria-label="Make it yours — Keep the credit — Remix freely"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#141413] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#141413] to-transparent sm:w-24" />
      <div className="marquee-track flex w-max font-mono text-sm uppercase tracking-[0.18em] text-acid">
        {[0, 1].map(copy => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {track}
          </div>
        ))}
      </div>
    </div>
  )
}

const STYLE_CARDS = [
  { label: 'Warm geometry', color: '#d95d39', accent: '#f4d7a1', patternIndex: 2 },
  { label: 'Soft current', color: '#333b82', accent: '#e9d9b3', patternIndex: 1 },
  { label: 'Wild garden', color: '#6d958b', accent: '#f0e6c8', patternIndex: 4 },
]

function StyleCard({ card, index, onOpen }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = e => {
    const el = ref.current
    if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const px = (e.clientX - left) / width - 0.5
    const py = (e.clientY - top) / height - 0.5
    setTilt({ x: py * -10, y: px * 10 })
  }

  const resetTilt = () => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(card.patternIndex)}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      onFocus={() => setHovered(true)}
      onBlur={resetTilt}
      className="style-card group relative aspect-[1.6] overflow-hidden p-6 text-left outline-none transition-shadow duration-500 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] focus-visible:ring-2 focus-visible:ring-acid focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      style={{
        backgroundColor: card.color,
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.03 : 1})`,
      }}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border-[18px] transition-all duration-500 group-hover:scale-110 group-hover:opacity-90 group-focus-visible:scale-110"
        style={{ borderColor: `${card.accent}55` }}
        aria-hidden
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="inline-flex w-fit items-center gap-2 font-mono text-xs">
          <span
            className={`inline-block transition-transform duration-300 ${hovered ? 'translate-x-1' : ''}`}
          >
            0{index + 1}
          </span>
          <span
            className={`h-px bg-acid/70 transition-all duration-500 ${hovered ? 'w-8 opacity-100' : 'w-0 opacity-0'}`}
            aria-hidden
          />
        </span>

        <div className="flex items-end justify-between gap-4">
          <b className="font-serif text-4xl leading-none transition-transform duration-500 group-hover:translate-x-1 group-focus-visible:translate-x-1">
            {card.label.split(' ').map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <span
                  className="inline-block transition-transform duration-500 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </b>
          <span
            className={`mb-1 shrink-0 font-mono text-acid transition-all duration-300 ${hovered ? 'translate-x-1 translate-y-[-2px] opacity-100' : 'translate-x-0 opacity-70'}`}
            aria-hidden
          >
            <Arrow />
          </span>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-acid transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
        aria-hidden
      />
    </button>
  )
}

export function StyleCardsSection({ onOpen }) {
  return (
    <section className="px-[8.5vw] py-28">
      <Eyebrow>A tiny universe</Eyebrow>
      <h2 className="mt-4 font-serif text-6xl leading-[.85] tracking-[-.05em] md:text-8xl">
        One shape.
        <br />A thousand <em className="font-normal text-acid">moods.</em>
      </h2>
      <p className="mt-5 text-muted">Tap a study, then take it somewhere new.</p>

      <div className="mt-12 grid gap-px border border-white/15 bg-white/15 md:grid-cols-3">
        {STYLE_CARDS.map((card, i) => (
          <StyleCard
            key={card.label}
            card={card}
            index={i}
            onOpen={onOpen}
          />
        ))}
      </div>
    </section>
  )
}
