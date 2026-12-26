import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { breadcrumbLd, definedTermLd } from "@chrishayuk/hause/seo";
import { ENTITIES } from "@/data/vindexGraph";
import { conceptSlug } from "@/data/legibility";
import { PLAIN_WORDS } from "@/data/plainWords";
import { ChapterPicture } from "@/components/ChapterOpening";
import { AnatomyPicture } from "@/components/ChapterPictures";
import { FullDetail } from "@/components/FullDetail";
import { Idea } from "@/components/Idea";

/** The words for what happens after looking back. */
const WORK = new Set(["feed-forward", "gate", "up", "down", "gate-up", "router", "expert", "moe"]);

export function generateStaticParams() {
	return ENTITIES.map((e) => ({ slug: conceptSlug(e.id) }));
}

function entity(slug: string) {
	return ENTITIES.find((e) => conceptSlug(e.id) === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const e = entity(slug);
	if (!e) return {};
	return {
		title: `${PLAIN_WORDS[e.id].name}, Explained`,
		description: PLAIN_WORDS[e.id].says,
		alternates: { canonical: `/concepts/${slug}` },
	};
}

export default async function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const e = entity(slug);
	if (!e) notFound();
	const url = `https://vindex3.org/concepts/${slug}`;
	const related = e.relations
		.map((r) => ({ rel: r.rel, target: ENTITIES.find((x) => x.id === r.to) }))
		.filter((r): r is { rel: string; target: NonNullable<(typeof ENTITIES)[number]> } => Boolean(r.target));
	const plain = PLAIN_WORDS[e.id];
	const next = [...new Set(related.map((r) => r.target))].slice(0, 3);
	const inLayer = e.group.startsWith("attention") || e.href === "/anatomy";
	const picture = inLayer ? <AnatomyPicture start={WORK.has(e.id) ? 2 : e.id === "embedding" ? 0 : 1} /> : <ChapterPicture path={e.href ?? "/container"} />;
	return (
		<main>
			<JsonLd
				data={definedTermLd({
					term: e.display,
					definition: e.role,
					url,
					setName: "The VINDEX knowledge graph",
					setUrl: "https://vindex3.org/concepts",
				})}
			/>
			<JsonLd
				data={breadcrumbLd([
					{ name: "VINDEX3", url: "https://vindex3.org" },
					{ name: "Concepts", url: "https://vindex3.org/concepts" },
					{ name: e.display, url },
				])}
			/>
			<Idea first title={plain.name} text={plain.says} more={["/concepts", "All the words"]}>{picture}</Idea>
			{next.length > 0 && (
				<nav aria-label="Read next" className="hause-grid border-t py-10" style={{ borderColor: "var(--color-mist)" }}>
					<p className="col-span-12 lg:col-span-3 voice-system text-lg opacity-75">Next</p>
					<ul className="col-span-12 lg:col-span-9 list-none p-0 m-0 flex flex-wrap gap-x-10 gap-y-4">
						{next.map((t) => <li key={t.id}><Link href={`/concepts/${conceptSlug(t.id)}`} className="voice-editorial text-xl sm:text-2xl underline decoration-1 underline-offset-4">{PLAIN_WORDS[t.id].name}</Link></li>)}
					</ul>
				</nav>
			)}
			<FullDetail label="The exact definition">
				<section className="hause-grid pt-2 pb-16">
					<div className="col-span-12 lg:col-span-8 voice-system text-lg leading-relaxed">
						<h2 className="voice-editorial text-2xl">{e.display}</h2>
						<p className="mt-4">{e.role}</p>
						<p className="mt-5 opacity-80">{e.detail}</p>
						{related.length > 0 && <ul className="list-none p-0 mt-8 text-base">{related.map((r, i) => <li key={i} className="mt-1"><span className="opacity-75">{r.rel.replace(/_/g, " ")}</span> <Link href={`/concepts/${conceptSlug(r.target.id)}`} className="underline underline-offset-4">{PLAIN_WORDS[r.target.id].name}</Link></li>)}</ul>}
						<p className="flex flex-wrap gap-x-8 gap-y-2 mt-8 text-base">
							{e.href && <Link href={e.href} className="underline underline-offset-4">Read the chapter</Link>}
							{e.explorer && <Link href={`/explorer?run=${encodeURIComponent(e.explorer)}`} className="underline underline-offset-4">See it in a real model</Link>}
						</p>
					</div>
				</section>
			</FullDetail>
		</main>
	);
}
