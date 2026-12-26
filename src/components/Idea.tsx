import Link from "next/link";
import type { ReactNode } from "react";

const LINE = { borderColor: "var(--color-mist)" };
export const SOLID = { background: "var(--color-accent)", color: "var(--on-accent)" };

/** One idea, one picture. Anything longer belongs on another page. */
export function Idea({ title, text, more, children, actions, first = false, id }: { title: string; text: ReactNode; more?: [href: string, label: string]; children: ReactNode; actions?: ReactNode; first?: boolean; id?: string }) {
	const H = first ? "h1" : "h2";
	return (
		<section id={id} className={`hause-grid items-center gap-y-10 scroll-mt-8 ${first ? "pt-8 pb-20 sm:pt-16 sm:pb-28" : "py-20 sm:py-28 border-t"}`} style={LINE}>
			<div className="col-span-12 lg:col-span-5">
				<H className={`voice-editorial leading-[1] ${first ? "text-5xl sm:text-7xl" : "text-4xl sm:text-6xl"}`}>{title}</H>
				<div className="voice-system text-lg sm:text-xl leading-relaxed opacity-85 mt-6 max-w-md">{text}</div>
				{actions && <div className="flex flex-wrap gap-3 mt-8">{actions}</div>}
				{more && <Link href={more[0]} className="voice-system text-base inline-block border-b pb-1 mt-6" style={{ borderColor: "var(--color-accent)" }}>{more[1]} →</Link>}
			</div>
			<div className="col-span-12 lg:col-start-7 lg:col-span-6 min-w-0 mt-10 lg:mt-0">{children}</div>
		</section>
	);
}
