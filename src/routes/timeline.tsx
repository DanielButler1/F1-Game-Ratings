import { createFileRoute } from "@tanstack/react-router";
import { pageHead, createPageMetadata, siteDescription } from "@/lib/seo";
import Page from "@/app/timeline/page";
export const Route = createFileRoute("/timeline")({
	component: Page,
	head: ({ match }) => {
		const driver = (match.search as { driver?: string }).driver;
		return pageHead(
			createPageMetadata(
				driver ? driver + " Timeline" : "Timeline",
				siteDescription,
			),
			"/timeline",
		);
	},
});
