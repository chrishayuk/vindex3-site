import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { Idea } from "@/components/Idea";
import { HoodSource, UnderHood } from "@/components/UnderHood";
import { HOODS, WALK } from "@/data/underHood";

export const metadata: Metadata = {
	title: "Under the Hood: Take a Model Apart with the VINDEX3 Tools",
	alternates: { canonical: "/under-the-hood" },
	description: "Ten commands on one small model. See the index, a layer, attention, the logit lens, 4-bit rounding and a failed check in real output, with the word for each.",
};

export default function UnderTheHoodPage() {
	return (
		<main>
			<Idea first title="Take a model apart."
				text={<>Ten commands, one small model. The output is real. Press a marked line to learn the word for it, and what it does.</>}
				more={["/get-started", "Install LARQL first"]}>
				<div className="grid gap-6">
					<CodeBlock kind="shell" code="hf download larql/smollm2-360m-instruct --local-dir smollm2" name="the download command" />
					<p className="voice-system text-base opacity-75">This gets the model, 726 MB, as a plain folder. hf is <a href="https://huggingface.co/docs/huggingface_hub/guides/cli" className="underline underline-offset-4">Hugging Face’s own tool</a>. Some steps use <Link href="/get-started" className="underline underline-offset-4">vindex</Link>, a separate download from larql.</p>
				</div>
			</Idea>
			<nav aria-label="The ten steps" className="hause-grid border-t py-10" style={{ borderColor: "var(--color-mist)" }}>
				<ol className="col-span-12 list-none p-0 m-0 grid sm:grid-cols-2 gap-x-10 gap-y-3">
					{WALK.map((id, k) => <li key={id}><a href={`#run-${id}`} className="voice-system text-lg hover:underline underline-offset-4"><span className="opacity-75">{k + 1}.</span> {HOODS[id].title}</a></li>)}
				</ol>
			</nav>
			{WALK.map((id, k) => <UnderHood key={id} id={id} step={k + 1} />)}
			<HoodSource walk={false} />
		</main>
	);
}
