import Link from "next/link";
import { CHAPTER_HOODS } from "@/data/underHood";
import { HoodSource, UnderHood } from "./UnderHood";
import type { ReactNode } from "react";
import { CHAPTERS_PLAIN, chapterTitle, type ChapterPath } from "@/data/chapters";
import paris from "@/data/parisRecording.json";
import { Idea } from "./Idea";
import { AnatomyPicture, BytesPicture, Checklist, CopiesPicture, DiscoveryPicture, LifecyclePicture, RoundPicture, SpeedPicture, StatusPicture, StepsPicture } from "./ChapterPictures";
import { ContainerPicture, DamagePicture, DriftPicture, ParisPicture, ProblemPicture } from "./HomePictures";

const PICTURES: Record<ChapterPath, () => ReactNode> = {
	"/why": () => <SpeedPicture />,
	"/anatomy": () => <AnatomyPicture />,
	"/container": () => <ContainerPicture />,
	"/graph": () => <ProblemPicture />,
	"/bytes": () => <BytesPicture />,
	"/execution": () => <StepsPicture />,
	"/quantization": () => <RoundPicture />,
	"/discovery": () => <DiscoveryPicture />,
	"/representation": () => <CopiesPicture />,
	"/represent": () => <DriftPicture />,
	"/record": () => <ParisPicture layers={paris.layers.map(({ rank, logprob }) => ({ rank, p: Math.exp(logprob) }))} />,
	"/authority": () => <DamagePicture />,
	"/lifecycle": () => <LifecyclePicture />,
	"/ladder": () => <Checklist done={["Describe a model", "Rebuild it", "Run it", "Write text", "Answer questions about it", "Watch it run", "Change it", "Save the change", "Prove what changed"]} />,
	"/3.0": () => <Checklist done={["Runs without the original files", "Follows the steps written in the file", "Keeps copies tied to the original", "Refuses what it doesn’t know"]} open={["Settle which parts are required", "Let someone else’s program check it", "Try a design it has never seen", "Finish the move to one folder layout"]} />,
	"/status": () => <StatusPicture />,
};

export const ChapterPicture = ({ path }: { path: string }) => (PICTURES[path as ChapterPath] ?? PICTURES["/container"])();

/** A deep page opens with a line, a picture and a way on. */
export function ChapterOpening({ path }: { path: ChapterPath }) {
	const c = CHAPTERS_PLAIN[path];
	return (
		<>
			<Idea first title={c.title} text={c.text} more={["/how-it-works", "How it works"]}>{PICTURES[path]()}</Idea>
			{CHAPTER_HOODS[path].map((id) => <UnderHood key={id} id={id} />)}
			<HoodSource />
			<nav aria-label="Read next" className="hause-grid border-t py-10" style={{ borderColor: "var(--color-mist)" }}>
				<p className="col-span-12 lg:col-span-3 voice-system text-lg opacity-75">Next</p>
				<ul className="col-span-12 lg:col-span-9 list-none p-0 m-0 flex flex-wrap gap-x-10 gap-y-4">
					{c.more.map((to) => <li key={to}><Link href={to} className="voice-editorial text-xl sm:text-2xl underline decoration-1 underline-offset-4">{chapterTitle(to).replace(/\.$/, "")}</Link></li>)}
				</ul>
			</nav>
		</>
	);
}
