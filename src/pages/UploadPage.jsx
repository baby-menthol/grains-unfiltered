import { useState } from "react";
import { Arrow, Eyebrow, Wordmark, btn } from "../components/Brand";

export default function UploadPage({ go }) {
	const [file, setFile] = useState(null);
	const [submitted, setSubmitted] = useState(false);
	if (submitted)
		return (
			<div className="grid min-h-screen place-items-center bg-ink px-6">
				<div className="w-full max-w-lg text-center">
					<div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-acid text-3xl text-ink">
						✓
					</div>
					<Eyebrow>Sent for review</Eyebrow>
					<h1 className="mt-5 font-serif text-7xl leading-[.84]">
						Your mark
						<br />
						<em className="font-normal text-acid">is on its way.</em>
					</h1>
					<p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-muted">
						We’ll take a look and keep you posted. Your pattern will stay
						private until it’s approved.
					</p>
					<button
						onClick={() => go("dashboard")}
						className={`${btn.link} mt-10`}
					>
						Back to your shelf <Arrow />
					</button>
				</div>
			</div>
		);
	return (
		<div className="min-h-screen bg-[#111110]">
			<div className="grain-overlay" />
			<header className="relative z-10 flex h-20 items-center justify-between border-b border-white/15 px-[4vw]">
				<button onClick={() => go("dashboard")} className={btn.icon}>
					<Wordmark />
				</button>
				<button onClick={() => go("dashboard")} className={btn.ghost}>
					Cancel <Arrow />
				</button>
			</header>
			<main className="mx-auto grid max-w-6xl gap-16 px-6 py-16 lg:grid-cols-[.8fr_1.2fr] lg:px-12">
				<div>
					<Eyebrow>Share a pattern</Eyebrow>
					<h1 className="mt-5 font-serif text-7xl leading-[.82] tracking-[-.06em]">
						Leave your
						<br />
						<em className="font-normal text-acid">mark.</em>
					</h1>
					<p className="mt-7 max-w-sm text-sm leading-relaxed text-muted">
						Upload a seamless SVG and we’ll make sure your name travels with it.
					</p>
					<div className="mt-12 border-l border-acid pl-5">
						<p className="font-mono text-[10px] uppercase text-acid">
							Before you send
						</p>
						<p className="mt-3 text-sm leading-relaxed text-muted">
							SVG only · Max 5 MB
							<br />
							You own the design · Always credited
							<br />
							Every submission is reviewed
						</p>
					</div>
				</div>
				<form
					onSubmit={(e) => {
						e.preventDefault();
						if (file) setSubmitted(true);
					}}
					className="border border-white/15 bg-[#171716] p-6 sm:p-10"
				>
					<div className="grid gap-7">
						<label className="block">
							<span className="font-mono text-[10px] uppercase text-muted">
								Pattern title
							</span>
							<input
								required
								maxLength={80}
								placeholder="e.g. Morning Tide"
								className="mt-3 w-full border-b border-white/25 bg-transparent pb-3 text-lg outline-none placeholder:text-white/25 focus:border-acid"
							/>
						</label>
						<label className="block">
							<span className="font-mono text-[10px] uppercase text-muted">
								Your name / studio
							</span>
							<input
								required
								maxLength={80}
								placeholder="How we’ll credit you"
								className="mt-3 w-full border-b border-white/25 bg-transparent pb-3 text-lg outline-none placeholder:text-white/25 focus:border-acid"
							/>
						</label>
						<label className="block">
							<span className="font-mono text-[10px] uppercase text-muted">
								Short description{" "}
								<span className="normal-case text-white/30">(optional)</span>
							</span>
							<textarea
								rows="2"
								placeholder="What inspired this study?"
								className="mt-3 w-full resize-none border-b border-white/25 bg-transparent pb-3 text-lg outline-none placeholder:text-white/25 focus:border-acid"
							/>
						</label>
						<label className="block">
							<span className="font-mono text-[10px] uppercase text-muted">
								SVG file
							</span>
							<span
								className={`mt-3 flex min-h-32 cursor-pointer flex-col items-center justify-center border border-dashed p-5 text-center ${file ? "border-acid bg-acid/5" : "border-white/25"}`}
							>
								<input
									required
									type="file"
									accept=".svg,image/svg+xml"
									onChange={(e) => {
										const next = e.target.files?.[0];
										if (
											next &&
											next.size <= 5 * 1024 * 1024 &&
											(next.type === "image/svg+xml" ||
												next.name.toLowerCase().endsWith(".svg"))
										)
											setFile(next);
									}}
									className="sr-only"
								/>
								<span className="font-mono text-xs">
									{file ? file.name : "Drop your SVG here or browse"}
								</span>
								<small className="mt-2 text-[10px] text-muted">
									{file
										? `${(file.size / 1024).toFixed(1)} KB · Ready to upload`
										: "SVG · up to 5 MB"}
								</small>
							</span>
						</label>
						<label className="flex gap-3 text-xs leading-relaxed text-muted">
							<input required type="checkbox" className="mt-1 accent-acid" />I
							own this design or have permission to share it with Grain.
						</label>
						<button
							disabled={!file}
							className={`${btn.solid} px-5 py-4 disabled:cursor-not-allowed disabled:opacity-40`}
						>
							Submit for review <Arrow />
						</button>
					</div>
				</form>
			</main>
		</div>
	);
}
