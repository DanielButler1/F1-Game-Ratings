import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/teams/page";
export const Route = createFileRoute("/teams")({
	component: Page,
	head: () => pageHead(metadata, "/teams"),
});
