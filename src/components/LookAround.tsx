import Link from "next/link";
import type { ReactNode } from "react";

/** A small drawing and a few words for each place. The accent marks the point of each one. */
const HOT = { stroke: "var(--color-accent)", strokeWidth: 3 };
export type Door = { href: string; title: string; text: string; art: ReactNode };
const ART = {
	models: <><rect x={6} y={14} width={56} height={56} /><rect x={70} y={14} width={32} height={32} /><rect x={110} y={14} width={20} height={20} {...HOT} /><rect x={70} y={54} width={16} height={16} /></>,
	layers: <><rect x={20} y={6} width={100} height={12} /><rect x={20} y={24} width={100} height={36} {...HOT} /><path d="M20 36H120M20 48H120" /><rect x={20} y={66} width={100} height={12} /></>,
	smaller: <><rect x={8} y={12} width={60} height={60} /><path d="M78 42H94M88 36L94 42L88 48" /><rect x={104} y={30} width={24} height={24} {...HOT} /></>,
	watch: <><path d="M6 76H134" /><path d="M14 76V70M30 76V68M46 76V71M62 76V64M78 76V52" /><path d="M94 76V26M110 76V10M126 76V12" {...HOT} /></>,
	look: <><rect x={10} y={8} width={120} height={68} /><path d="M10 24H130M24 40H70M24 52H56" /><circle cx={98} cy={50} r={12} {...HOT} /><path d="M107 59L118 70" {...HOT} /></>,
	ask: <><path d="M10 10H92V46H40L26 60V46H10Z" /><path d="M64 56H130V76H64Z" {...HOT} /></>,
	start: <><rect x={10} y={10} width={120} height={64} /><path d="M26 32L38 42L26 52" {...HOT} /><path d="M48 54H76" /></>,
	folder: <><path d="M10 18H52L62 28H130V76H10Z" /><path d="M28 44H112M28 58H88" {...HOT} /></>,
	runs: <><rect x={6} y={30} width={30} height={24} /><rect x={55} y={30} width={30} height={24} {...HOT} /><rect x={104} y={30} width={30} height={24} /><path d="M36 42H55M85 42H104" /></>,
	check: <><path d="M36 6H84L104 26V78H36Z" /><path d="M84 6V26H104" /><path d="M52 50L64 62L88 38" {...HOT} /></>,
	works: <><circle cx={34} cy={42} r={20} /><rect x={86} y={22} width={40} height={40} {...HOT} /><path d="M54 42H86" /></>,
};
const PLACES: Door[] = [
	{ href: "/models", title: "Models", text: "Pick one to run.", art: ART.models },
	{ href: "/how-it-works", title: "How it works", text: "Six pictures.", art: ART.works },
	{ href: "/under-the-hood", title: "Under the hood", text: "Ten commands, one real model.", art: ART.layers },
	{ href: "/explorer", title: "Look inside", text: "Question a model here.", art: ART.look },
	{ href: "/ask", title: "Ask", text: "Type a question.", art: ART.ask },
	{ href: "/get-started", title: "Get started", text: "Two steps.", art: ART.start },
];
export const WORKS: Door[] = [
	{ href: "/anatomy", title: "What’s inside", text: "A stack of layers.", art: ART.layers },
	{ href: "/container", title: "The folder", text: "Every part has a file.", art: ART.folder },
	{ href: "/execution", title: "How it runs", text: "One step at a time.", art: ART.runs },
	{ href: "/quantization", title: "Smaller copies", text: "What rounding does.", art: ART.smaller },
	{ href: "/record", title: "Watch it think", text: "One answer, layer by layer.", art: ART.watch },
	{ href: "/authority", title: "How it’s checked", text: "Change one bit. It knows.", art: ART.check },
];

export function Doors({ doors }: { doors: Door[] }) {
	return (
		<ul className="col-span-12 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 sm:gap-y-14 list-none p-0 m-0">
			{doors.map((p) => (
				<li key={p.href}>
					<Link href={p.href} className="group block">
						<svg viewBox="0 0 140 84" className="w-28 sm:w-40 h-auto" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" aria-hidden="true">{p.art}</svg>
						<span className="voice-editorial block text-2xl sm:text-3xl mt-5 group-hover:underline underline-offset-4 decoration-1">{p.title}</span>
						<span className="voice-system block text-base opacity-75 mt-2">{p.text}</span>
					</Link>
				</li>
			))}
		</ul>
	);
}
export function LookAround() {
	return (
		<section className="hause-grid py-20 sm:py-28 border-t" style={{ borderColor: "var(--color-mist)" }}>
			<h2 className="col-span-12 voice-editorial text-4xl sm:text-6xl leading-none mb-10 sm:mb-16">Look around.</h2>
			<Doors doors={PLACES} />
		</section>
	);
}
