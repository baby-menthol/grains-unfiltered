import { useRef, useState } from "react";
import { Arrow, Eyebrow, btn } from "../components/Brand";
import {
	defaultControls,
	palettes,
	patterns,
	PatternSvg,
} from "../components/PatternKit";

function Toggle({ active, onClick }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`${btn.toggle} relative h-5 w-9 rounded-full ${active ? "bg-acid" : "bg-white/20"}`}
		>
			<i
				className={`absolute top-1 h-3 w-3 rounded-full bg-ink transition-transform duration-300 ${active ? "translate-x-1" : "-translate-x-2"}`}
			/>
		</button>
	);
}

function SizeIcon({ type }) {
	const common = "h-4 w-4";
	if (type === "phone") {
		return (
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
				className={common}
			>
				<rect x="6" y="3" width="12" height="18" rx="2.5" />
				<path d="M10 5h4" />
			</svg>
		);
	}
	if (type === "tablet") {
		return (
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
				className={common}
			>
				<rect x="4" y="5" width="16" height="14" rx="2.2" />
				<path d="M9 19h6" />
			</svg>
		);
	}
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			className={common}
		>
			<rect x="4" y="5" width="16" height="14" rx="2" />
			<path d="M8 5V3h8v2" />
			<path d="M8 19v2h8v-2" />
		</svg>
	);
}

function getDefaultFileName(patternName) {
	return `grain-${patternName.toLowerCase().replaceAll(" ", "-")}`;
}

const defaultPhotoControls = {
	scale: 100,
	opacity: 100,
};

