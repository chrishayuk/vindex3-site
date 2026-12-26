"use client";

import { useState } from "react";
import { refuse, settle, swap, tick } from "@chrishayuk/hause/sound";
import { Choices, Press } from "./HomePictures";

/** One picture per chapter. Numbers are recorded unless the caption says it is a drawing. */
const ACCENT = "var(--color-accent)", QUIET = "var(--color-mist)", INK = "var(--on-accent)", BAD = "var(--color-status-refuted)";
const EASE = "var(--motion-considered) var(--ease-hause)";
const Caption = ({ children }: { children: React.ReactNode }) => <p className="voice-system text-base opacity-75 mt-6">{children}</p>;

type Part = { name: string; says: string; code?: string; size?: number };
/** A stack of parts. Press one to read a single line about it. */
export function PartsPicture({ parts, label, note, start = 0 }: { parts: Part[]; label: string; note?: string; start?: number }) {
	const [i, setI] = useState(start);
	const p = parts[i];
	return (
		<div>
			<div role="group" aria-label={label} className="border" style={{ borderColor: QUIET }}>
				{parts.map((x, k) => <button type="button" key={x.name} aria-pressed={k === i} onClick={() => { setI(k); tick(); }} className={"voice-editorial text-xl sm:text-2xl w-full px-5 text-left block " + (k ? "border-t" : "")} style={{ borderColor: QUIET, minHeight: x.size ?? 56, background: k === i ? ACCENT : "transparent", color: k === i ? INK : "inherit" }}>{x.name}</button>)}
			</div>
			<div aria-live="polite" className="min-h-24 mt-6">
				<p className="voice-system text-lg leading-relaxed">{p.says}</p>
				{p.code && <p className="voice-evidence text-sm mt-2 break-words" style={{ color: ACCENT }}>{p.code}</p>}
			</div>
			{note && <Caption>{note}</Caption>}
		</div>
	);
}

export const AnatomyPicture = ({ start = 1 }: { start?: number }) => <PartsPicture label="The parts of a model" start={start} note="A drawing. Real models repeat the middle two many times. Gemma 3 4B does it 34 times." parts={[
	{ name: "Embedding", says: "Words in. Each word becomes a row of numbers." },
	{ name: "Attention", says: "Look back. Which earlier words matter here?", size: 96 },
	{ name: "Feed-forward", says: "Work on what attention found. Most of a model’s numbers are here.", size: 150 },
	{ name: "Output head", says: "Next word out. The model picks one, then starts again for the one after." },
]} />;

export const LifecyclePicture = () => <PartsPicture label="Things you can do" parts={[
	{ name: "Ask it", says: "What layers do you have? How big are you? You don’t need to run the model to find out." },
	{ name: "Run it", says: "Give it some words and it writes more." },
	{ name: "Watch it", says: "Record what happens at each layer. Watching doesn’t change the answer." },
	{ name: "Change it", says: "Your change sits on top. The original numbers stay as they were." },
	{ name: "Compare it", says: "Put two models side by side and see what is different." },
	{ name: "Save it", says: "Turn your changes into a new model that works on its own." },
]} />;

export const BytesPicture = () => <PartsPicture label="The file, from start to end" note="The file, from first byte to last. Not to scale." parts={[
	{ name: "Header", says: "Says what kind of file this is." },
	{ name: "Banks", says: "Lists the groups of experts inside." },
	{ name: "Segments", says: "Says which pieces of the layer are in this file." },
	{ name: "Regions", says: "Says how each block of numbers is stored." },
	{ name: "Table", says: "Says where to find each expert." },
]} />;

export const DiscoveryPicture = () => <PartsPicture label="The four attempts" start={2} note="Tested on Granite 4.1 3B, against the slow method." parts={[
	{ name: "1. Look at the numbers", says: "Failed. The rounding error is almost the same everywhere, so it tells you nothing." },
	{ name: "2. Look at what flows through", says: "Failed. It did even worse than the first." },
	{ name: "3. Measure the damage nearby", says: "Almost. It got most parts right, then picked one that made the model worse." },
	{ name: "4. Follow the damage to the end", says: "Too slow. It cost more than doing the real test." },
]} />;

