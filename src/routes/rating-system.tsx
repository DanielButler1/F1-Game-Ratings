import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/rating-system/page";
export const Route = createFileRoute("/rating-system")({
	component: Page,
	head: () => pageHead(metadata, "/rating-system"),
});
