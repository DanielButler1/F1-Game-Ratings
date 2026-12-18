import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/compare/page";
export const Route = createFileRoute("/compare")({
	component: Page,
	head: () => pageHead(metadata, "/compare"),
});
