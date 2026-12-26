"use client";

import Link from "next/link";
import { useState } from "react";
import { tick } from "@chrishayuk/hause/sound";

export type HoodLine = { text: string; note?: { term: string; says: string; href?: string } };

/** Real output. Press a marked line to learn the word for it. */
export function HoodRun({ cmd, lines }: { cmd: string; lines: HoodLine[] }) {
	const marked = lines.flatMap((l, k) => (l.note ? [k] : []));
	const [at, setAt] = useState(marked[0]);
	const note = lines[at].note!;
	const step = (by: number) => { setAt(marked[(marked.indexOf(at) + by + marked.length) % marked.length]); tick(); };
	return (
		<div className="hood-run">
			<div className="hood-output" role="group" aria-label="Recorded output. Marked lines can be pressed." tabIndex={0}>
				<p className="hood-cmd"><span aria-hidden="true">$ </span>{cmd}</p>
				{lines.map((l, k) => l.note
					? <button type="button" key={k} aria-pressed={k === at} onClick={() => { setAt(k); tick(); }}>{l.text}</button>
					: <span key={k}>{l.text || " "}</span>)}
			</div>
			<div className="hood-note">
				<div aria-live="polite">
					<p className="voice-editorial text-3xl sm:text-4xl leading-tight">{note.term}</p>
					<p className="voice-system text-lg leading-relaxed mt-4">{note.says}</p>
				</div>
				<p className="voice-system text-base flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
					{marked.length > 1 && <>
						<button type="button" className="hood-step" onClick={() => step(-1)} aria-label="Previous marked line">←</button>
						<span className="opacity-75">{marked.indexOf(at) + 1} of {marked.length}</span>
						<button type="button" className="hood-step" onClick={() => step(1)} aria-label="Next marked line">→</button>
					</>}
					{note.href && <Link href={note.href} className="underline underline-offset-4">Definition</Link>}
				</p>
			</div>
		</div>
	);
}