export const StatusPicture = () => <PartsPicture label="What the tools can do" start={1} parts={[
	{ name: "Convert a model", says: "Bring one in from Hugging Face.", code: "vindex encode" },
	{ name: "Run it", says: "Ask it something.", code: "larql run" },
	{ name: "Check it", says: "Make sure nothing has changed.", code: "larql vindex3 inspect --verify" },
	{ name: "Shrink it", says: "Add a smaller copy beside the original.", code: "larql vindex3 represent" },
	{ name: "Share it", says: "Let other programs use it.", code: "larql serve" },
]} />;

/** Expert bytes read per token: gpt-oss-20b, M3 Max, 2026-08-14. The record is on /ladder. */
export function SpeedPicture() {
	const [i, setI] = useState(0);
	const mb = [1959, 1269][i], bits = ["6.56", "4.25"][i];
	return (
		<div>
			<Choices label="Choose a size" names={["Before", "Smaller"]} at={i} pick={(k) => { setI(k); swap(); }} />
			<svg viewBox="0 0 604 180" className="w-full h-auto mt-10" role="img" aria-label={`${mb} megabytes read for each word`}>
				<rect x={2} y={40} width={600} height={100} fill="none" stroke={QUIET} strokeWidth={2} />
				<rect x={2} y={40} width={(600 * mb) / 1959} height={100} fill={ACCENT} style={{ transition: `width ${EASE}` }} />
			</svg>
			<p aria-live="polite" className="voice-editorial text-3xl sm:text-4xl">{mb.toLocaleString("en-GB")} MB <span className="voice-system text-lg opacity-80">to read for each word</span></p>
			<Caption>The experts in gpt-oss 20B, at {bits} bits a number. Measured on an M3 Max.</Caption>
		</div>
	);
}

const REAL = [-0.01239, -0.00296, -0.016479, -0.010132, 0.022461, -0.001228, -0.002914, -0.00589];
const ROUNDED = [-0.012634, -0.002106, -0.016846, -0.008423, 0.025269, -0.002106, -0.002106, -0.006317];
const UNIT = 0.0042115, SLOTS = [-6, -4, -3, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 3, 4, 6].map((n) => n * UNIT);
/** The first eight weights of layer.0.mlp.down_proj in granite-4.1-3b, before and after NVFP4. */
export function RoundPicture() {
	const [i, setI] = useState(0);
	const x = (v: number) => 302 + v * 11200;
	return (
		<div>
			<Choices label="Choose a copy" names={["Original", "4-bit copy"]} at={i} pick={(k) => { setI(k); swap(); }} />
			<svg viewBox="0 0 604 330" className="w-full h-auto mt-8" role="img" aria-label={i ? "Eight numbers, each moved to the nearest allowed value. Three of them are now the same." : "Eight numbers, each in its own place."}>
				{SLOTS.map((s) => <path key={s} d={`M${x(s)} 8V322`} stroke={QUIET} strokeWidth={1.5} opacity={i ? 1 : 0.3} style={{ transition: `opacity ${EASE}` }} />)}
				{REAL.map((v, k) => {
					const same = i === 1 && ROUNDED[k] === -0.002106;
					return <circle key={v} cx={0} cy={28 + k * 39} r={13} fill={same || !i ? ACCENT : "var(--fg)"} style={{ transform: `translateX(${x(i ? ROUNDED[k] : v)}px)`, transition: `transform ${EASE}, fill ${EASE}` }} />;
				})}
			</svg>
			<p aria-live="polite" className="voice-system text-lg leading-relaxed mt-4 min-h-14">{i ? "The orange three were different. Now they are the same number, and you can’t get them back." : "Eight real numbers from a real model. Each has its own place."}</p>
			<Caption>From Granite 4.1 3B.</Caption>
		</div>
	);
}

