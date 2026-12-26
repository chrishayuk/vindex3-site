"use client";

import { useState } from "react";
import { swap } from "@chrishayuk/hause/sound";
import { Choices } from "./HomePictures";

/** 64 layers, one bar each. The smaller copy is drawn to scale: height is bytes. */
export function QwenPicture({ before, after, ratio, same }: { before: string; after: string; ratio: number; same: number }) {
	const [i, setI] = useState(0);
	return (
		<div>
			<Choices label="Choose a copy" names={["Original", "Smaller copy"]} at={i} pick={(k) => { setI(k); swap(); }} />
			<svg viewBox="0 0 604 240" className="w-full h-auto mt-8" role="img" aria-label="64 layers. Every fourth one is highlighted.">
				<g style={{ transform: `scaleY(${i ? ratio : 1})`, transformOrigin: "0 230px", transition: "transform var(--motion-considered) var(--ease-hause)" }}>
					{Array.from({ length: 64 }, (_, k) => <rect key={k} x={k * 9.45} y={10} width={6} height={220} fill={k % 4 === 3 ? "var(--color-accent)" : "var(--color-mist)"} />)}
				</g>
			</svg>
			<p aria-live="polite" className="voice-system text-lg leading-relaxed mt-6 min-h-14">{i ? `${after}. Its first choice of next word was the same ${Math.floor(same * 100)} times out of 100.` : `${before}. The orange layers are the ones that look back.`}</p>
		</div>
	);
}
