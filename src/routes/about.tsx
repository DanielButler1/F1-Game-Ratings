import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/about/page";
export const Route = createFileRoute("/about")({
	component: Page,
	head: () => pageHead(metadata, "/about"),
});
