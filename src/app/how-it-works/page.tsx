import type { Metadata } from "next";
import { Doors, WORKS } from "@/components/LookAround";

export const metadata: Metadata = {
	title: "How VINDEX3 Works, in Six Pictures",
	alternates: { canonical: "/how-it-works" },
	description: "What is inside a model, how it runs, how it gets smaller and how it is checked. Six pictures you can press.",
};

export default function HowItWorksPage() {
	return (
		<main>
			<section className="hause-grid pt-8 pb-20 sm:pt-12 sm:pb-28">
				<h1 className="col-span-12 voice-editorial text-5xl sm:text-7xl leading-[1] mb-12 sm:mb-16">How it works.</h1>
				<Doors doors={WORKS} />
			</section>
		</main>
	);
}
