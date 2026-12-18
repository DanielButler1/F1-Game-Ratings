import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import Page, { metadata } from "@/app/drivers/page";
export const Route = createFileRoute("/drivers/")({
	component: Page,
	head: () => pageHead(metadata, "/drivers"),
});
