import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/games/page";
export const Route = createFileRoute("/games/")({
	component: Page,
	head: () => pageHead(metadata, "/games"),
});
