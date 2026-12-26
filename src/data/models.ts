import data from "./models.json";

/** The hosted models. `npm run sync:models` writes models.json; nothing here is typed by hand. */
export type Measured = { state: "within" | "over"; error: number } | { state: "refused" };
export type Model = {
	slug: string; family: string; maker: string; source: string; revision: string; license?: string; published: string; bytes: number;
	needs?: string; kind?: "base" | "chat"; vision?: boolean; short?: boolean; cpu?: Measured; metal?: Measured; metalStated?: boolean;
};
export const MODELS = data.models as Model[];
export const SYNCED = data.synced;
export const MODELS_COMMIT = data.commit;
export const FAMILIES = [...new Set(MODELS.map((m) => m.family))];
export const HUB = "https://huggingface.co/larql";

export function size(bytes: number): string {
	const [n, unit] = bytes >= 1e9 ? [bytes / 1e9, "GB"] : bytes >= 1e6 ? [bytes / 1e6, "MB"] : [bytes / 1e3, "KB"];
	return `${n >= 10 ? Math.round(n) : n.toFixed(1)} ${unit}`;
}
/** A Mac GPU answer counts only when it was measured, or when the model's own card says it runs. */
export const onMac = (m: Model) => !!m.metalStated || (!!m.metal && m.metal.state !== "refused");
export const command = (m: Model) => `larql run hf://larql/${m.slug} "${m.kind === "chat" ? "What is the capital of France?" : "The capital of France is"}"`;
