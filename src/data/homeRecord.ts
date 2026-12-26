/**
 * WHAT THE HOME PAGE DRAWS — recorded, not illustrative.
 *
 * PARTS: file sizes of larql/gemma-3-4b-it on Hugging Face, read 2026-12-26.
 * DAMAGE: LARQL v0.8.0 (22e96326), 2026-12-26, Apple silicon. One bit of byte
 * 100,000,000 of a copy of larql/smollm2-360m-instruct was flipped, then
 * `larql vindex3 inspect --verify` was run on the original and on the copy.
 * DRIFT: docs/kimi-precision-topology.md in LARQL, 2026-08-30.
 */
export const PARTS = [
	{ name: "The map", file: "system_graph.json", bytes: 20_077, says: "Names every part and says how they connect. A program can read the model from this, without guessing from file names.", real: "5 stored parts, 34 layers" },
	{ name: "Words in", file: "segments/target.embedding.bin", bytes: 1_342_505_120, says: "Turns each piece of a word into a row of numbers.", real: "262,208 word pieces, 2,560 numbers each" },
	{ name: "The layers", file: "segments/target.decoder_stack.bin", bytes: 6_418_062_432, says: "Where the work happens. Every word goes through all of them, in order.", real: "34 layers, one after another" },
	{ name: "The last step", file: "segments/target.final_norm.bin", bytes: 5_264, says: "Evens out the numbers before the model picks a word. It is tiny, and nothing works without it.", real: "2,560 numbers" },
	{ name: "The eyes", file: "segments/vision.perception_tower.bin", bytes: 833_780_720, says: "Reads pictures. It is kept with the rest, and marked as a separate part. This container runs text only today.", real: "stored, not run" },
];

export const DAMAGE = {
	bytes: 723_671_888,
	file: "segments/target.decoder_stack.bin",
	recorded: "04dc560769d970ec5213b958b4eb03ece9209c4d4a5643e762da365f2d5eeb09",
	found: "d81cb1210ed34cc744faa8a2b6fb71d8264c52d574922c0b967df7f754d4847a",
	good: "container coherent (payloads verified)",
	bad: "Error: container incoherent: 1 defect(s)",
};

/** KL divergence at the 99th percentile, in thousandths. The limit was fixed before either run. */
export const DRIFT = {
	limit: 1,
	tries: [
		{ name: "Shrink 7 layers", value: 2.489, passed: false, says: "Refused. Each change was fine alone. Together they moved the answers too far.", scope: "layers 20 to 26, 256 test positions" },
		{ name: "Shrink 3 layers", value: 0.4153, passed: true, says: "Accepted. The whole model stayed inside the limit, and passed five other checks.", scope: "layers 24 to 26, 8,192 test positions" },
	],
};
