import Link from "next/link";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { ContainerPicture, DamagePicture, DriftPicture, ParisPicture, ProblemPicture } from "@/components/HomePictures";
import { Idea, SOLID } from "@/components/Idea";
import { LookAround } from "@/components/LookAround";
import { ModelPicker } from "@/components/ModelPicker";
import { MODELS } from "@/data/models";
import paris from "@/data/parisRecording.json";
import { INSTALL, RELEASE } from "@/data/release";

const BUTTON = "voice-system text-base font-medium min-h-12 px-6 inline-flex items-center";

export default function Home() {
	return (
		<main>
			<Idea first title="The model is the database."
				text="An AI model is usually a heap of numbers that one program knows how to load. VINDEX3 is an open format that keeps the numbers and says what each one is for. So you can run a model, question it and check it, all from the same files."
				actions={<><Link href="/get-started" className={BUTTON} style={SOLID}>Run a model</Link><Link href="/models" className={`${BUTTON} border`} style={{ borderColor: "var(--color-mist)" }}>See the models</Link></>}>
				<ContainerPicture />
			</Idea>
			<Idea title="Most model files can't explain themselves."
				text="They hold names and sizes. What each part does lives somewhere else, in the code that loads it. VINDEX3 writes it down next to the numbers."
				more={["/why", "Why the format matters"]}>
				<ProblemPicture />
			</Idea>
			<Idea id="models" title={`${MODELS.length} models, ready to run.`}
				text="Gemma, Llama, Qwen, GPT-2 and more are already converted. One command downloads a model and runs it on your own machine."
				more={["/models", "All the models, and how each was tested"]}>
				<ModelPicker />
			</Idea>
			<Idea title="Change one bit and it knows."
				text="Every part carries a fingerprint. We flipped a single bit in a 724 MB model and asked LARQL to check it. It named the damaged file and refused."
				more={["/authority", "How a model proves itself"]}>
				<DamagePicture />
			</Idea>
			<Idea title="Watch an answer form."
				text="Ask what the capital of France is, and look inside after every layer. For most of the way, Paris is nowhere. Then, in a few layers, it wins."
				more={["/record", "Open the recording"]}>
				<ParisPicture layers={paris.layers.map(({ rank, logprob }) => ({ rank, p: Math.exp(logprob) }))} />
			</Idea>
			<Idea title="Smaller has to earn its place."
				text="You can keep a smaller copy beside the original. Set how far the answers may drift, then measure. If a copy goes past the limit, it isn't used."
				more={["/represent", "See the whole search"]}>
				<DriftPicture />
			</Idea>
			<Idea title="Two steps to a running model."
				text={<>Install LARQL, the engine that runs VINDEX3. Then name a model. This one is 726 MB. The answer shown is what it printed for us.</>}
				more={["/get-started", "Linux, Windows and your own models"]}>
				<div className="grid gap-6">
					<CodeBlock kind="shell" code={INSTALL.mac} name="the install commands" />
					<CodeBlock kind="shell" code={'larql run hf://larql/smollm2-360m-instruct "What is the capital of France?"'} output="The capital of France is Paris." name="the run command" />
					<p className="voice-system text-base opacity-75">LARQL {RELEASE.larqlCli.version} on a Mac with Apple silicon, 26 December 2026.</p>
				</div>
			</Idea>
			<LookAround />
		</main>
	);
}