export default function Generator({ back, initialPattern = 0 }) {
	const [patternIndex, setPatternIndex] = useState(initialPattern);
	const [paletteIndex, setPaletteIndex] = useState(0);
	const [controls, setControls] = useState(defaultControls);
	const [format, setFormat] = useState("2560 x 1440");
	const [previewMode, setPreviewMode] = useState("desktop");
	const [isPreviewOpen, setIsPreviewOpen] = useState(false);
	const [fileName, setFileName] = useState(() =>
		getDefaultFileName(patterns[initialPattern][0]),
	);
	const [sceneImage, setSceneImage] = useState("");
	const [photoControls, setPhotoControls] = useState(defaultPhotoControls);
	const [toast, setToast] = useState("");
	const svgRef = useRef(null);
	const previewRef = useRef(null);
	const imageInputRef = useRef(null);
	const dragRef = useRef(null);
	const set = (key, val) => setControls((c) => ({ ...c, [key]: val }));
	const pattern = patterns[patternIndex],
		palette = palettes[paletteIndex];
	const downloadFileName = () => {
		const fallbackName = getDefaultFileName(pattern[0]);
		const trimmed = fileName.trim();
		const baseName = trimmed || fallbackName;
		return baseName.toLowerCase().endsWith(".png")
			? baseName
			: `${baseName}.png`;
	};
	const download = () => {
		const svg = svgRef.current;
		if (!svg) return;
		const dimensions = {
			"2560 x 1440": [2560, 1440],
			"1170 x 2532": [1170, 2532],
			"2048 x 2732": [2048, 2732],
		}[format] || [2560, 1440];
		const exportSvg = svg.cloneNode(true);
		if (!(exportSvg instanceof SVGElement)) {
			setToast("Could not create the PNG.");
			return;
		}
		exportSvg.setAttribute("width", String(dimensions[0]));
		exportSvg.setAttribute("height", String(dimensions[1]));
		const serialized = new XMLSerializer().serializeToString(exportSvg);
		const svgBlob = new Blob([serialized], {
			type: "image/svg+xml;charset=utf-8",
		});
		const svgUrl = URL.createObjectURL(svgBlob);
		const image = new Image();
		image.onload = () => {
			const canvas = document.createElement("canvas");
			canvas.width = dimensions[0];
			canvas.height = dimensions[1];
			const context = canvas.getContext("2d");
			if (!context) {
				URL.revokeObjectURL(svgUrl);
				setToast("Could not create the PNG.");
				return;
			}
			const drawPatternAndExport = () => {
				context.drawImage(image, 0, 0, canvas.width, canvas.height);
				canvas.toBlob((pngBlob) => {
					if (!pngBlob) {
						setToast("Could not create the PNG.");
						return;
					}
					const pngUrl = URL.createObjectURL(pngBlob);
					const link = document.createElement("a");
					link.href = pngUrl;
					link.download = downloadFileName();
					link.click();
					URL.revokeObjectURL(pngUrl);
					setToast("Wallpaper saved as a PNG.");
					setTimeout(() => setToast(""), 2500);
				}, "image/png");
				URL.revokeObjectURL(svgUrl);
			};
			if (!sceneImage) {
				drawPatternAndExport();
				return;
			}
			const scene = new Image();
			scene.onload = () => {
				const coverScale = Math.max(
					canvas.width / scene.width,
					canvas.height / scene.height,
				);
				const coverWidth = scene.width * coverScale;
				const coverHeight = scene.height * coverScale;
				const scaledWidth = coverWidth * (photoControls.scale / 100);
				const scaledHeight = coverHeight * (photoControls.scale / 100);
				const drawX = (canvas.width - scaledWidth) / 2;
				const drawY = (canvas.height - scaledHeight) / 2;
				context.save();
				context.globalAlpha = photoControls.opacity / 100;
				context.drawImage(scene, drawX, drawY, scaledWidth, scaledHeight);
				context.restore();
				drawPatternAndExport();
			};
			scene.onerror = () => {
				URL.revokeObjectURL(svgUrl);
				setToast("Could not load the photo for export.");
			};
			scene.src = sceneImage;
		};
		image.onerror = () => {
			URL.revokeObjectURL(svgUrl);
			setToast("Could not create the PNG.");
		};
		image.src = svgUrl;
	};
	const controlRows = [
		["scale", "Scale", 35, 115, "%"],
		["rotate", "Rotate", 0, 90, ""],
		["density", "Density", 20, 100, "%"],
		["stroke", "Stroke weight", 2, 38, ""],
		["opacity", "Opacity", 10, 100, "%"],
		["offsetX", "Offset X", -5000, 5000, ""],
		["offsetY", "Offset Y", -5000, 5000, ""],
		["hue", "Hue shift", 0, 360, ""],
		["saturation", "Saturation", 0, 200, "%"],
		["brightness", "Brightness", 50, 150, "%"],
		["contrast", "Contrast", 50, 180, "%"],
		["gap", "Tile gap", -20, 70, ""],
	];
	const selectCanvasSize = (size, sizeType) => {
		setFormat(size);
		setPreviewMode(sizeType);
	};
	const onPreviewPointerDown = (event) => {
		if (event.pointerType === "mouse" && event.button !== 0) return;
		event.preventDefault();
		previewRef.current?.setPointerCapture(event.pointerId);
		dragRef.current = {
			startX: event.clientX,
			startY: event.clientY,
			offsetX: controls.offsetX,
			offsetY: controls.offsetY,
		};
	};
	const onPreviewPointerMove = (event) => {
		if (!dragRef.current) return;
		event.preventDefault();
		const dx = event.clientX - dragRef.current.startX;
		const dy = event.clientY - dragRef.current.startY;
		const nextOffsetX = dragRef.current.offsetX + Math.round(dx * 0.5);
		const nextOffsetY = dragRef.current.offsetY + Math.round(dy * 0.5);
		setControls((current) => {
			if (current.offsetX === nextOffsetX && current.offsetY === nextOffsetY) {
				return current;
			}
			return {
				...current,
				offsetX: nextOffsetX,
				offsetY: nextOffsetY,
			};
		});
	};
	const onPreviewPointerUp = (event) => {
		if (!dragRef.current) return;
		previewRef.current?.releasePointerCapture(event.pointerId);
		dragRef.current = null;
	};
	const onSceneImageChange = (event) => {
		const file = event.target.files?.[0];
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setToast("Please upload an image file.");
			setTimeout(() => setToast(""), 2500);
			event.target.value = "";
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const result = reader.result;
			if (typeof result !== "string") {
				setToast("Could not load the image.");
				setTimeout(() => setToast(""), 2500);
				return;
			}
			setSceneImage(result);
			setPhotoControls(defaultPhotoControls);
		};
		reader.onerror = () => {
			setToast("Could not load the image.");
			setTimeout(() => setToast(""), 2500);
		};
		reader.readAsDataURL(file);
		event.target.value = "";
	};
	const clearSceneImage = () => {
		setSceneImage("");
		setPhotoControls(defaultPhotoControls);
		if (imageInputRef.current) imageInputRef.current.value = "";
	};
	return (
		<div className="min-h-screen">
			<div className="grain-overlay" />
			<header className="relative z-10 flex h-18 items-center justify-between border-b border-white/15 px-5">
				<button
					onClick={back}
					className={`${btn.icon} font-mono text-xl font-medium tracking-[-.11em]`}
				>
					GRAIN<sup className="ml-0.5 text-[.45em] tracking-normal"></sup>
				</button>
				<div className="hidden items-center gap-3 sm:flex">
					<span className="font-mono text-[10px] uppercase text-muted">
						File name
					</span>
					<input
						type="text"
						value={fileName}
						onChange={(e) => setFileName(e.target.value)}
						className="w-52 border-0 border-b border-white/30 bg-transparent px-0 py-1 font-mono text-xs text-paper outline-none focus:border-acid"
					/>
				</div>
				<div className="flex gap-4 font-mono text-xs">
					<button
						onClick={() => {
							setControls(defaultControls);
							setPaletteIndex(0);
							setPatternIndex(initialPattern);
							setFileName(getDefaultFileName(patterns[initialPattern][0]));
							setPhotoControls(defaultPhotoControls);
							setFormat("2560 x 1440");
							setPreviewMode("desktop");
						}}
						className={btn.ghost}
					>
						Reset
					</button>
					<button onClick={back} className={btn.ghost}>
						Exit{" "}
					</button>
				</div>
			</header>
			<main className="grid lg:grid-cols-[390px_1fr]">
				<aside className="generator-sidebar z-10 max-h-[calc(100vh-72px)] overflow-y-auto border-r border-white/15 bg-[#171716] p-6">
					<div className="flex justify-between border-b border-white/15 pb-5">
						<Eyebrow>Your study</Eyebrow>
						<span className="font-mono text-[10px] text-acid">G-0001</span>
					</div>
					<section className="border-b border-white/15 py-5">
						<div className="flex justify-between font-mono text-[10px] uppercase">
							<span>Pattern</span>
							<button
								onClick={() => {
									setPatternIndex(Math.floor(Math.random() * patterns.length));
									setPaletteIndex(Math.floor(Math.random() * palettes.length));
								}}
								className={`${btn.text} text-[10px] uppercase`}
							>
								Shuffle{" "}
							</button>
						</div>
						<div className="mt-3 grid grid-cols-6 gap-2">
							{patterns.map((p, i) => (
								<button
									title={p[0]}
									onClick={() => setPatternIndex(i)}
									className={`${btn.chip} aspect-square border text-[10px] ${i === patternIndex ? "border-acid bg-acid text-ink" : "border-white/20"}`}
									key={p[0]}
								>
									{String(i + 1).padStart(2, "0")}
								</button>
							))}
						</div>
						<p className="mt-3 text-sm text-muted">{pattern[0]}</p>
					</section>
					<section className="border-b border-white/15 py-5">
						<div className="flex justify-between font-mono text-[10px] uppercase">
							<span>Color study</span>
							<span className="text-muted">{palette[0]}</span>
						</div>
						<div className="mt-3 flex gap-2">
							{palettes.map((p, i) => (
								<button
									key={p[0]}
									title={p[0]}
									onClick={() => setPaletteIndex(i)}
									style={{ background: p[1] }}
									className={`${btn.chip} h-7 flex-1 rounded-full ${i === paletteIndex ? "ring-2 ring-acid ring-offset-2 ring-offset-[#171716]" : ""}`}
								/>
							))}
						</div>
					</section>
					<section className="py-5">
						<p className="mb-2 font-mono text-[10px] uppercase text-muted">
							Fine tune
						</p>
						<div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
							<span className="font-mono text-[10px] uppercase text-muted">
								Preview photo
							</span>
							<div className="flex items-center gap-2">
								<input
									ref={imageInputRef}
									type="file"
									accept="image/*"
									onChange={onSceneImageChange}
									className="hidden"
								/>
								<button
									type="button"
									onClick={() => imageInputRef.current?.click()}
									className={`${btn.ghost} border border-white/20 px-2 py-1 text-[10px] uppercase`}
								>
									Add photo
								</button>
								{sceneImage && (
									<button
										type="button"
										onClick={clearSceneImage}
										className={`${btn.ghost} text-[10px] uppercase text-muted`}
									>
										Remove
									</button>
								)}
							</div>
						</div>
						{sceneImage && (
							<div className="mb-4 border-b border-white/10 pb-3">
								<p className="mb-2 font-mono text-[10px] uppercase text-muted">
									Photo controls
								</p>
								{[
									["scale", "Photo scale", 50, 200, "%"],
									["opacity", "Photo opacity", 0, 100, "%"],
								].map(([key, label, min, max, suffix]) => (
									<label key={key} className="mb-3 block last:mb-0">
										<span className="flex justify-between font-mono text-[10px] uppercase">
											<span>{label}</span>
											<output className="text-acid">
												{photoControls[key]}
												{suffix}
											</output>
										</span>
										<input
											type="range"
											min={min}
											max={max}
											value={photoControls[key]}
											onChange={(e) =>
												setPhotoControls((current) => ({
													...current,
													[key]: +e.target.value,
												}))
											}
										/>
									</label>
								))}
							</div>
						)}
						{controlRows.map(([key, label, min, max, suffix]) => (
							<label key={key} className="mb-4 block">
								<span className="flex justify-between font-mono text-[10px] uppercase">
									<span>{label}</span>
									<output className="text-acid">
										{controls[key]}
										{suffix}
									</output>
								</span>
								<input
									type="range"
									min={min}
									max={max}
									value={controls[key]}
									onChange={(e) => set(key, +e.target.value)}
								/>
							</label>
						))}
						<label className="block">
							<span className="font-mono text-[10px] uppercase">
								Blend mode
							</span>
							<select
								value={controls.blend}
								onChange={(e) => set("blend", e.target.value)}
								className="mt-2 w-full border border-white/20 bg-ink p-2 text-xs"
							>
								<option>normal</option>
								<option>multiply</option>
								<option>screen</option>
								<option>overlay</option>
								<option>difference</option>
							</select>
						</label>
						{[
							["mirrored", "Mirror tile"],
							["texture", "Texture grain"],
							["invert", "Invert colors"],
							["mono", "Monochrome"],
							["caps", "Round caps"],
							["credited", "Credit the maker"],
						].map(([key, label]) => (
							<div
								key={key}
								className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase"
							>
								<span>{label}</span>
								<Toggle
									active={controls[key]}
									onClick={() => set(key, !controls[key])}
								/>
							</div>
						))}
					</section>
					<button
						onClick={download}
						className={`${btn.solid} w-full px-4 py-3`}
					>
						Export wallpaper{" "}
					</button>
					<p className="mt-3 text-center text-[10px] text-muted">
						PNG download - Personal use
					</p>
				</aside>
				<section className="flex min-h-[720px] flex-col items-center justify-center bg-[#131312] p-6">
					<div className="mb-4 flex w-full max-w-5xl items-center justify-between gap-3 font-mono text-[10px] uppercase text-muted">
						<div className="flex items-center gap-3">
							<span>{format}</span>
							<button
								type="button"
								onClick={() => setIsPreviewOpen(true)}
								className={`${btn.ghost} px-2 py-1 text-[10px] uppercase`}
							>
								Preview
							</button>
						</div>
						<div className="flex items-center gap-2">
							{[
								["Desktop", "2560 x 1440", "desktop"],
								["Phone", "1170 x 2532", "phone"],
								["Tablet", "2048 x 2732", "tablet"],
							].map(([name, size, iconType]) => (
								<button
									key={name}
									title={name}
									aria-label={name}
									onClick={() => selectCanvasSize(size, iconType)}
									className={`${btn.chip} flex h-9 w-9 items-center justify-center rounded-full border ${format === size ? "border-acid bg-acid/10 text-acid" : "border-white/15 text-muted"}`}
								>
									<SizeIcon type={iconType} />
								</button>
							))}
						</div>
					</div>

					{isPreviewOpen && (
						<div className="fixed inset-0 z-50 flex items-center justify-center">
							<div className="absolute inset-0 bg-black/60" onClick={() => setIsPreviewOpen(false)} />
							<div className="relative z-10 mx-4 w-full max-w-6xl rounded-lg bg-[#0f0f0f] p-6">
								<div className="mb-4 flex items-center justify-between">
									<h3 className="font-mono text-sm">Preview</h3>
									<button type="button" onClick={() => setIsPreviewOpen(false)} className={`${btn.ghost} px-2 py-1 text-[10px] uppercase`}>Close</button>
								</div>
								<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
									{/* Desktop preview */}
									<div className="flex flex-col items-center gap-2">
										<div className="w-96 overflow-hidden rounded shadow-lg">
											{sceneImage && (
												<img src={sceneImage} alt="Desktop preview scene" className="h-full w-full object-cover" style={{ opacity: photoControls.opacity / 100 }} />
											)}
											<PatternSvg pattern={pattern} palette={palette} controls={controls} transparentBackground={Boolean(sceneImage)} className="h-[360px] w-full" />
										</div>
										<span className="font-mono text-[10px] uppercase text-muted">Desktop</span>
									</div>
									{/* Phone preview */}
									<div className="flex flex-col items-center gap-2">
										<div className="w-40 overflow-hidden rounded shadow-lg">
											{sceneImage && (
												<img src={sceneImage} alt="Phone preview scene" className="h-full w-full object-cover" style={{ opacity: photoControls.opacity / 100 }} />
											)}
											<PatternSvg pattern={pattern} palette={palette} controls={controls} transparentBackground={Boolean(sceneImage)} className="aspect-[.46] w-full" />
										</div>
										<span className="font-mono text-[10px] uppercase text-muted">Phone</span>
									</div>
									{/* Tablet preview */}
									<div className="flex flex-col items-center gap-2">
										<div className="w-64 overflow-hidden rounded shadow-lg">
											{sceneImage && (
												<img src={sceneImage} alt="Tablet preview scene" className="h-full w-full object-cover" style={{ opacity: photoControls.opacity / 100 }} />
											)}
											<PatternSvg pattern={pattern} palette={palette} controls={controls} transparentBackground={Boolean(sceneImage)} className="aspect-[.75] w-full" />
										</div>
										<span className="font-mono text-[10px] uppercase text-muted">Tablet</span>
									</div>
								</div>
							</div>
						</div>
					)}
					<div
						ref={previewRef}
						onPointerDown={onPreviewPointerDown}
						onPointerMove={onPreviewPointerMove}
						onPointerUp={onPreviewPointerUp}
						onPointerCancel={onPreviewPointerUp}
						className={`relative cursor-grab touch-none overflow-hidden shadow-2xl ${
							previewMode === "phone"
								? "aspect-[.46] w-[min(340px,70vw)]"
								: previewMode === "tablet"
									? "aspect-[.75] w-[min(560px,78vw)]"
									: "aspect-[1.5] w-full max-w-5xl"
						}`}
					>
						{sceneImage && (
							<img
								src={sceneImage}
								alt="Wallpaper scene preview"
								className="absolute inset-0 h-full w-full object-cover"
								style={{
									opacity: photoControls.opacity / 100,
									transform: `scale(${photoControls.scale / 100})`,
									transformOrigin: "center",
								}}
							/>
						)}
						<PatternSvg
							pattern={pattern}
							palette={palette}
							controls={controls}
							transparentBackground={Boolean(sceneImage)}
							className="absolute inset-0 h-full w-full"
						/>
						<PatternSvg
							ref={svgRef}
							pattern={pattern}
							palette={palette}
							controls={controls}
							transparentBackground={Boolean(sceneImage)}
							className="hidden"
						/>
						<span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase">
							{controls.credited ? `by ${pattern[2]}` : "made with Grain"}
						</span>
					</div>
					<p className="mt-5 font-mono text-[10px] uppercase text-muted">
						Drag your eyes around. Every repeat is intentional.
					</p>
				</section>
			</main>
			{toast && (
				<div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 bg-acid px-4 py-3 font-mono text-xs text-ink">
					{toast}
				</div>
			)}
		</div>
	);
}
