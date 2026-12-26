import record from "./hoodRuns.json";
import { ENTITIES } from "./vindexGraph";

/**
 * THE BRIDGE: an idea, its proper name, and the line where the tools show it.
 *
 * Every run in hoodRuns.json is real output, recorded 2026-12-26 on one small
 * model. "…" marks lines left out. A note is tied to a line by the text in
 * `on`; if that text is not in the output, the build stops. `concept` links
 * the note to its definition, and puts the line on that definition's page.
 */
export type RunId = keyof typeof record.runs;
export type Note = { on: string; term: string; says: string; concept?: string };
export type Hood = { run: RunId; title: string; text: string; notes: Note[] };

export const HOOD_RECORD = record;

export const HOODS = {
	files: { run: "files", title: "The files", text: "A container is an ordinary folder. Three kinds of file matter: the index, the system graph and the segments.", notes: [
		{ on: "index.json", term: "Index", concept: "index-file", says: "The root of the container. A program opens it first. It lists every other part, with a hash for each." },
		{ on: "system_graph.json", term: "System graph", concept: "system-graph-e", says: "What the model is: its parts, the job of each one, and the settings they need. No weights in here." },
		{ on: "target.decoder_stack.bin", term: "Segment", concept: "segment-e", says: "The weights themselves. This file holds all 32 layers: 629 of the model’s 724 MB." },
	] },
	index: { run: "index", title: "The index", text: "Open index.json and you can see how a part is described before any weights are read.", notes: [
		{ on: "\"object\": \"target.decoder_stack\"", term: "Logical object", concept: "logical-object-e", says: "A part of the model, named for what it is. The name stays the same however the numbers are stored." },
		{ on: "\"system_graph_sha256\"", term: "Graph digest", concept: "system-graph-e", says: "A hash of the system graph. If the graph was changed after the container was written, LARQL won’t run it." },
		{ on: "\"encoding\": \"BF16\"", term: "Encoding", concept: "representation-e", says: "How the numbers are stored. BF16 uses 16 bits for each. Object plus encoding names a representation: target.decoder_stack@BF16." },
		{ on: "\"payload_sha256\"", term: "Payload hash", concept: "verification-e", says: "A fingerprint of the weights. Verify works it out again from the file and compares." },
		{ on: "\"name\": \"exact\"", term: "Profile", concept: "profile-e", says: "Names which stored copies to run. This container has one profile, and it uses the originals." },
	] },
	describe: { run: "describe", title: "Ask one part what it is", text: "Each line pairs a part of the model with the block of numbers behind it. Such a block is called a tensor.", notes: [
		{ on: "kind           decoder_stack", term: "Kind", concept: "logical-object-e", says: "The part’s job, read from the system graph. This one is the stack of layers." },
		{ on: "component      target", term: "Component", concept: "component-e", says: "The sub-model this part belongs to. A model that also reads pictures would have a second one, vision." },
		{ on: "BF16 · canonical", term: "Canonical", concept: "fidelity-e", says: "This copy is the original. Copies made from it are marked approximate." },
		{ on: "0.self_attn.q_proj.weight", term: "Query projection (Q)", concept: "q", says: "Layer 0, attention. Turns 960 numbers into the question a word asks: 15 heads of 64 numbers each." },
		{ on: "0.self_attn.k_proj.weight", term: "Key projection (K)", concept: "k", says: "Only 320 wide, where Q is 960. That is 5 sets of keys, so three query heads share each one." },
		{ on: "0.mlp.up_proj.weight", term: "Up projection", concept: "up", says: "The feed-forward step widens each word from 960 numbers to 2,560, to give it room to work." },
		{ on: "0.mlp.down_proj.weight", term: "Down projection", concept: "down", says: "Brings the 2,560 numbers back to 960, so the next layer can use them." },
	] },
	layer: { run: "layer", title: "One layer, step by step", text: "This is layer 0 as LARQL will run it. Read it from top to bottom. The other 31 layers have the same shape.", notes: [
		{ on: "  Attention", term: "Attention", concept: "attention", says: "The step where a word looks back at the words before it. The lines under it are its settings and weights." },
		{ on: "RmsNorm(pre_attention", term: "Norm", concept: "norm", says: "Rescales the numbers before attention, so they don’t get too big or too small." },
		{ on: "15q / 5kv", term: "Heads", concept: "attention", says: "Attention runs 15 times side by side. Each run is a head. Three query heads share one set of keys and values, which saves memory." },
		{ on: "score_scale 0.125", term: "Score scale", concept: "query-score-scale", says: "Match scores are multiplied by 0.125, which is 1 divided by the square root of the head size, 64." },
		{ on: "Rope {", term: "Position (RoPE)", says: "How the model knows word order. It rotates queries and keys by an amount that depends on their place in the text." },
		{ on: "v = target.decoder_stack", term: "Operand", concept: "v", says: "The weights this step reads, by object and tensor name. This one makes the values: what a word hands over when its key matches." },
		{ on: "  residual", term: "Residual", concept: "residual", says: "Add the result to what came in. Nothing is replaced." },
		{ on: "GatedFFN", term: "Feed-forward (FFN)", concept: "feed-forward", says: "Works on what attention found: gate and up widen it to 2,560, down brings it back. SiLU is the curve applied to the gate." },
		{ on: "plan closed", term: "Closure", concept: "closure-e", says: "Every step has its weights, and every weight has a step. If not, LARQL stops here." },
	] },
	plan: { run: "plan", title: "The plan, before it runs", text: "LARQL works out every step and its cost first, without reading any weights.", notes: [
		{ on: "planned operands", term: "Operand", concept: "model-program", says: "One set of weights used by one step. 32 layers × 7, plus the embedding twice: once to read words in, once to pick the next one." },
		{ on: "decode-f32+BlasF32", term: "Realization", says: "How this machine will do the step. Here it unpacks 16-bit numbers to 32-bit and multiplies them with the BLAS library." },
		{ on: "stored footprint", term: "Stored footprint", says: "What the weights take up on disk." },
		{ on: "persistent resident", term: "Residency", concept: "residency", says: "What stays in memory. It is about twice the disk size, because most of the numbers were unpacked from 16 bits to 32." },
		{ on: "execution touch", term: "Execution touch", concept: "byte-floor-e", says: "How much memory is read for each new word. Your memory’s speed sets a limit on how fast that can go." },
		{ on: "WITHIN BUDGET", term: "Budget", says: "It fits in this machine’s memory. A model that didn’t would be caught here, before loading." },
	] },
	observe: { run: "observe", title: "Record a run", text: "Observe runs the model, writes down every layer’s work, and prints the most likely next words.", notes: [
		{ on: "prompt ids", term: "Tokens", says: "The model never sees text. The tokenizer turns it into numbers, one for each word or piece of a word." },
		{ on: "320 carrier writes", term: "Residual stream", concept: "residual", says: "The running total passed from layer to layer. LARQL calls it the carrier. Two writes in each of 32 layers makes 64 per word." },
		{ on: "logp -0.0929", term: "Log probability", says: "The model’s confidence, on a log scale. −0.0929 means 91% for Paris. Zero would be certain." },
		{ on: "log sha256", term: "Receipt", concept: "provenance-e", says: "A hash of the recording, so a later copy can be checked against it." },
	] },
	lens: { run: "lens", title: "Watch the answer arrive", text: "Stop after a layer and ask what the model would say now. That method is called the logit lens.", notes: [
		{ on: "final norm + output head", term: "Logit lens", says: "Takes the unfinished numbers from a middle layer and puts them through the model’s last two steps to get words." },
		{ on: "L8 ", term: "Early layers", concept: "layer", says: "These guesses mean little. The numbers aren’t in a form the last step can read yet." },
		{ on: "L24", term: "Layer 24", concept: "layer", says: "“Called”, “also”, “named”. They fit the sentence, but there is no city yet." },
		{ on: "L26", term: "Layer 26", concept: "layer", says: "Paris leads with 54%. “City” is third." },
		{ on: "L31", term: "The last layer", concept: "layer", says: "Paris, at 91%. Observe gives the same figure for the finished answer." },
	] },
	attention: { run: "attention", title: "See where one head looks", text: "LQL is LARQL’s query language. This asks one attention head which words it is reading from.", notes: [
		{ on: "L24H3", term: "Head", concept: "attention", says: "Layer 24, head 3: one of the 15 that run side by side in that layer." },
		{ on: "0.861", term: "Attention weight", concept: "attention", says: "How much is taken from each word. The five weights add up to 1. This head takes most from the first word." },
		{ on: "\" France\"", term: "Source position", concept: "k", says: "France gets only 0.017 here. One head is not the whole story: the layer has 14 more." },
	] },
	represent: { run: "represent", title: "Make a smaller copy", text: "This writes a new container called small. It holds the original weights and a 4-bit copy of the layers.", notes: [
		{ on: "represent NVFP4", term: "NVFP4", concept: "quantisation-e", says: "A 4-bit format. Each group of 16 numbers also shares a scale." },
		{ on: "target.decoder_stack                   600.0 MB", term: "Compiled", concept: "representation-e", says: "224 weight tensors became 4-bit. The other 64 are norms: tiny, delicate, and kept as they were." },
		{ on: "target.embedding ", term: "Preserved", concept: "precision-map-e", says: "Kept at 16 bits. By default LARQL shrinks the bulk of the model and leaves the sensitive parts alone." },
		{ on: "canonical bytes are untouched", term: "Canonical bytes", concept: "authority-e", says: "The original weights are still there. You can go back to them, or make a different copy." },
	] },
	copies: { run: "copies", title: "Two copies of one part", text: "The new container lists the layers twice: same object, two encodings.", notes: [
		{ on: "target.decoder_stack@NVFP4", term: "Representation", concept: "representation-e", says: "One stored form of an object. The name is the object, then @, then the encoding." },
		{ on: "decoder_stack@BF16", term: "Canonical", concept: "fidelity-e", says: "The original, and the source the 4-bit copy was made from." },
		{ on: "target.embedding@BF16", term: "One representation", concept: "logical-object-e", says: "The embedding wasn’t shrunk, so it has only this copy. Whichever layers you run, this is used." },
	] },
	bits: { run: "bits", title: "Count the real bits", text: "This divides the stored bytes by the number of weights. The result is measured, not read from a label.", notes: [
		{ on: "4.5023", term: "Effective bits", concept: "effective-bits", says: "A 4-bit format that costs 4.5. Each group of 16 numbers shares an 8-bit scale, which adds half a bit each. The norms add the rest." },
		{ on: "decoder_stack@BF16", term: "Bits per weight", concept: "byte-floor-e", says: "The original: 16 bits, 629 MB. The 4-bit copy is 177 MB, so there is 3.55 times less to read." },
		{ on: "WEIGHTS ", term: "Weights", says: "The numbers a model learned, also called parameters. This model has 362 million, which gives it the 360M in its name." },
	] },
	diff: { run: "diff", title: "See the rounding", text: "Diff decodes both copies and compares them number by number. A is the original and B is the 4-bit copy.", notes: [
		{ on: "-0.165039     -0.148717", term: "Quantization error", concept: "quantisation-e", says: "The original is −0.165. The nearest value the copy can hold is −0.149. The last column is the gap." },
		{ on: "-0.001663", term: "Rounded to zero", concept: "quantisation-e", says: "Too small for this group’s scale, so it becomes 0." },
		{ on: "-0.117188", term: "Group scale", concept: "effective-bits", says: "These six share a scale of about 0.0372. Divide column B by it and you get −3, −4, 0, 4, −2 and −0.5: all values the format allows." },
		{ on: "0.input_layernorm.weight", term: "Carried verbatim", concept: "precision-map-e", says: "0 changed. Norms were copied exactly." },
		{ on: "rms 0.016907", term: "RMS error", concept: "fidelity-e", says: "The typical size of the gap across all 315 million weights. It says how far the numbers moved, not how far the answers did." },
	] },
	observeSmall: { run: "observeSmall", title: "Did the answer move?", text: "Run the same prompt on the 4-bit copy and compare its confidence with the original’s.", notes: [
		{ on: "logp -0.2228", term: "Behaviour change", concept: "fidelity-e", says: "Still Paris, but less sure: 80%, down from 91%. One prompt can’t show a copy is safe. That takes thousands of positions." },
		{ on: "backend ProductionNvfp4", term: "Backend", concept: "profile-e", says: "Tells LARQL to run the 4-bit copy." },
		{ on: "logp -2.4392", term: "Where it went", says: "“Located” rose from 3% to 9%. When a model is rounded, its confidence spreads to other words." },
	] },
	matrix: { run: "matrix", title: "The precision map", text: "One row for each range of layers and one column for each kind of weight. A search tries to find a better mix than this.", notes: [
		{ on: "0–31", term: "Precision map", concept: "precision-map-e", says: "Every layer and every kind of weight gets 4.5 bits. That is a uniform map: the simplest choice, and not always the best." },
		{ on: "gate     up   down", term: "Roles", concept: "gate", says: "What each kind of weight is for. The first three are feed-forward, the last four attention. Each could have its own precision." },
		{ on: "target.embedding", term: "Protected", concept: "embedding", says: "Held at 16 bits, outside the map." },
	] },
	full: { run: "full", title: "Is it whole, and can it run?", text: "One command rebuilds the model’s description from the folder, hashes every file, and checks that nothing needed to run it is missing.", notes: [
		{ on: "executable: yes", term: "Execution completeness", concept: "closure-e", says: "Everything needed to run is in the folder, so the original download is no longer needed." },
		{ on: "attention 15q/5kv", term: "Execution surface", concept: "execution-surface-e", says: "The settings that aren’t weights: head counts, scales, the activation and the norm. They are written down, so LARQL doesn’t guess them from the model’s name." },
		{ on: "payloads verified", term: "Verified", concept: "verification-e", says: "Every segment was hashed again and matched the index." },
		{ on: "0 NoPE", term: "NoPE", concept: "nope-e", says: "The number of layers with no position signal. Here it is none, and the file says so." },
	] },
	broken: { run: "broken", title: "Break one and check it", text: "We changed one byte of the embedding in a copy called broken, then checked it.", notes: [
		{ on: "MISMATCH", term: "Hash mismatch", concept: "verification-e", says: "The file’s SHA-256 hash no longer matches the one in index.json. The check says which part is wrong." },
		{ on: "verified       NO", term: "Verify", concept: "verification-e", says: "You have to ask for this check. larql run doesn’t hash a local folder each time: it ran this broken copy without complaint." },
		{ on: "scope          self", term: "Scope", concept: "provenance-e", says: "The folder is checked against its own index. That catches damage. It can’t catch someone who changes a file and its hash together." },
	] },
	inspect: { run: "inspect", title: "Its identity card", text: "Inspect reads the index and the system graph, and prints what the container says it is.", notes: [
		{ on: "generation     3", term: "Generation", concept: "container-dir", says: "The format version. This is a VINDEX3 container." },
		{ on: "authority      canonical", term: "Authority", concept: "authority-e", says: "It holds the original weights, so new copies can be made from it." },
		{ on: "32 layers · hidden 960", term: "Hidden size", concept: "layer", says: "Every word is carried through all 32 layers as a row of 960 numbers." },
		{ on: "coherent", term: "Coherent", concept: "system-graph-e", says: "The graph agrees with itself. It has 3 objects and no edges, because this model has only one component to connect." },
	] },
	header: { run: "header", title: "What replaced it", text: "A VINDEX3 segment starts with a short table in plain JSON. The rest of the file is weights.", notes: [
		{ on: "\"schema\":1", term: "Segment header", concept: "segment-e", says: "Each tensor’s name, type and shape, where it starts and how long it is. 960 numbers of 2 bytes each makes 1,920." },
	] },
	tools: { run: "tools", title: "What vindex can do", text: "vindex reads and writes containers. It doesn’t run models. That is larql’s job.", notes: [
		{ on: "  encode ", term: "Encode", concept: "container-dir", says: "Turns a downloaded model (a checkpoint) into a VINDEX3 container." },
		{ on: "  layers ", term: "Token mixer", concept: "token-mixer", says: "The step that lets words share information. Usually attention, but not in every model." },
		{ on: "  represent ", term: "Represent", concept: "representation-e", says: "Adds a smaller copy. Use larql vindex3 represent for this: LARQL 0.8.0 won’t run a container made by the version in vindex 0.8.0." },
		{ on: "  export ", term: "Export", says: "Writes a GGUF file, the format llama.cpp reads." },
	] },
} satisfies Record<string, Hood>;
export type HoodId = keyof typeof HOODS;

