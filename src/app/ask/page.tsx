import type { Metadata } from "next";
import { Hero } from "@chrishayuk/hause/components/forms/Hero";
import { Connection } from "@chrishayuk/hause/components/forms/Connection";
import { QueryVindex } from "@/components/QueryVindex";

export const metadata: Metadata = {
	title: "Ask About LLMs & Quantization: Graph-Grounded Answers",
	alternates: { canonical: "/ask" },
	description:
		"Ask natural-language questions about LLM internals, quantization and the VINDEX3 format — every answer resolved from a knowledge graph, cited or refused, never improvised.",
};

export default function AskPage() {
	return (
		<main>
			<Hero
				kicker="ASK"
				title="Ask about VINDEX3."
				dek="Type a question in your own words. The answer comes from this site’s own records, and tells you where it came from. If we don’t know, it says so."
			/>

			<QueryVindex />

			<Connection
				text="Prefer to look around?"
				links={[
					{ href: "/explorer", label: "LOOK INSIDE A MODEL" },
					{ href: "/ladder", label: "WHAT HAS BEEN TESTED" },
				]}
			/>
		</main>
	);
}
