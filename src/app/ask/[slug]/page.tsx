import { PLAIN_WORDS } from "@/data/plainWords";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { breadcrumbLd, qaLd } from "@chrishayuk/hause/seo";
import { CANON, ENTITIES } from "@/data/vindexGraph";
import { askSlug, conceptSlug } from "@/data/legibility";

/**
 * One canonical answer, one permanent URL — the same structured
 * response Ask renders interactively, projected as a clean page a
 * search engine or answer engine can discover and cite. Graph-derived,
 * so it cannot drift from what Ask says.
 */

export function generateStaticParams() {
	return CANON.map((c) => ({ slug: askSlug(c.id) }));
}

function entry(slug: string) {
	return CANON.find((c) => askSlug(c.id) === slug);
}

function titleCase(s: string) {
	return s.charAt(0).toUpperCase() + s.slice(1);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const c = entry(slug);
	if (!c) return {};
	return {
		title: titleCase(c.summary),
		description: c.answer.length > 155 ? `${c.answer.slice(0, 152)}…` : c.answer,
		alternates: { canonical: `/ask/${slug}` },
	};
}

export default async function AskAnswerPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const c = entry(slug);
	if (!c) notFound();
	const related = c.explore
		.map((id) => ENTITIES.find((e) => e.id === id))
		.filter((e): e is NonNullable<typeof e> => Boolean(e));
	const url = `https://vindex3.org/ask/${slug}`;
	return (
		<main>
			<JsonLd data={qaLd({ question: titleCase(c.summary), answer: c.answer, url })} />
			<JsonLd
				data={breadcrumbLd([
					{ name: "VINDEX3", url: "https://vindex3.org" },
					{ name: "Ask", url: "https://vindex3.org/ask" },
					{ name: titleCase(c.summary), url },
				])}
			/>
			<section className="hause-grid pt-8 pb-16 sm:pt-16 sm:pb-24">
				<div className="col-span-12 lg:col-span-8">
					<h1 className="voice-editorial text-4xl sm:text-6xl leading-[1.05]">{titleCase(c.summary)}</h1>
					<p className="voice-system text-lg sm:text-xl leading-relaxed mt-8 opacity-90">{c.answer}</p>
					{c.record && <p className="voice-system text-base mt-5" style={{ color: "var(--color-accent)" }}>{c.record.note}</p>}
					<p className="flex flex-wrap gap-x-8 gap-y-2 mt-10 voice-system text-lg">
						<Link href="/ask" className="underline underline-offset-4">Ask something else</Link>
						<Link href="/explorer" className="underline underline-offset-4">Look inside a model</Link>
					</p>
				</div>
				{related.length > 0 && (
					<nav aria-label="Words used here" className="col-span-12 lg:col-start-10 lg:col-span-3 mt-12 lg:mt-3">
						<h2 className="voice-system text-lg opacity-75">Words used here</h2>
						<ul className="list-none p-0 mt-4">{related.map((e) => <li key={e.id} className="mt-2"><Link href={`/concepts/${conceptSlug(e.id)}`} className="voice-editorial text-xl underline decoration-1 underline-offset-4">{PLAIN_WORDS[e.id].name}</Link></li>)}</ul>
					</nav>
				)}
			</section>
		</main>
	);
}
