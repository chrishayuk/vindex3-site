/**
 * THE MODEL CATALOGUE — what is published, how big it is, and what was measured.
 *
 *   npm run sync:models -- /path/to/larql-checkout
 *
 * Three sources, none of them typed by hand: the larql organisation on
 * Hugging Face (what is hosted, its files and its card), LARQL's
 * docs/model-qualification.md (what was measured) and LARQL's registry (what
 * has a short name). A figure nobody measured stays absent.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HUB = "https://huggingface.co";
const larql = process.argv[2] ?? process.env.LARQL_DIR ?? "../../larql";
const read = (path: string) => readFileSync(join(larql, path), "utf8");
const get = async (url: string) => {
	const r = await fetch(url);
	if (!r.ok) throw new Error(`${r.status} ${url}`);
	return r;
};

/** Order here is the order on the page. The first pattern that matches names the family. */
const FAMILIES: [match: RegExp, family: string, maker: string][] = [
	[/^gemma/, "Gemma", "Google"],
	[/^llama/, "Llama", "Meta"],
	[/^qwen/, "Qwen", "Alibaba"],
	[/^(gpt2|openai-gpt)/, "GPT", "OpenAI"],
	[/^smollm/, "SmolLM", "Hugging Face"],
	[/^pythia/, "Pythia", "EleutherAI"],
	[/^granite/, "Granite", "IBM"],
	[/^olmo/, "OLMo", "Ai2"],
	[/^tinyllama/, "TinyLlama", "TinyLlama"],
	[/^tinystories/, "TinyStories", "Ronen Eldan"],
];

type Cell = { state: "within" | "over"; error: number } | { state: "refused" };
function cell(text: string): Cell | undefined {
	const t = text.trim();
	if (t === "refused") return { state: "refused" };
	const m = t.match(/^([\d.]+e[+-]\d+)/);
	return m ? { state: t.includes("over its gate") ? "over" : "within", error: Number(m[1]) } : undefined;
}

/** The table in model-qualification.md, by repository and revision. */
const measured = new Map(read("docs/model-qualification.md").split("\n").flatMap((line) => {
	const m = line.match(/^\| `([^`]+)` @ (\w+) \|(.+)\|$/);
	if (!m) return [];
	const c = m[3].split("|");
	return [[m[1] + "@" + m[2], { cpu: cell(c[2]), metal: cell(c[3]) }] as const];
}));
if (measured.size < 30) throw new Error("model-qualification.md no longer reads as expected");
const registry = new Set<string>(JSON.parse(read("registry/index.json")).models);

async function main() {
	const hosted: { id: string; createdAt: string; tags: string[] }[] = await (await get(`${HUB}/api/models?author=larql&full=true&limit=500`)).json();
	const models = await Promise.all(hosted.filter((m) => m.tags.includes("vindex3")).map(async ({ id, createdAt, tags }) => {
		const slug = id.split("/")[1];
		const files: { path: string; size: number }[] = await (await get(`${HUB}/api/models/${id}/tree/main?recursive=true`)).json();
		const card = await (await get(`${HUB}/${id}/raw/main/README.md`)).text();
		const source = card.match(/Encoded from\s+`([^@`]+)@(\w+)`/);
		if (!source) throw new Error(`${id}: its card names no source revision`);
		const family = FAMILIES.find(([match]) => match.test(slug));
		if (!family) throw new Error(`${id}: add its family to FAMILIES`);
		const m = measured.get(`${source[1]}@${source[2].slice(0, 8)}`);
		return {
			slug, family: family[1], maker: family[2],
			source: source[1], revision: source[2],
			license: tags.find((t) => t.startsWith("license:"))?.slice(8),
			published: createdAt.slice(0, 10),
			bytes: files.reduce((n, f) => n + (f.size ?? 0), 0),
			needs: card.match(/LARQL\s+\**v([\d.]+)\s+or later/)?.[1],
			/** What it was tuned for, where the card or the name says so. */
			kind: /This is a base model/.test(card) ? "base" : /tuned for chat/.test(card) || /-it$|-instruct$|-chat-/.test(slug) ? "chat" : undefined,
			vision: files.some((f) => f.path.includes("vision.")) || undefined,
			short: registry.has(slug) || undefined,
			cpu: m?.cpu, metal: m?.metal,
			/** The card's own word, for the few with no measurement in the table. */
			metalStated: !m?.metal && /run --metal`? on Apple Silicon/.test(card) || undefined,
		};
	}));
	const rank = (f: string) => FAMILIES.findIndex(([, name]) => name === f);
	models.sort((a, b) => rank(a.family) - rank(b.family) || a.bytes - b.bytes);
	const commit = execFileSync("git", ["-C", larql, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
	writeFileSync("src/data/models.json", JSON.stringify({ synced: new Date().toISOString().slice(0, 10), commit, models }, null, "\t") + "\n");
	console.log(`${models.length} models · ${new Set(models.map((m) => m.family)).size} families · ${models.filter((m) => m.cpu).length} measured`);
}
void main();
