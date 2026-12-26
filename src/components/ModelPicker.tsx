"use client";

import { useState } from "react";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { tick } from "@chrishayuk/hause/sound";
import { command, FAMILIES, HUB, MODELS, onMac, size } from "@/data/models";
import { Choices } from "./HomePictures";

const ACCENT = "var(--color-accent)", QUIET = "var(--color-mist)";

/** Every hosted model as a square, its area set by its download. Packed once, largest first. */
const SQUARES = (() => {
	const W = 600, GAP = 5, k = 158 / Math.sqrt(Math.max(...MODELS.map((m) => m.bytes)));
	const todo = [...MODELS].sort((a, b) => b.bytes - a.bytes).map((m) => ({ m, s: Math.max(11, Math.round(Math.sqrt(m.bytes) * k)) }));
	const out: { slug: string; family: string; x: number; y: number; s: number }[] = [];
	let y = 0;
	while (todo.length) {
		const row = todo[0].s;
		let x = 0;
		// Fill a shelf with columns, each stacked until the shelf is full.
		while (todo.length) {
			const next = todo.findIndex((t) => x + t.s <= W && t.s <= row);
			if (next < 0) break;
			const width = todo[next].s;
			let top = 0, i = next;
			while (i >= 0) {
				const [t] = todo.splice(i, 1);
				out.push({ slug: t.m.slug, family: t.m.family, x, y: y + top, s: t.s });
				top += t.s + GAP;
				i = todo.findIndex((u) => u.s <= width && top + u.s <= row);
			}
			x += width + GAP;
		}
		y += row + GAP;
	}
	return { at: out, height: y - GAP };
})();

export function ModelPicker() {
	const [slug, setSlug] = useState("gemma-3-4b-it");
	const m = MODELS.find((x) => x.slug === slug)!;
	const family = MODELS.filter((x) => x.family === m.family);
	const pick = (s: string) => { setSlug(s); tick(); };
	return (
		<div>
			<Choices label="Choose a family" names={FAMILIES} at={FAMILIES.indexOf(m.family)} pick={(k) => pick(MODELS.find((x) => x.family === FAMILIES[k])!.slug)} />
			<svg viewBox={`-2 -2 604 ${SQUARES.height + 4}`} className="w-full h-auto mt-8" aria-hidden="true">
				{SQUARES.at.map((q) => {
					const on = q.slug === slug, kin = q.family === m.family;
					return <rect key={q.slug} x={q.x} y={q.y} width={q.s} height={q.s} onClick={() => pick(q.slug)} fill={on ? ACCENT : kin ? "color-mix(in srgb, var(--color-accent) 24%, var(--bg))" : "var(--bg)"} stroke={kin ? ACCENT : QUIET} strokeWidth={kin ? 2.5 : 1.5} style={{ cursor: "pointer", transition: "fill var(--motion-considered) var(--ease-hause)" }}><title>{q.slug}</title></rect>;
				})}
			</svg>
			<p className="voice-system text-base opacity-75 mt-4">Each square is a model. A bigger square is a bigger download.</p>
			<div role="group" aria-label={`${m.family} models`} className="flex flex-wrap gap-x-5 gap-y-1 mt-6">
				{family.map((x) => <button type="button" key={x.slug} aria-pressed={x.slug === slug} onClick={() => pick(x.slug)} className="voice-evidence text-sm min-h-11 border-b-2" style={{ borderColor: x.slug === slug ? ACCENT : "transparent", color: x.slug === slug ? ACCENT : "inherit" }}>{x.slug}</button>)}
			</div>
			<p aria-live="polite" className="voice-system text-base opacity-85 mt-5 mb-4">
				{m.maker}, {size(m.bytes)}. {m.kind === "chat" ? "Answers questions. " : m.kind === "base" ? "Carries on your text. " : ""}{onMac(m) ? "Runs on a CPU or a Mac GPU." : m.metal ? "Runs on a CPU." : "Runs on a CPU. Not yet measured on a Mac GPU."}{" "}
				<a href={`${HUB}/${m.slug}`} className="border-b" style={{ borderColor: ACCENT }}>Hugging Face</a>
			</p>
			<CodeBlock kind="shell" code={command(m)} name="the run command" />
		</div>
	);
}
