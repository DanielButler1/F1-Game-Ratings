import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/page";
export const Route = createFileRoute("/")({
	component: Page,
	head: () => pageHead(metadata, "/"),
});
