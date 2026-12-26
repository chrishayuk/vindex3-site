import { FullDetail } from "@/components/FullDetail";
import type { Metadata } from "next";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { Idea, SOLID } from "@/components/Idea";
import { ModelPicker } from "@/components/ModelPicker";
import { FAMILIES, HUB, MODELS, type Measured, type Model, onMac, size, SYNCED } from "@/data/models";
import { sourceLink } from "@/data/release";

export const metadata: Metadata = {
	title: `Models: ${MODELS.length} You Can Run Today`,
	alternates: { canonical: "/models" },
	description: `${MODELS.length} open models published as VINDEX3 containers, from ${FAMILIES.slice(0, 4).join(", ")} and others. How big each one is, what it runs on, and how closely it matched the original.`,
};

const LINE = { borderColor: "var(--color-mist)" };
const biggest = Math.max(...MODELS.map((m) => m.bytes));

function Result({ m, stated }: { m?: Measured; stated?: boolean }) {
	if (!m) return <span className="opacity-70">{stated ? "Runs, not measured" : "Not measured"}</span>;
	if (m.state === "refused") return <span className="opacity-70">Doesn&apos;t run yet</span>;
	return m.state === "within" ? <span>Matches</span> : <span style={{ color: "var(--color-status-refuted)" }}>Drifts by {m.error}</span>;
}

function Row({ m }: { m: Model }) {
	return (
		<tr className="border-t align-top" style={LINE}>
			<th scope="row" className="py-4 pr-6 text-left font-normal">
				<a href={`${HUB}/${m.slug}`} className="voice-system text-lg hover:underline underline-offset-4">{m.slug}</a>
				<span className="block voice-system text-sm opacity-70 mt-1">{[m.kind === "chat" ? "answers questions" : m.kind === "base" ? "carries on your text" : "", m.license, m.needs && `needs LARQL ${m.needs}`].filter(Boolean).join(" · ")}</span>
			</th>
			<td className="py-4 pr-6 w-1/4 min-w-32">
				<span className="voice-evidence text-sm">{size(m.bytes)}</span>
				<span className="block h-2 mt-2" style={{ width: `max(2px, ${(m.bytes / biggest) * 100}%)`, background: "var(--color-accent)" }} />
			</td>
			<td className="py-4 pr-6 voice-system text-base"><Result m={m.cpu} /></td>
			<td className="py-4 voice-system text-base"><Result m={m.metal} stated={m.metalStated} /></td>
		</tr>
	);
}

/** Read from LARQL's docs/vindex3/status.md and the v0.8.0 release notes, 2026-12-26. */
const LIMITS: [string, string][] = [
	["Pictures", "Some of these models can see, but for now they only answer text."],
	["GPT-J", "Only a tiny test version has been run, so it isn’t listed."],
	["Kimi K3 and DeepSeek V4", "Neither has been run in full."],
	["Pythia 70M, 160M and 410M", "They run, but miss our stricter accuracy test."],
	["GPT-2 small and medium", "Use the CPU. On a Mac GPU the answers drift too far."],
];

