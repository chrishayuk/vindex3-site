import { conceptSlug } from "@/data/legibility";
import { HOODS, HOOD_RECORD, linesOf, runOf, type HoodId } from "@/data/underHood";
import { HoodRun } from "./HoodRun";

const LINE = { borderColor: "var(--color-mist)" };

/** One command, its recorded output, and the words for what it shows. */
export function UnderHood({ id, step }: { id: HoodId; step?: number }) {
	const h = HOODS[id];
	const lines = linesOf(id).map(({ text, note }) => ({ text, note: note && { term: note.term, says: note.says, href: note.concept && `/concepts/${conceptSlug(note.concept)}` } }));
	return (
		<section id={`run-${id}`} className="hause-grid py-16 sm:py-20 border-t scroll-mt-8" style={LINE}>
			<h2 className="col-span-12 lg:col-span-5 voice-editorial text-3xl sm:text-5xl leading-[1.05]">{step ? `${step}. ` : ""}{h.title}</h2>
			<p className="col-span-12 lg:col-start-7 lg:col-span-6 voice-system text-lg leading-relaxed opacity-85 mt-5 lg:mt-1">{h.text}</p>
			<div className="col-span-12 min-w-0 mt-8 sm:mt-10"><HoodRun cmd={runOf(h).cmd} lines={lines} /></div>
		</section>
	);
}

export function HoodSource({ walk = true }: { walk?: boolean }) {
	return (
		<p className="hause-grid pb-12"><span className="col-span-12 voice-system text-base opacity-75">
			Real output from {HOOD_RECORD.model}, 26 December 2026, LARQL and vindex {HOOD_RECORD.larql}. “…” marks lines left out.{walk && <> <a href="/under-the-hood" className="underline underline-offset-4">Take the whole model apart</a>.</>}
		</span></p>
	);
}
