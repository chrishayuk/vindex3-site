/**
 * Every deep page, in plain words. The chapter opens with this, and /how-it-works lists them.
 * `name` is the title the chapter is cited under, so it stays visible and does not change.
 */
export type Chapter = { name: string; title: string; ask: string; text: string; points: [string, string, string] };

export const CHAPTERS_PLAIN = {
	"/why": { name: "The Physics", title: "Why the file matters.", ask: "Why are models slow?", text: "An AI model is a very large pile of numbers. To write each word, the computer has to read a big share of them again. Often, that reading is what takes the time.",
		points: ["Moving the numbers usually takes longer than doing the sums.", "Fewer bytes to read means words can arrive faster.", "So how the file is laid out affects how fast the model can run."] },
	"/anatomy": { name: "The Anatomy", title: "What’s inside a model.", ask: "What is a model made of?", text: "A model is a stack of layers. Each layer looks back at the earlier words, then works on what it found. This page opens one layer and names the parts. You don’t need any maths.",
		points: ["Attention looks back at the words so far.", "Feed-forward works on what attention found.", "Some models keep many experts and use only a few for each word."] },
	"/container": { name: "The Container", title: "One folder, and one file in charge.", ask: "What is in the folder?", text: "A VINDEX3 model is an ordinary folder. One file, index.json, lists everything else in it. Another says what each part of the model does.",
		points: ["index.json names every part and holds its fingerprint.", "The numbers sit in separate files, one for each main part.", "Once it’s converted, you can delete the original download."] },
	"/graph": { name: "The System Graph", title: "A map of the model.", ask: "How does it know what each part does?", text: "Most programs guess what a part does from its name. Two parts can share a name and do different jobs. VINDEX3 works out each job once, and writes it down.",
		points: ["The map lists the parts and how they connect.", "It’s made once, when the model is converted.", "If something is unclear, conversion stops. It doesn’t guess."] },
	"/bytes": { name: "The Bytes", title: "An older layout, byte by byte.", ask: "What did the older files look like?", text: "Before VINDEX3 settled on its folder, some models were stored in a layout called LYRW v2. This page shows every byte of it. You only need it to read or convert those older files.",
		points: ["It isn’t part of the VINDEX3 3.0 format.", "It stores the experts in a mixture-of-experts model.", "A reader must open it, or say clearly that it can’t."] },
	"/execution": { name: "Execution", title: "How a model runs.", ask: "How does it run a model it has never seen?", text: "The folder lists the steps the model needs, and every setting for each step. The program follows the list. It doesn’t need to know which company or family the model came from.",
		points: ["Every setting is written down. None is filled in quietly.", "If something is missing, it stops and names what’s missing.", "Models with very different designs run the same way."] },
	"/quantization": { name: "Quantization", title: "What 4-bit really means.", ask: "What do you lose by shrinking a model?", text: "Quantization makes a model smaller by rounding its numbers. This page rounds some real ones, so you can see what changes.",
		points: ["Rounding can’t be undone.", "“4-bit” often costs about 4.5 bits, because extra numbers are stored too.", "Some parts of a model cope with rounding better than others."] },
	"/discovery": { name: "Discovering the Map", title: "Four ideas that didn’t work.", ask: "Can you guess which parts are safe to shrink?", text: "Testing every way to shrink a model takes too long. We tried four quicker ways to predict which parts matter most. All four failed, and this page shows why.",
		points: ["A big rounding error doesn’t always change the answer.", "The best attempt still got one important part badly wrong.", "The last attempt cost more than simply running the test."] },
	"/representation": { name: "Representation", title: "Many copies, one model.", ask: "How does it keep smaller copies?", text: "A VINDEX3 folder can hold smaller copies beside the original. You choose which one to use. It can only use a copy that is really there.",
		points: ["The original isn’t overwritten.", "Each copy records how close it is to the original.", "Nothing is converted while the model runs."] },
	"/represent": { name: "REPRESENT", title: "Decide what mustn’t change.", ask: "How small can a model safely go?", text: "First set a limit on how far the answers may drift. Then try smaller copies, and measure the whole model each time. Keep only what stays inside the limit.",
		points: ["Changes that are safe alone can be unsafe together.", "On one 48-billion-number model, three layers passed at 8 bits.", "That saved 5.1 GB. It’s a small win, but a measured one."] },
	"/record": { name: "Observe", title: "Watch a model think.", ask: "What happens inside while it answers?", text: "This is a recording of a real model answering one question. You can stop after any layer and see what it would have said. The model doesn’t need to be running.",
		points: ["Every step is saved with its place in the model.", "Watching doesn’t change the answer.", "To find a cause, you change something and compare."] },
	"/authority": { name: "Authority", title: "How a model proves itself.", ask: "How do you know nothing changed?", text: "VINDEX3 compares four things: what the original said, how it was understood, what the map says and what is in the files. All four must agree.",
		points: ["Every part has a fingerprint that can be checked again.", "A damaged folder and a changed original give different errors.", "A rounded copy can’t claim to be exact."] },
	"/lifecycle": { name: "The Lifecycle", title: "What you can do with a model.", ask: "What can I do once I have one?", text: "Converting a model is the start. After that you can question it, run it, watch it, change it and compare it, all from the same folder.",
		points: ["Changes sit on top. The original numbers stay as they were.", "You can save a changed model as a new one.", "If something can’t be done, it says so and says why."] },
	"/ladder": { name: "The Record", title: "What works, and what doesn’t yet.", ask: "What has been tested?", text: "Every promise on this site has a test behind it, or is marked as open. This page lists them all, including the ones that failed.",
		points: ["The format is a candidate. It isn’t final yet.", "LARQL passes its own tests for all nine promises.", "Nobody else has built a separate reader yet."] },
	"/3.0": { name: "The Version", title: "VINDEX3 version 3.0.", ask: "Is the format finished?", text: "Not quite. The main design is settled and in use, but some tests still have to pass before it is final. This page lists them.",
		points: ["Its status is “candidate”.", "The main design is settled.", "The tests still open are named below."] },
	"/status": { name: "Current", title: "What LARQL can do today.", ask: "What can the newest version do?", text: "LARQL is the program that runs VINDEX3 models. This page is taken from its source code, so some of it may be newer than the version you can download.",
		points: ["It can convert, run, watch and change a model.", "Each feature lists its own limits.", "The program and the format have separate version numbers."] },
} satisfies Record<string, Chapter>;

export type ChapterPath = keyof typeof CHAPTERS_PLAIN;

export const CHAPTER_GROUPS: { title: string; paths: ChapterPath[] }[] = [
	{ title: "First, the problem.", paths: ["/why", "/anatomy"] },
	{ title: "What is in a VINDEX3 model?", paths: ["/container", "/graph", "/execution", "/bytes"] },
	{ title: "Can it be smaller?", paths: ["/quantization", "/representation", "/represent", "/discovery"] },
	{ title: "What can you do with it?", paths: ["/lifecycle", "/record"] },
	{ title: "How do we know?", paths: ["/authority", "/ladder", "/3.0", "/status"] },
];
