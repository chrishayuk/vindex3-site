import type { Metadata } from "next";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { breadcrumbLd, techArticleLd } from "@chrishayuk/hause/seo";
import Link from "next/link";
import { ENTITIES } from "@/data/vindexGraph";
import { conceptSlug } from "@/data/legibility";
import { PLAIN_WORDS } from "@/data/plainWords";

const START = ["layer", "attention", "expert", "container-dir", "system-graph-e", "quantisation-e"];

export const metadata: Metadata = {
	title: "LLM Concepts, Defined: The VINDEX Knowledge Graph",
	alternates: { canonical: "/concepts" },
	description:
		"Every concept the VINDEX3 exhibition uses — attention, gate/up/down projections, experts, routers, representations, precision — defined once in a knowledge graph and projected here.",
};

export default function ConceptsIndexPage() {
	const rest = ENTITIES.filter((e) => !START.includes(e.id)).sort((a, b) => PLAIN_WORDS[a.id].name.localeCompare(PLAIN_WORDS[b.id].name));
	return (
		<main>
			<JsonLd
				data={techArticleLd({
					headline: "The Concepts",
					description:
						"Every concept the VINDEX3 exhibition uses, defined once in a knowledge graph.",
					url: "https://vindex3.org/concepts",
					siteUrl: "https://vindex3.org",
					siteName: "VINDEX3",
					dateModified: "2026-08-30",
					about: ["LLM concepts"],
				})}
			/>
			<JsonLd
				data={breadcrumbLd([
					{ name: "VINDEX3", url: "https://vindex3.org" },
					{ name: "The Concepts", url: "https://vindex3.org/concepts" },
				])}
			/>
			<section className="hause-grid pt-8 pb-20 sm:pt-12 sm:pb-28">
				<h1 className="col-span-12 voice-editorial text-5xl sm:text-7xl leading-[1]">Words, explained.</h1>
				<ul className="col-span-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 list-none p-0 mt-12 sm:mt-16">
					{START.map((id) => <li key={id}><Link href={`/concepts/${conceptSlug(id)}`} className="group block"><span className="voice-editorial block text-3xl group-hover:underline underline-offset-4 decoration-1">{PLAIN_WORDS[id].name}</span><span className="voice-system block text-lg leading-relaxed opacity-80 mt-3">{PLAIN_WORDS[id].says}</span></Link></li>)}
				</ul>
			</section>
			<section className="hause-grid border-t py-16 sm:py-20" style={{ borderColor: "var(--color-mist)" }}>
				<h2 className="col-span-12 lg:col-span-3 voice-editorial text-3xl">More words</h2>
				<ul className="col-span-12 lg:col-span-9 flex flex-wrap gap-x-7 gap-y-3 list-none p-0 mt-8 lg:mt-0">
					{rest.map((e) => <li key={e.id}><Link href={`/concepts/${conceptSlug(e.id)}`} className="voice-system text-lg hover:underline underline-offset-4">{PLAIN_WORDS[e.id].name}</Link></li>)}
				</ul>
			</section>
		</main>
	);
}
