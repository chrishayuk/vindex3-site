import { NavShell, type NavLink } from "@chrishayuk/hause/components/NavShell";
import { ModeToggle } from "@chrishayuk/hause/components/ModeToggle";
import { SoundToggle } from "@chrishayuk/hause/components/SoundToggle";

const START = "START HERE", WORKS = "HOW IT WORKS", SMALL = "SMALLER COPIES", PROOF = "HOW WE KNOW";
const LINKS: NavLink[] = [
	{ href: "/models", label: "Models", group: START },
	{ href: "/how-it-works", label: "How it works", hide: "sm", group: WORKS },
	{ href: "/under-the-hood", label: "Under the hood", hide: "md", group: START },
	{ href: "/record", label: "Watch it think", panelOnly: true, group: START },
	{ href: "/explorer", label: "Explorer", hide: "md", group: START },
	{ href: "/ask", label: "Ask", accent: true, group: START },
	{ href: "/get-started", label: "Get started", boxed: true, group: START },
	{ href: "/why", label: "Why the file matters", panelOnly: true, group: WORKS },
	{ href: "/anatomy", label: "What's inside a model", panelOnly: true, group: WORKS },
	{ href: "/container", label: "The folder", panelOnly: true, group: WORKS },
	{ href: "/graph", label: "The map", panelOnly: true, group: WORKS },
	{ href: "/execution", label: "How it runs", panelOnly: true, group: WORKS },
	{ href: "/lifecycle", label: "What you can do", panelOnly: true, group: WORKS },
	{ href: "/bytes", label: "The older layout", panelOnly: true, group: WORKS },
	{ href: "/concepts", label: "Words explained", panelOnly: true, group: WORKS },
	{ href: "/quantization", label: "What 4-bit means", panelOnly: true, group: SMALL },
	{ href: "/representation", label: "Many copies, one model", panelOnly: true, group: SMALL },
	{ href: "/represent", label: "How small is safe?", panelOnly: true, group: SMALL },
	{ href: "/discovery", label: "What didn't work", panelOnly: true, group: SMALL },
	{ href: "/models/qwen3.8-27b", label: "One model in depth", panelOnly: true, group: SMALL },
	{ href: "/authority", label: "How it's checked", panelOnly: true, group: PROOF },
	{ href: "/ladder", label: "What passed", panelOnly: true, group: PROOF },
	{ href: "/3.0", label: "Is it finished?", panelOnly: true, group: PROOF },
	{ href: "/status", label: "What LARQL can do", panelOnly: true, group: PROOF },
	{ href: "/cite", label: "How to cite", panelOnly: true, group: PROOF },
];

export function Nav() {
	return (
		<NavShell
			brand={{ href: "/", label: "VINDEX3" }}
			links={LINKS}
			controls={
				<>
					<SoundToggle />
					<ModeToggle />
				</>
			}
		/>
	);
}