/** Two copies that exist, and one that does not. The layers of granite-4.1-3b as `vindex represent` recorded them: 6,291,456,000 and 1,769,882,720 bytes. Areas to scale. */
export function CopiesPicture() {
	const [i, setI] = useState(0);
	const says = ["The original. 6.3 GB.", "A smaller copy. 1.8 GB.", "There isn’t one, so it says no. It won’t make one up."][i];
	const box = (k: number) => ({ fill: i === k && k < 2 ? ACCENT : "transparent", stroke: i === k ? (k === 2 ? BAD : ACCENT) : "var(--fg)", strokeWidth: 3 });
	return (
		<div>
			<Choices label="Choose a copy" names={["16-bit", "4-bit", "8-bit"]} at={i} pick={(k) => { setI(k); if (k === 2) refuse(); else swap(); }} />
			<svg viewBox="0 0 604 270" className="w-full h-auto mt-8" aria-hidden="true">
				<rect x={4} y={10} width={250} height={250} {...box(0)} />
				<rect x={290} y={127} width={133} height={133} {...box(1)} />
				<rect x={456} y={116} width={144} height={144} {...box(2)} strokeDasharray="8 8" opacity={i === 2 ? 1 : 0.45} />
			</svg>
			<p aria-live="polite" className="voice-system text-lg mt-6 min-h-8">{says}</p>
			<Caption>The layers of Granite 4.1 3B. Squares drawn to scale.</Caption>
		</div>
	);
}

/** A drawing of the rule: a missing part stops the run by name. */
export function StepsPicture() {
	const [gone, setGone] = useState(false);
	const steps = ["Words in", "Look back", "Work it out", "Next word"];
	return (
		<div>
			<ol className="list-none p-0 m-0">
				{steps.map((s, k) => {
					const missing = gone && k === 2, after = gone && k > 2;
					return <li key={s} className="voice-editorial text-xl sm:text-2xl border flex items-center justify-between px-5 min-h-16 mb-3" style={{ borderColor: missing ? BAD : after ? QUIET : ACCENT, borderStyle: missing ? "dashed" : "solid", borderWidth: 2, opacity: after ? 0.45 : 1 }}><span>{s}</span><span className="voice-system text-base">{missing ? "Missing" : after ? "Not run" : "✓"}</span></li>;
				})}
			</ol>
			<div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-6">
				<Press onClick={() => { setGone(!gone); if (gone) settle(); else refuse(); }}>{gone ? "Put it back" : "Take a part out"}</Press>
				<p aria-live="polite" className="voice-system text-lg flex-1 basis-56">{gone ? "Stopped. It names the missing part." : "Every part is here, so it runs."}</p>
			</div>
			<Caption>A drawing of the rule.</Caption>
		</div>
	);
}

export function Checklist({ done, open = [] }: { done: string[]; open?: string[] }) {
	const row = (name: string, ok: boolean) => <li key={name} className="flex items-center gap-4 border-b py-3 voice-editorial text-xl" style={{ borderColor: QUIET }}><span aria-hidden="true" className="w-6 text-center" style={{ color: ok ? ACCENT : "inherit" }}>{ok ? "✓" : "○"}</span><span>{name}<span className="sr-only">{ok ? ", done" : ", not done yet"}</span></span></li>;
	return (
		<div>
			<ul className={"list-none p-0 m-0 " + (open.length ? "" : "sm:grid sm:grid-cols-2 gap-x-8")}>{done.map((n) => row(n, true))}</ul>
			{open.length > 0 && <><h2 className="voice-system text-lg mt-10 mb-2">Still to do</h2><ul className="list-none p-0 m-0">{open.map((n) => row(n, false))}</ul></>}
		</div>
	);
}
