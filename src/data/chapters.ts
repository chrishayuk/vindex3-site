/**
 * Every deep page, in plain words. The page opens with this and one picture;
 * the specification detail is folded underneath. `name` is the title the
 * chapter is cited under, so it does not change.
 */
export type Chapter = { name: string; title: string; text: string; more: string[] };

export const CHAPTERS_PLAIN = {
	"/why": { name: "The Physics", title: "Fewer bytes, faster words.", text: "A model reads its numbers again for every word it writes. Make them smaller and there is less to read.", more: ["/quantization", "/anatomy"] },
	"/anatomy": { name: "The Anatomy", title: "What’s inside a model.", text: "A stack of layers. Each one looks back at your words, works on what it found, and passes it on.", more: ["/why", "/container"] },
	"/container": { name: "The Container", title: "A model is a folder.", text: "Each part has its own file. One file lists them all, and another says what each part does.", more: ["/graph", "/bytes", "/execution"] },
	"/graph": { name: "The System Graph", title: "It knows what each part is for.", text: "Most model files give only names. VINDEX3 writes down the job as well, so nothing has to be guessed.", more: ["/container", "/execution"] },
	"/bytes": { name: "The Bytes", title: "An older kind of file.", text: "Some early models used this layout. You only need it if you have one of those files.", more: ["/container"] },
	"/execution": { name: "Execution", title: "It runs from a list.", text: "The folder lists every step. If a part is missing, the program stops and says which one.", more: ["/lifecycle", "/graph"] },
	"/quantization": { name: "Quantization", title: "Smaller means rounded.", text: "This 4-bit copy has only 15 values to choose from. Every number moves to the nearest one.", more: ["/representation", "/represent", "/discovery"] },
	"/discovery": { name: "Discovering the Map", title: "Four shortcuts that failed.", text: "Which parts are safe to shrink? Testing them all is slow, so we tried to guess. None of the guesses held up.", more: ["/represent", "/quantization"] },
	"/representation": { name: "Representation", title: "Keep the original.", text: "Smaller copies sit beside it in the same folder. You choose which one to run.", more: ["/represent", "/quantization"] },
	"/represent": { name: "REPRESENT", title: "How small is too small?", text: "Set a limit first. Shrink the model, then measure how far its answers moved.", more: ["/discovery", "/representation"] },
	"/record": { name: "Observe", title: "Watch a model think.", text: "This is a recording of a real model. Press play and see when it settles on Paris.", more: ["/lifecycle", "/anatomy"] },
	"/authority": { name: "Authority", title: "Change one bit and it knows.", text: "Every part has a fingerprint. If the part changes, the fingerprint no longer matches.", more: ["/ladder", "/3.0", "/status"] },
	"/lifecycle": { name: "The Lifecycle", title: "What you can do with one.", text: "Running a model is only the start.", more: ["/record", "/execution"] },
	"/ladder": { name: "The Record", title: "What works today.", text: "LARQL passes its own tests for all nine. Nobody else has checked them yet.", more: ["/3.0", "/status", "/authority"] },
	"/3.0": { name: "Version 3.0", title: "Nearly finished.", text: "VINDEX3 is a candidate. You can use it now, but four jobs are left before it is final.", more: ["/ladder", "/status"] },
	"/status": { name: "Current", title: "What LARQL can do.", text: "LARQL runs VINDEX3 models. Its companion tool, vindex, makes and reads the files.", more: ["/ladder", "/3.0"] },
} satisfies Record<string, Chapter>;

export type ChapterPath = keyof typeof CHAPTERS_PLAIN;
export const chapterTitle = (path: string) => CHAPTERS_PLAIN[path as ChapterPath].title;
