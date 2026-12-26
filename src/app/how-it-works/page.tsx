import type { Metadata } from "next";
import Link from "next/link";
import { CHAPTER_GROUPS, CHAPTERS_PLAIN } from "@/data/chapters";

export const metadata: Metadata = {
	title: "How VINDEX3 Works, in Plain Words",
	alternates: { canonical: "/how-it-works" },
	description: "What is in a VINDEX3 model, how it runs, how it gets smaller, and how it is checked. One question at a time.",
};

const LINE = { borderColor: "var(--color-mist)" };

export default function HowItWorksPage() {
	return (
		<main>
			<header className="hause-grid pt-8 pb-16 sm:pt-16 sm:pb-24">
				<div className="col-span-12 lg:col-span-8">
					<h1 className="voice-editorial text-5xl sm:text-7xl leading-[1]">How it works.</h1>
					<p className="voice-system text-lg sm:text-xl leading-relaxed opacity-85 mt-6 max-w-xl">Pick a question. Each page starts in plain words, with the full detail underneath.</p>
				</div>
			</header>
			{CHAPTER_GROUPS.map((group) => (
				<section key={group.title} className="hause-grid py-14 sm:py-20 border-t" style={LINE}>
					<h2 className="col-span-12 lg:col-span-4 voice-editorial text-3xl sm:text-4xl leading-tight mb-8">{group.title}</h2>
					<ul className="col-span-12 lg:col-start-6 lg:col-span-7 list-none p-0 m-0">
						{group.paths.map((path) => (
							<li key={path} className="border-b" style={LINE}>
								<Link href={path} className="group flex justify-between gap-6 py-5 voice-system text-xl sm:text-2xl">
									<span className="group-hover:underline underline-offset-4 decoration-1">{CHAPTERS_PLAIN[path].ask}</span>
									<span aria-hidden="true" style={{ color: "var(--color-accent)" }}>→</span>
								</Link>
							</li>
						))}
					</ul>
				</section>
			))}
			<section className="hause-grid py-14 sm:py-20 border-t" style={LINE}>
				<h2 className="col-span-12 lg:col-span-4 voice-editorial text-3xl sm:text-4xl leading-tight mb-6">Rather just try it?</h2>
				<p className="col-span-12 lg:col-start-6 lg:col-span-7 voice-system text-xl leading-relaxed"><Link href="/get-started" className="underline underline-offset-4">Run a model</Link>, or <Link href="/ask" className="underline underline-offset-4">ask a question</Link>.</p>
			</section>
		</main>
	);
}
