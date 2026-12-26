"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The specification detail: always in the page, folded until asked for. A link to anything inside opens it. */
export function FullDetail({ children, label = "The full detail, for programmers" }: { children: ReactNode; label?: string }) {
	const ref = useRef<HTMLDetailsElement>(null);
	useEffect(() => {
		const open = () => {
			const id = decodeURIComponent(location.hash.slice(1));
			const target = id ? document.getElementById(id) : null;
			if (!target || !ref.current?.contains(target)) return;
			ref.current.open = true;
			requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
		};
		open();
		addEventListener("hashchange", open);
		return () => removeEventListener("hashchange", open);
	}, []);
	return (
		<details ref={ref} className="full-detail border-t" style={{ borderColor: "var(--color-mist)" }}>
			<summary className="hause-grid cursor-pointer py-8"><span className="col-span-12 voice-system text-lg opacity-85">{label}</span></summary>
			{children}
		</details>
	);
}
