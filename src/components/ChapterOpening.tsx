import Link from "next/link";
import { CHAPTERS_PLAIN, type ChapterPath } from "@/data/chapters";

/** A deep page starts in plain words: what it is about, and the three things to take away. */
export function ChapterOpening({ path }: { path: ChapterPath }) {
	const c = CHAPTERS_PLAIN[path];
	return (
		<section className="hause-grid gap-y-10 pt-8 pb-16 sm:pt-16 sm:pb-24 border-b" style={{ borderColor: "var(--color-mist)" }}>
			<div className="col-span-12 lg:col-span-7">
				<p className="voice-system text-base opacity-75 mb-5"><Link href="/how-it-works" className="underline underline-offset-4">How it works</Link> / {c.name}</p>
				<h1 className="voice-editorial text-5xl sm:text-7xl leading-[1]">{c.title}</h1>
				<p className="voice-system text-lg sm:text-xl leading-relaxed opacity-85 mt-6 max-w-xl">{c.text}</p>
			</div>
			<div className="col-span-12 lg:col-start-9 lg:col-span-4 mt-10 lg:mt-0">
				<h2 className="voice-editorial text-2xl mb-4">In short</h2>
				<ul className="list-none p-0 m-0">
					{c.points.map((p) => <li key={p} className="voice-system text-lg leading-relaxed py-4 border-t" style={{ borderColor: "var(--color-mist)" }}>{p}</li>)}
				</ul>
				<p className="voice-system text-base opacity-75 mt-4">The rest of this page is the full detail, for programmers and researchers.</p>
			</div>
		</section>
	);
}