export default function ModelsPage() {
	const measured = MODELS.filter((m) => m.cpu).length;
	const within = MODELS.filter((m) => m.cpu?.state === "within").length;
	const tally: [number, string, string | undefined][] = [[within, "match on a CPU", "var(--color-accent)"], [measured - within, "tested, but don’t match or don’t run", undefined], [MODELS.length - measured, "not tested yet", undefined]];
	return (
		<main>
			<Idea first title={`${MODELS.length} models, ready to run.`}
				text="Each one is an open model converted to VINDEX3 and published on Hugging Face. Pick one and copy its command."
				actions={<a href={HUB} className="voice-system text-base font-medium min-h-12 px-6 inline-flex items-center" style={SOLID}>Open Hugging Face</a>}>
				<ModelPicker />
			</Idea>
			<section className="hause-grid py-20 sm:py-28 border-t" style={LINE}>
				<h2 className="col-span-12 lg:col-span-7 voice-editorial text-4xl sm:text-6xl leading-none">Does it still give the same answers?</h2>
				<p className="col-span-12 lg:col-span-7 voice-system text-lg sm:text-xl leading-relaxed opacity-85 mt-6">We gave the original and the copy the same text and compared them. {measured} of the {MODELS.length} have been tested so far.</p>
				<div className="col-span-12 mt-10 grid grid-cols-3 gap-6 max-w-3xl">{tally.filter(([n]) => n > 0).map(([n, label, colour]) => <p key={label}><span className="voice-editorial block text-6xl sm:text-8xl leading-none" style={{ color: colour }}>{n}</span><span className="voice-system block text-base sm:text-lg opacity-85 mt-3">{label}</span></p>)}</div>
			</section>
			<FullDetail label="Every model, with its result">
				<section className="hause-grid pb-16">
				<div className="col-span-12 mt-12 overflow-x-auto" tabIndex={0} role="region" aria-label="Models and test results">
					<table className="w-full min-w-[44rem] border-collapse">
						<thead><tr className="voice-system text-base text-left">{["Model", "Download", "On a CPU", "On a Mac GPU"].map((h) => <th key={h} scope="col" className="font-medium pb-4 pr-6">{h}</th>)}</tr></thead>
						{FAMILIES.map((f) => (
							<tbody key={f}>
								<tr className="border-t" style={{ borderColor: "var(--color-accent)" }}><th colSpan={4} scope="rowgroup" className="voice-editorial text-3xl text-left font-normal pt-8 pb-4">{f}</th></tr>
								{MODELS.filter((m) => m.family === f).map((m) => <Row key={m.slug} m={m} />)}
							</tbody>
						))}
					</table>
				</div>
				<p className="col-span-12 voice-system text-base opacity-75 mt-8">“Matches” means the difference stayed inside a limit set in advance. <a href={sourceLink("docs/model-qualification.md")} className="underline underline-offset-4">How it is measured</a>. Read from Hugging Face and LARQL on {SYNCED}. {MODELS.filter(onMac).length} are known to run on a Mac GPU. Each model keeps its own licence. Llama models are Built with Llama.</p>
				</section>
			</FullDetail>
			<section className="hause-grid py-20 sm:py-28 border-t" style={LINE}>
				<h2 className="col-span-12 lg:col-span-5 voice-editorial text-4xl sm:text-6xl leading-none">What doesn&apos;t work yet.</h2>
				<dl className="col-span-12 lg:col-start-7 lg:col-span-6 mt-10 lg:mt-0">
					{LIMITS.map(([name, text]) => <div key={name} className="border-t py-6" style={LINE}><dt className="voice-editorial text-2xl">{name}</dt><dd className="voice-system text-lg leading-relaxed opacity-85 mt-2 ml-0">{text}</dd></div>)}
				</dl>
			</section>
			<Idea title="Bring your own."
				text="Ask for a plan first. It tells you if LARQL can handle the model, before the big download."
				more={["/get-started", "Get started"]}>
				<div className="grid gap-6">
					<CodeBlock kind="shell" code="larql vindex3 plan hf://Qwen/Qwen3-0.6B" name="the plan command" />
					<CodeBlock kind="shell" code="larql vindex3 encode hf://Qwen/Qwen3-0.6B --output qwen3.vindex3" name="the convert command" />
					<CodeBlock kind="shell" code={'larql run qwen3.vindex3 "The capital of France is"'} name="the run command" />
				</div>
			</Idea>
			<Idea title="One model, opened up." text="Look inside Qwen3.8 27B. See every layer, and what shrinking it changed." more={["/models/qwen3.8-27b", "Open Qwen3.8 27B"]}>
				<svg viewBox="0 0 600 220" className="w-full h-auto" role="img" aria-label="64 layers of a model, one in four highlighted">
					{Array.from({ length: 64 }, (_, k) => <rect key={k} x={k * 9.4} y={k % 4 === 3 ? 10 : 50} width={6} height={k % 4 === 3 ? 200 : 120} fill={k % 4 === 3 ? "var(--color-accent)" : "var(--color-mist)"} />)}
				</svg>
			</Idea>
		</main>
	);
}
