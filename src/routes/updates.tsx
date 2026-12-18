import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/updates/page";
export const Route = createFileRoute("/updates")({
	component: Page,
	head: () => pageHead(metadata, "/updates"),
});
