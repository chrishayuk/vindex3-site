import type { Metadata } from "next";
import { Fraunces, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@chrishayuk/hause/components/SiteFooter";
import { Analytics } from "@chrishayuk/hause/components/Analytics";
import { JsonLd } from "@chrishayuk/hause/components/JsonLd";
import { webSiteLd } from "@chrishayuk/hause/seo";
import { modeScript } from "@chrishayuk/hause/mode";
import { buildNote } from "@/data/build";
import { CURRENT, RELEASE, releaseLink } from "@/data/release";

const fraunces = Fraunces({
	variable: "--font-fraunces",
	subsets: ["latin"],
	weight: ["400", "500", "600"],
});

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://vindex3.org"),
	title: {
		default: "VINDEX3 — A Queryable AI Model Container",
		template: "%s — VINDEX3",
	},
	description:
		"The model is the database. The execution is a record. The claim can be tested. Explore VINDEX3, LARQL, Observatory and evidence-directed representation.",
	alternates: { canonical: "/" },
	icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${fraunces.variable} ${inter.variable} ${geistMono.variable}`} suppressHydrationWarning>
			<head>
				<JsonLd
					data={webSiteLd({
						name: "VINDEX3",
						url: "https://vindex3.org",
						description:
							"VINDEX3 is a model container that preserves semantic structure, physical representations, provenance and queryability alongside the weights.",
					})}
				/>
				{/* HAUSE-mode blocking script — runs before paint so the page
				    never flashes the wrong environment. Dark is the default;
				    the stored preference opts a viewer back into light. */}
				<script
					// eslint-disable-next-line react/no-danger
					dangerouslySetInnerHTML={{
						__html: modeScript("dark"),
					}}
				/>
			</head>
			<body className="antialiased">
				<Analytics id="G-YTRGXVYVLH" />
				<Nav />
				{children}
				<SiteFooter
					brand="VINDEX3"
					tagline="The model is the database. The execution is a record. The claim can be tested."
					note={`VINDEX3 · 3.0 CANDIDATE · GRAPH SCHEMA ${RELEASE.spec.graphSchema} · ${CURRENT.label.toLowerCase()} ${CURRENT.commit.slice(0, 8)} · reviewed ${CURRENT.reviewed}${buildNote()} · every metric on this site names its model, hardware and date, and answers to the Record.`}
					groups={[
						{
							label: "START HERE",
							links: [
								{ href: "/how-it-works", label: "How it works" },
								{ href: "/why", label: "Why the file matters" },
								{ href: "/anatomy", label: "What’s inside a model" },
								{ href: "/quantization", label: "What 4-bit means" },
								{ href: "/discovery", label: "What didn’t work" },
							],
						},
						{
							label: "HOW IT WORKS",
							links: [
								{ href: "/container", label: "The folder" },
								{ href: "/graph", label: "The map" },
								{ href: "/bytes", label: "The older layout" },
								{ href: "/execution", label: "How it runs" },
								{ href: "/representation", label: "Many copies, one model" },
								{ href: "/authority", label: "How it’s checked" },
							],
						},
						{
							label: "ASK & EXPLORE",
							links: [
								{ href: "/models", label: "Models you can run" },
								{ href: "/ask", label: "Ask VINDEX3" },
								{ href: "/explorer", label: "Look inside a model" },
								{ href: "/concepts", label: "Words explained" },
								{ href: "/get-started", label: "Get started" },
							],
						},
						{
							label: "HOW WE KNOW",
							links: [
								{ href: "/status", label: "What LARQL can do" },
								{ href: "/record", label: "Watch a model think" },
								{ href: "/ladder", label: "What passed" },
								{ href: "/3.0", label: "Is it finished?" },
								{ href: "/cite", label: "How to cite" },
								{ href: "https://github.com/chrishayuk/larql/blob/main/docs/vindex3-format.md", label: "The spec document", external: true },
								{ href: "https://github.com/chrishayuk/larql/tree/main/crates/vindex-cli", label: "The CLI source", external: true },
								releaseLink(),
							],
						},
					]}
				/>
				<footer className="hause-grid py-16 mt-20 border-t" style={{ borderColor: "var(--color-mist)" }}>
					<div className="col-span-12 flex flex-wrap items-baseline justify-between gap-4">
						<p className="voice-evidence text-xs opacity-50">VINDEX3 · SPEC / 2026</p>
						<p className="voice-evidence text-xs opacity-50 flex gap-6">
							<a href="https://hause.design" className="hover:opacity-100">
								SET IN HAUSE →
							</a>
							<a href="https://chrishayuk.com" className="hover:opacity-100">
								CHRISHAYUK →
							</a>
						</p>
					</div>
				</footer>
			</body>
		</html>
	);
}
