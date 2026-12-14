import { Arrow, Eyebrow, Wordmark, btn } from "../components/Brand";
import { MarqueeTicker, StyleCardsSection } from "../components/HomeSections";
import {
	defaultControls,
	palettes,
	patterns,
	PatternSvg,
} from "../components/PatternKit";

export default function Home({ goGenerator, goComingSoon, goLogin }) {
	// const [dialog, setDialog] = useState(false); const [toast, setToast] = useState('');
	// const notify = msg => { setToast(msg); setTimeout(() => setToast(''), 2800) }
	return (
		<div id="top">
			<div className="grain-overlay" />
			<header className="absolute z-10 flex h-19 w-full items-center border-b border-white/10 px-[4vw]">
				<Wordmark />
				<nav className="ml-auto mr-10 hidden gap-7 text-sm md:flex">
					<a href="#library">Library</a>
					<button onClick={() => goComingSoon()} className={btn.nav}>
						Contribute
					</button>
				</nav>
				<div className="flex items-center gap-5">
					<button
						onClick={() => goLogin()}
						className={`${btn.ghost} text-muted hover:text-paper`}
					>
						Sign in
					</button>
					<button onClick={() => goGenerator()} className={btn.ghost}>
						Open generator <Arrow />
					</button>
				</div>
			</header>
			<main>
				<section className="flex min-h-screen flex-col justify-between px-[8.5vw] pb-9 pt-31">
					<Eyebrow>
						Pattern library <span className="mx-2 inline-block w-8 border-t" />{" "}
						001-infinity{" "}
					</Eyebrow>
					<div className="mb-[8vh] mt-16">
						<h1 className="font-serif text-[clamp(4.5rem,9vw,9.4rem)] leading-[.82] tracking-[-.06em]">
							A living library
							<br />
							of <em className="font-normal text-acid">small wonders.</em>
						</h1>
						<p className="mt-8 max-w-sm text-[15px] leading-relaxed text-[#c3c2bb]">
							Make a wallpaper from a pattern worth keeping. Every tile is made
							by an independent creator and built to be remixed.
						</p>
						<button
							onClick={() => goGenerator()}
							className={`${btn.link} mt-8`}
						>
							Start making <Arrow />
						</button>
					</div>
					<div className="grid grid-cols-3 font-mono text-[10px] uppercase text-muted">
						<span>Scroll to wander</span>
						<span className="text-center text-lg text-acid"></span>
						<span className="text-right">Built from community shapes</span>
					</div>
				</section>
				<MarqueeTicker />
				<StyleCardsSection onOpen={goGenerator} />
				<section
					id="library"
					className="border-t border-white/15 px-[8.5vw] py-28"
				>
					<Eyebrow>From the library</Eyebrow>
					<div className="flex flex-wrap items-end justify-between gap-6">
						<h2 className="mt-4 font-serif text-6xl leading-[.85] tracking-[-.05em] md:text-8xl">
							Find a rhythm
							<br />
							that feels <em className="font-normal text-acid">like yours.</em>
						</h2>
						<button onClick={() => goGenerator()} className={btn.underline}>
							Explore all 128 patterns <Arrow />
						</button>
					</div>
					<div className="mt-14 grid gap-5 md:grid-cols-3">
						{patterns.slice(0, 3).map((p, i) => (
							<button
								key={p[0]}
								onClick={() => goGenerator(i)}
								className={btn.card}
							>
								<div className="aspect-[1.22] overflow-hidden">
									<PatternSvg
										pattern={p}
										palette={palettes[i + 1]}
										controls={defaultControls}
										className="h-full w-full transition-transform duration-500 group-hover:scale-105"
									/>
								</div>
								<div className="mt-3 flex justify-between font-mono text-[11px]">
									<span className="transition-colors duration-300 group-hover:text-acid">
										{p[0]}
									</span>
									<span className="text-muted">by {p[2]}</span>
								</div>
							</button>
						))}
					</div>
				</section>
				<section className="relative min-h-[600px] overflow-hidden bg-[#6d958b] px-[8.5vw] py-8">
					<div className="absolute -right-20 -top-20 h-[45vw] w-[45vw] rounded-full border-[40px] border-[#f0e6c8] opacity-70" />
					<div className="relative flex justify-between font-mono text-[10px] uppercase">
						<span>01 / 03</span>
						<span>Canvas waiting</span>
					</div>
					<div className="relative mt-52">
						<Eyebrow>Make a new view</Eyebrow>
						<h2 className="mt-3 font-serif text-7xl leading-[.85] md:text-9xl">
							Take it for
							<br />a <em className="font-normal text-acid">spin.</em>
						</h2>
						<button
							onClick={() => goGenerator()}
							className={`${btn.link} mt-8`}
						>
							Open the generator <Arrow />
						</button>
					</div>
				</section>
				<section className="px-[8.5vw] py-28">
					<Eyebrow>Not a stock library</Eyebrow>
					<p className="mt-12 max-w-5xl font-serif text-6xl leading-[.9] tracking-[-.04em] md:text-8xl">
						Patterns carry a point of view.{" "}
						<em className="font-normal text-acid">That's the point.</em>
					</p>
					<div className="mt-20 flex justify-between font-mono text-[10px] uppercase text-muted">
						<span>Made slowly, shared freely.</span>
						<span className="text-xl text-acid"></span>
					</div>
				</section>
				<section
					id="contribute"
					className="grid border-y border-white/15 md:grid-cols-2"
				>
					<div className="min-h-100 bg-[#d95d39] p-8">
						<div className="h-full rounded-full border-[min(6vw,80px)] border-[#f4d7a1]" />
					</div>
					<div className="p-[8.5vw]">
						<Eyebrow>For pattern makers</Eyebrow>
						<h2 className="mt-4 font-serif text-7xl leading-[.85]">
							Leave your
							<br />
							<em className="font-normal text-acid">mark.</em>
						</h2>
						<p className="mt-8 max-w-sm leading-relaxed text-[#c3c2bb]">
							Upload a seamless SVG. We'll keep your name attached, make it
							recolorable, and put it in front of people who care about the
							details.
						</p>
						<button
							onClick={() => goComingSoon()}
							className={`${btn.link} mt-8`}
						>
							Submit your pattern <Arrow />
						</button>
						<small className="mt-5 block text-xs text-muted">
							SVG only - You keep your rights - Always credited
						</small>
					</div>
				</section>
			</main>
			<footer className="flex flex-wrap items-center justify-between gap-6 px-[4vw] py-8 text-xs text-muted">
				<Wordmark />
				<p> © 2026 Grain.unfiltered — All rights reserved.</p>
				<div className="flex gap-5">
					<a href="#top">Instagram</a>
					<a href="#top">Are.na</a>
					<a href="#top">Terms</a>
				</div>
			</footer>
			{/* {dialog && <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5"><form onSubmit={e=>{e.preventDefault();setDialog(false);notify("Sent. We will be in touch shortly.")}} className="relative w-full max-w-lg bg-[#e8e6df] p-8 text-ink"><button type="button" onClick={()=>setDialog(false)} className="absolute right-4 top-3 text-3xl"></button><Eyebrow>Share a pattern</Eyebrow><h2 className="mt-4 font-serif text-5xl leading-none">Let's see what<br/><em className="text-[#d95d39]">you're making.</em></h2><div className="mt-7 grid gap-4"><label className="text-sm">Pattern title<input required placeholder="e.g. Morning Tide" className="mt-1 w-full border-b border-ink bg-transparent p-2 outline-none"/></label><label className="text-sm">Your name / studio<input required placeholder="How we'll credit you" className="mt-1 w-full border-b border-ink bg-transparent p-2 outline-none"/></label><label className="text-sm">Drop an SVG here<input required type="file" accept=".svg,image/svg+xml" className="mt-2 block text-xs"/></label><label className="text-xs"><input required type="checkbox" className="mr-2"/>I own this design or have permission to share it.</label><button className="mt-2 bg-ink px-4 py-3 font-mono text-xs text-paper">Send for review </button></div></form></div>} */}
			{/* {toast && <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 bg-acid px-4 py-3 font-mono text-xs text-ink">{toast}</div>} */}
		</div>
	);
}
