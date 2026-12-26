"use client";

import { useEffect, useState } from "react";
import { reducedMotion } from "@chrishayuk/hause/figure";
import { refuse, settle, swap, tick } from "@chrishayuk/hause/sound";
import { DAMAGE, DRIFT, PARTS } from "@/data/homeRecord";
import { size } from "@/data/models";

/** The home page's pictures. Each is one drawing, one line of text and one thing to press. */
const ACCENT = "var(--color-accent)", QUIET = "var(--color-mist)", INK = "var(--color-ink)";
const SOFT = "color-mix(in srgb, var(--color-accent) 16%, var(--bg))";
const EASE = "var(--motion-considered) var(--ease-hause)";

export function Press({ children, onClick }: { children: string; onClick: () => void }) {
	return <button type="button" onClick={onClick} className="voice-system text-base font-medium min-h-12 px-6" style={{ background: ACCENT, color: INK }}>{children}</button>;
}
export function Choices({ label, names, at, pick }: { label: string; names: string[]; at: number; pick: (i: number) => void }) {
	return (
		<div role="group" aria-label={label} className="flex flex-wrap gap-3">
			{names.map((name, k) => <button type="button" key={name} aria-pressed={k === at} onClick={() => pick(k)} className="voice-system text-base min-h-11 px-5 border" style={{ borderColor: k === at ? ACCENT : QUIET, background: k === at ? ACCENT : "transparent", color: k === at ? INK : "inherit" }}>{name}</button>)}
		</div>
	);
}

/** A real container, top to bottom. Press a part to read it. */
export function ContainerPicture() {
	const [i, setI] = useState(2);
	const p = PARTS[i];
	return (
		<div>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
				<div role="group" aria-label="The parts of the model" className="border" style={{ borderColor: QUIET }}>
					{PARTS.map((x, k) => (
						<button type="button" key={x.name} aria-pressed={k === i} onClick={() => { setI(k); tick(); }} className={"w-full px-4 flex items-center justify-between gap-4 text-left " + (k ? "border-t" : "")} style={{ borderColor: QUIET, height: Math.max(52, Math.round(x.bytes / 3.4e7)), background: k === i ? ACCENT : "transparent", color: k === i ? INK : "inherit" }}>
							<span className="voice-editorial text-xl">{x.name}</span><span className="voice-evidence text-sm whitespace-nowrap">{size(x.bytes)}</span>
						</button>
					))}
				</div>
				<div aria-live="polite" className="sm:min-h-72">
					<p className="voice-editorial text-3xl sm:text-4xl leading-none">{p.name}</p>
					<p className="voice-system text-lg leading-relaxed opacity-85 mt-4">{p.says}</p>
					<p className="voice-evidence text-sm leading-relaxed mt-5" style={{ color: ACCENT }}>{p.real}</p>
					<p className="voice-evidence text-sm leading-relaxed opacity-70 mt-1 break-words">{p.file}</p>
				</div>
			</div>
			<p className="voice-system text-base opacity-75 mt-6">Google&apos;s Gemma 3 4B as a VINDEX3 folder. Press a part.</p>
		</div>
	);
}

const TENSOR: [question: string, plain: string | null, vindex: string][] = [
	["What is it called?", "layers.0.mlp.down_proj", "layers.0.mlp.down_proj"],
	["How big is it?", "5,120 × 17,408", "5,120 × 17,408"],
	["What does it do?", null, "Layer 0, the feed-forward step's way out"],
	["Is there a smaller copy?", null, "Yes. 16-bit original, 4.5-bit copy"],
	["Is it still intact?", null, "Yes. It matches its fingerprint"],
];
/** The same tensor of Qwen3.8 27B, asked five questions in two formats. */
export function ProblemPicture() {
	const [i, setI] = useState(0);
	return (
		<div>
			<Choices label="Choose a format" names={["Ordinary weights file", "VINDEX3"]} at={i} pick={(k) => { setI(k); swap(); }} />
			<dl aria-live="polite" className="border mt-8" style={{ borderColor: QUIET }}>
				{TENSOR.map(([question, plain, vindex], k) => {
					const answer = i ? vindex : plain, gained = i === 1 && plain === null;
					return (
						<div key={question} className={"grid sm:grid-cols-[13rem_1fr] gap-x-6 gap-y-1 px-5 py-4 sm:min-h-16 sm:items-center " + (k ? "border-t" : "")} style={{ borderColor: QUIET, background: gained ? SOFT : undefined, transition: `background ${EASE}` }}>
							<dt className="voice-system text-base opacity-80">{question}</dt>
							<dd className={"m-0 " + (answer ? "voice-editorial text-xl break-words" : "voice-system text-base opacity-60")}>{answer ?? "The file doesn't say"}</dd>
						</div>
					);
				})}
			</dl>
			<p className="voice-system text-base opacity-85 mt-6">{i ? "Same numbers. Now the file can answer for them." : "One block of numbers from a real model. Two answers out of five."}</p>
		</div>
	);
}