/** The run each chapter shows. */
export const CHAPTER_HOODS: Record<string, HoodId[]> = {
	"/why": ["bits"], "/anatomy": ["layer"], "/container": ["files", "index"], "/graph": ["describe"], "/bytes": ["header"],
	"/execution": ["plan"], "/quantization": ["diff"], "/discovery": ["matrix"], "/representation": ["copies"], "/represent": ["represent", "observeSmall"],
	"/record": ["observe", "lens"], "/authority": ["broken"], "/lifecycle": ["attention"], "/ladder": ["full"], "/3.0": ["inspect"], "/status": ["tools"],
};

/** The walkthrough on /under-the-hood, in order. */
export const WALK: HoodId[] = ["files", "index", "describe", "layer", "plan", "lens", "represent", "diff", "observeSmall", "broken"];

export const runOf = (h: Hood) => record.runs[h.run];

/** Lines of the output, each with the note that belongs to it. */
export function linesOf(id: HoodId) {
	const h: Hood = HOODS[id];
	const lines: { text: string; note?: Note }[] = runOf(h).out.split("\n").map((text) => ({ text }));
	for (const note of h.notes) {
		const line = lines.find((l) => !l.note && l.text.includes(note.on));
		if (!line) throw new Error(`underHood: "${note.on}" is not on a free line of the ${h.run} run.`);
		if (note.concept && !ENTITIES.some((e) => e.id === note.concept)) throw new Error(`underHood: no concept "${note.concept}".`);
		line.note = note;
	}
	return lines;
}

/** Where a definition can be seen in real output. */
export function sightings(concept: string) {
	const seen: { cmd: string; line: string; note: Note; href: string }[] = [];
	for (const [href, ids] of Object.entries(CHAPTER_HOODS)) for (const id of ids)
		for (const l of linesOf(id)) if (l.note?.concept === concept) seen.push({ cmd: runOf(HOODS[id]).cmd, line: l.text.trim(), note: l.note, href });
	return seen;
}
