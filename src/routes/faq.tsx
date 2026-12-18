import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/faq/page";
export const Route = createFileRoute("/faq")({
	component: Page,
	head: () => pageHead(metadata, "/faq"),
});
