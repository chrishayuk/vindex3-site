import Link from "next/link";
import { CodeBlock } from "@chrishayuk/hause/components/CodeBlock";
import { ContainerPicture, DamagePicture, ParisPicture, ProblemPicture } from "@/components/HomePictures";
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
				text="VINDEX3 is an open format for AI models. It keeps a model’s numbers and says what each part is for. So you can run a model, question it and check it."
				actions={<><Link href="/get-started" className={BUTTON} style={SOLID}>Run a model</Link><Link href="/models" className={`${BUTTON} border`} style={{ borderColor: "var(--color-mist)" }}>See the models</Link></>}>
				<ContainerPicture />
			</Idea>
			<Idea title="Most model files can't explain themselves."
				text="They hold names and sizes, but not what each part does. VINDEX3 writes that down too, in a file called the system graph."
				more={["/under-the-hood", "Take a model apart"]}>
				<ProblemPicture />
			</Idea>
			<Idea id="models" title={`${MODELS.length} models, ready to run.`}
				text="Gemma, Llama, Qwen, GPT-2 and more are already converted. One command downloads a model and runs it on your own machine."
				more={["/models", "All the models, and how each was tested"]}>
				<ModelPicker />
			</Idea>
			<Idea title="Change one bit and it knows."
				text="We flipped a single bit in a 724 MB model. LARQL’s check found the damaged file and said which one it was."
				more={["/authority", "How a model proves itself"]}>
				<DamagePicture />
			</Idea>
			<Idea title="Watch an answer form."
				text="What is the capital of France? For most of the way, Paris is nowhere. Then, in a few layers, it wins."
				more={["/record", "Open the recording"]}>
				<ParisPicture layers={paris.layers.map(({ rank, logprob }) => ({ rank, p: Math.exp(logprob) }))} />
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
