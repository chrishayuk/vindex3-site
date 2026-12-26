/**
 * Every deep page, in plain words. The page opens with this and one picture;
 * the specification detail is folded underneath. `name` is the title the
 * chapter is cited under, so it does not change.
 */
export type Chapter = { name: string; title: string; text: string; more: string[] };

export const CHAPTERS_PLAIN = {
	"/why": { name: "The Physics", title: "Fewer bytes, faster words.", text: "A model’s numbers are called weights, and it reads them again for every word it writes. Store each one in fewer bits and there is less to read.", more: ["/quantization", "/anatomy"] },
	"/anatomy": { name: "The Anatomy", title: "What’s inside a model.", text: "A stack of layers. In each one, attention looks back at your words and a feed-forward step works on what it found. The result is added to a running total, the residual.", more: ["/why", "/container"] },
	"/container": { name: "The Container", title: "A model is a folder.", text: "The folder is called a container. Its index lists every part, its system graph says what each one does, and its segments hold the weights.", more: ["/graph", "/bytes", "/execution"] },
	"/graph": { name: "The System Graph", title: "It knows what each part is for.", text: "Most model files give only names. VINDEX3 also has a system graph, which records each part’s job, so nothing has to be guessed.", more: ["/container", "/execution"] },
	"/bytes": { name: "The Bytes", title: "An older kind of file.", text: "Some early models used this layout, called LYRW. You only need it if you have one of those files.", more: ["/container"] },
	"/execution": { name: "Execution", title: "It runs from a list.", text: "LARQL turns the system graph into an operation plan: every step, and the weights it needs. If any are missing, it stops and says which. That is called failing closed.", more: ["/lifecycle", "/graph"] },
	"/quantization": { name: "Quantization", title: "Smaller means rounded.", text: "Rounding a model’s weights is called quantization. This 4-bit format has only 15 values to choose from, so every number moves to the nearest one.", more: ["/representation", "/represent", "/discovery"] },
	"/discovery": { name: "Discovering the Map", title: "Four shortcuts that failed.", text: "A precision map says how many bits each part gets. Testing every map is slow, so we tried to guess which parts are safe to shrink. None of the guesses held up.", more: ["/represent", "/quantization"] },
	"/representation": { name: "Representation", title: "Keep the original.", text: "Each stored copy is called a representation. The original is canonical and the smaller ones are approximate. A profile says which to run.", more: ["/represent", "/quantization"] },
	"/represent": { name: "REPRESENT", title: "How small is too small?", text: "Set a limit first. Shrink the model, then measure how far its answers moved. The measure is KL divergence: 0 means they didn’t move at all.", more: ["/discovery", "/representation"] },
	"/record": { name: "Observe", title: "Watch a model think.", text: "This is a recording of a real model. After each layer we read off its best guess, a method called the logit lens. Press play and see when it settles on Paris.", more: ["/lifecycle", "/anatomy"] },
	"/authority": { name: "Authority", title: "Change one bit and it knows.", text: "Every part has a SHA-256 hash, which works like a fingerprint. If the part changes, the hash no longer matches.", more: ["/ladder", "/3.0", "/status"] },
	"/lifecycle": { name: "The Lifecycle", title: "What you can do with one.", text: "Running a model is only the start. You can also question it with LQL, LARQL’s query language.", more: ["/record", "/execution"] },
	"/ladder": { name: "The Record", title: "What works today.", text: "LARQL passes its own tests for all nine. Nobody else has checked them yet.", more: ["/3.0", "/status", "/authority"] },
	"/3.0": { name: "Version 3.0", title: "Nearly finished.", text: "VINDEX3 is a candidate. You can use it now, but four jobs are left before it is final.", more: ["/ladder", "/status"] },
	"/status": { name: "Current", title: "What LARQL can do.", text: "LARQL runs VINDEX3 models. Its companion tool, vindex, makes and reads the files.", more: ["/ladder", "/3.0"] },
} satisfies Record<string, Chapter>;

export type ChapterPath = keyof typeof CHAPTERS_PLAIN;
export const chapterTitle = (path: string) => CHAPTERS_PLAIN[path as ChapterPath].title;