/** One bit flipped in a copy of a real container, and what LARQL said about it. */
export function DamagePicture() {
	const [hurt, setHurt] = useState(false);
	const cells = 96, spot = 14;
	return (
		<div>
			<svg viewBox="0 0 604 304" className="w-full h-auto" role="img" aria-label={hurt ? "The model file with one block damaged" : "The model file, undamaged"}>
				{Array.from({ length: cells }, (_, k) => {
					const on = hurt && k === spot, x = (k % 12) * 50 + 2, y = Math.floor(k / 12) * 38 + 2;
					return <rect key={k} x={x} y={y} width={44} height={32} fill={on ? ACCENT : "var(--bg)"} stroke={on ? ACCENT : QUIET} strokeWidth={on ? 3 : 1.5} style={{ transition: `fill ${EASE}` }} />;
				})}
			</svg>
			<div aria-live="polite" className="border-l-2 pl-5 mt-8" style={{ borderColor: hurt ? "var(--color-status-refuted)" : ACCENT }}>
				<p className="voice-editorial text-3xl leading-tight">{hurt ? "Refused." : "Intact."}</p>
				<p className="voice-evidence text-sm leading-relaxed break-all mt-3"><span className="opacity-70">fingerprint on record</span><br />{DAMAGE.recorded}</p>
				<p className="voice-evidence text-sm leading-relaxed break-all mt-3"><span className="opacity-70">fingerprint now</span><br /><span style={{ color: hurt ? ACCENT : undefined }}>{hurt ? DAMAGE.found : DAMAGE.recorded}</span></p>
			</div>
			<div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
				<Press onClick={() => { setHurt(!hurt); if (hurt) settle(); else refuse(); }}>{hurt ? "Put it back" : "Flip one bit"}</Press>
				<p className="voice-evidence text-sm opacity-85 flex-1 basis-56">{hurt ? DAMAGE.bad : DAMAGE.good}</p>
			</div>
		</div>
	);
}

/** The recorded readout for " Paris" after each layer of Gemma 3 4B. */
export function ParisPicture({ layers }: { layers: { rank: number; p: number }[] }) {
	const last = layers.length - 1;
	const [at, setAt] = useState(24);
	const [playing, setPlaying] = useState(false);
	useEffect(() => {
		if (!playing) return;
		if (at >= last) { setPlaying(false); settle(); return; }
		const id = setTimeout(() => setAt(at + 1), at > 21 ? 260 : 70);
		return () => clearTimeout(id);
	}, [playing, at, last]);
	const { rank, p } = layers[at];
	const says = rank === 1 ? `Paris is its first choice, at ${(p * 100).toFixed(0)}%.` : `Paris is choice number ${rank.toLocaleString("en-GB")}.`;
	return (
		<div>
			<p className="voice-editorial text-2xl sm:text-4xl leading-tight">The capital of France is <span style={{ color: rank === 1 ? ACCENT : QUIET, opacity: rank === 1 ? 1 : 0.6 }}>{rank === 1 ? "Paris" : "…"}</span></p>
			<svg viewBox="0 0 612 220" className="w-full h-auto mt-8" aria-hidden="true">
				{layers.map((l, k) => {
					const h = Math.max(2, l.p * 210);
					return <g key={k} onClick={() => { setPlaying(false); setAt(k); tick(); }} style={{ cursor: "pointer" }}><rect x={k * 18} y={0} width={18} height={220} fill="transparent" /><rect x={k * 18 + 1} y={214 - h} width={14} height={h} fill={k <= at ? ACCENT : QUIET} opacity={k === at ? 1 : k < at ? 0.6 : 0.35} /></g>;
				})}
				<path d="M0 216H612" stroke={QUIET} strokeWidth={1.5} />
			</svg>
			<input type="range" min={0} max={last} value={at} onChange={(e) => { setPlaying(false); setAt(Number(e.target.value)); }} aria-label="Layer" aria-valuetext={`After layer ${at + 1} of ${layers.length}. ${says}`} className="record-scrubber mt-2" />
			<div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-6 sm:min-h-14">
				<Press onClick={() => { if (reducedMotion()) { setAt(last); return; } setAt(0); setPlaying(true); }}>Play it</Press>
				<p className="voice-system text-base opacity-85 flex-1 basis-56">After layer {at + 1} of {layers.length}. {says}</p>
			</div>
		</div>
	);
}

/** Two attempts to shrink a model, against a limit fixed beforehand. To scale. */
export function DriftPicture() {
	const [i, setI] = useState(0);
	const t = DRIFT.tries[i], x = (v: number) => (v / 2.8) * 600, colour = t.passed ? ACCENT : "var(--color-status-refuted)";
	return (
		<div>
			<Choices label="Choose a change" names={DRIFT.tries.map((d) => d.name)} at={i} pick={(k) => { setI(k); if (DRIFT.tries[k].passed) settle(); else refuse(); }} />
			<svg viewBox="0 0 604 190" className="w-full h-auto mt-8" role="img" aria-label={`The answers moved by ${t.value} thousandths. The limit is 1.`}>
				<rect x={0} y={62} width={600} height={64} fill="none" stroke={QUIET} strokeWidth={1.5} />
				<rect x={0} y={62} width={x(t.value)} height={64} fill={colour} style={{ transition: `width ${EASE}, fill ${EASE}` }} />
				<path d={`M${x(DRIFT.limit)} 36V152`} stroke="var(--fg)" strokeWidth={3} strokeDasharray="7 6" />
				<text x={x(DRIFT.limit)} y={24} textAnchor="middle" fill="var(--fg)" fontSize={20} style={{ fontFamily: "var(--font-system)" }}>the limit</text>
				<text x={0} y={178} fill="var(--fg)" opacity={0.8} fontSize={18} style={{ fontFamily: "var(--font-system)" }}>no change</text>
				<text x={600} y={178} textAnchor="end" fill="var(--fg)" opacity={0.8} fontSize={18} style={{ fontFamily: "var(--font-system)" }}>more change</text>
			</svg>
			<div aria-live="polite" className="mt-6">
				<p className="voice-system text-lg leading-relaxed">{t.says}</p>
				<p className="voice-system text-base opacity-75 mt-3">Kimi Linear 48B, {t.scope}, August 2026. Bars drawn to scale.</p>
			</div>
		</div>
	);
}
