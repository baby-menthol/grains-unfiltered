import { Arrow, Eyebrow, Wordmark, btn } from "../components/Brand";

const studies = [
	["Double Dream", "#d95d39", "Published"],
	["Soft Current", "#333b82", "Published"],
	["Small Hours", "#6d958b", "In review"],
];

export default function DashboardPage({ go }) {
	return (
		<div className="min-h-screen bg-[#111110]">
			<div className="grain-overlay" />
			<header className="relative z-10 flex h-20 items-center justify-between border-b border-white/15 px-[4vw]">
				<Wordmark />
				<nav className="hidden items-center gap-7 font-mono text-xs uppercase text-muted md:flex">
					<button className={`${btn.nav} text-acid`}>Your shelf</button>
					<button onClick={() => go("home")} className={btn.nav}>
						Explore library
					</button>
				</nav>
				<div className="flex items-center gap-4">
					<span className="hidden text-xs text-muted sm:block">
						Nia Tavares
					</span>
					<button onClick={() => go("home")} className={btn.ghost}>
						Sign out <Arrow />
					</button>
				</div>
			</header>
			<main className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
				<div className="flex flex-wrap items-end justify-between gap-8">
					<div>
						<Eyebrow>Creator dashboard</Eyebrow>
						<h1 className="mt-4 font-serif text-7xl leading-[.82] tracking-[-.06em]">
							Your <em className="font-normal text-acid">shelf.</em>
						</h1>
						<p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
							Patterns you’ve shared with the Grain archive, all in one place.
						</p>
					</div>
					<button
						onClick={() => go("upload")}
						className={`${btn.solid} px-5 py-3`}
					>
						Submit a pattern <Arrow />
					</button>
				</div>
				<div className="mt-16 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-4">
					{[
						["Total patterns", "03"],
						["Published", "02"],
						["In review", "01"],
						["Joined", "APR ’26"],
					].map(([label, value]) => (
						<div key={label} className="bg-[#171716] p-5">
							<span className="font-mono text-[10px] uppercase text-muted">
								{label}
							</span>
							<b className="mt-4 block font-serif text-4xl">{value}</b>
						</div>
					))}
				</div>
				<div className="mt-16 flex items-center justify-between border-b border-white/15 pb-4">
					<Eyebrow>Your patterns</Eyebrow>
					<span className="font-mono text-[10px] uppercase text-muted">
						03 studies
					</span>
				</div>
				<div className="grid gap-6 py-8 md:grid-cols-3">
					{studies.map(([name, color, status]) => (
						<article key={name} className="group">
							<div
								style={{ backgroundColor: color }}
								className="relative aspect-[1.2] overflow-hidden"
							>
								<div className="absolute inset-8 rounded-full border-[18px] border-white/60 transition-transform group-hover:scale-110" />
								<span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 font-mono text-[9px] uppercase text-paper">
									{status}
								</span>
							</div>
							<div className="mt-3 flex items-end justify-between">
								<div>
									<h2 className="font-serif text-3xl">{name}</h2>
									<p className="mt-1 font-mono text-[10px] uppercase text-muted">
										Added 14 Apr 2026
									</p>
								</div>
								<button
									onClick={() => go("generator")}
									className={`${btn.ghost} text-acid`}
								>
									Open <Arrow />
								</button>
							</div>
						</article>
					))}
				</div>
			</main>
		</div>
	);
}
