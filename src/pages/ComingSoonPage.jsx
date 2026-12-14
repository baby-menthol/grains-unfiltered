import { Arrow, Eyebrow, Wordmark, btn } from '../components/Brand'

export default function ComingSoonPage({ go }) {
  return (
    <div className="min-h-screen bg-ink">
      <div className="grain-overlay" />
      <header className="relative z-10 flex h-19 items-center border-b border-white/10 px-[4vw]">
        <button onClick={() => go('home')} className={btn.icon}>
          <Wordmark />
        </button>
      </header>
      <main className="relative grid min-h-[calc(100vh-4.75rem)] place-items-center px-[8.5vw] py-20">
        <div className="absolute -right-24 top-24 h-64 w-64 rounded-full border-[32px] border-[#d95d39]/40" />
        <div className="absolute -bottom-16 -left-16 h-80 w-80 rounded-full border-[48px] border-[#333b82]/50" />
        <div className="relative max-w-xl text-center">
          <Eyebrow>Contribute</Eyebrow>
          <h1 className="mt-5 font-serif text-7xl leading-[.85] tracking-[-.06em] md:text-8xl">
            Coming<br />
            <em className="font-normal text-acid">soon.</em>
          </h1>
          <p className="mx-auto mt-8 max-w-sm text-sm leading-relaxed text-[#c3c2bb]">
            We're building a place for pattern makers to share their work. Check back soon to submit your patterns and leave your mark.
          </p>
          <button
            onClick={() => go('home')}
            className={`${btn.link} mt-10`}
          >
            Back to home <Arrow />
          </button>
        </div>
      </main>
    </div>
  )
}
