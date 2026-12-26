import Link from "next/link";
import type { ReactNode } from "react";

/** The way into the rest of the site: a small drawing and a few words for each place. The accent marks the point of each one. */
const HOT = { stroke: "var(--color-accent)", strokeWidth: 3 };
const PLACES: { href: string; title: string; text: string; art: ReactNode }[] = [
	{ href: "/models", title: "Models", text: "Every one you can run today.", art: <><rect x={6} y={14} width={56} height={56} /><rect x={70} y={14} width={32} height={32} /><rect x={110} y={14} width={20} height={20} {...HOT} /><rect x={70} y={54} width={16} height={16} /></> },
	{ href: "/how-it-works", title: "How it works", text: "One question at a time.", art: <><rect x={20} y={6} width={100} height={12} /><rect x={20} y={24} width={100} height={36} {...HOT} /><path d="M20 36H120M20 48H120" /><rect x={20} y={66} width={100} height={12} /></> },
	{ href: "/quantization", title: "Smaller copies", text: "What 4-bit really costs.", art: <><rect x={8} y={12} width={60} height={60} /><path d="M78 42H94M88 36L94 42L88 48" /><rect x={104} y={30} width={24} height={24} {...HOT} /></> },
	{ href: "/record", title: "Watch it think", text: "One answer, layer by layer.", art: <><path d="M6 76H134" /><path d="M14 76V70M30 76V68M46 76V71M62 76V64M78 76V52" /><path d="M94 76V26M110 76V10M126 76V12" {...HOT} /></> },
	{ href: "/explorer", title: "Explorer", text: "Question a real model here.", art: <><rect x={10} y={8} width={120} height={68} /><path d="M10 24H130M24 40H70M24 52H56" /><circle cx={98} cy={50} r={12} {...HOT} /><path d="M107 59L118 70" {...HOT} /></> },
	{ href: "/ask", title: "Ask", text: "Plain questions, sourced answers.", art: <><path d="M10 10H92V46H40L26 60V46H10Z" /><path d="M64 56H130V76H64Z" {...HOT} /></> },
	{ href: "/ladder", title: "The evidence", text: "What passed, and what is still open.", art: <><path d="M16 22L24 30L38 12M16 52L24 60L38 42" {...HOT} /><path d="M54 22H128M54 52H128" /></> },
	{ href: "/3.0", title: "The format", text: "The specification, and its status.", art: <><path d="M36 6H84L104 26V78H36Z" /><path d="M84 6V26H104" /><path d="M50 42H90M50 54H90M50 66H74" {...HOT} /></> },
	{ href: "/get-started", title: "Get started", text: "Install it and run a model.", art: <><rect x={10} y={10} width={120} height={64} /><path d="M26 32L38 42L26 52" {...HOT} /><path d="M48 54H76" /></> },
];

export function LookAround() {
	return (
		<section className="hause-grid py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-mist)" }}>
			<h2 className="col-span-12 voice-editorial text-4xl sm:text-6xl leading-none mb-10 sm:mb-16">Look around.</h2>
			<ul className="col-span-12 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 sm:gap-y-16 list-none p-0 m-0">
				{PLACES.map((p) => (
					<li key={p.href}>
						<Link href={p.href} className="group block">
							<svg viewBox="0 0 140 84" className="w-28 sm:w-40 h-auto" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" aria-hidden="true">{p.art}</svg>
							<span className="voice-editorial block text-2xl sm:text-3xl mt-5 group-hover:underline underline-offset-4 decoration-1">{p.title}</span>
							<span className="voice-system block text-base opacity-75 mt-2">{p.text}</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
