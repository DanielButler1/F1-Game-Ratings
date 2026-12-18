import { createFileRoute, notFound } from "@tanstack/react-router";
import DriverPage from "@/app/drivers/[name]/page";
import {
	resolveDriverNameFromRoute,
	getDriverRouteSegment,
} from "@/lib/rankings";
import { pageHead, createPageMetadata } from "@/lib/seo";
export const Route = createFileRoute("/drivers/$name")({
	loader: ({ params }) => {
		try {
			return resolveDriverNameFromRoute(params.name);
		} catch {
			throw notFound();
		}
	},
	head: ({ loaderData: name }) =>
		name
			? pageHead(
					createPageMetadata(
						name,
						"View " +
							name +
							"'s ratings history across the Formula One game series.",
					),
					"/drivers/" + getDriverRouteSegment(name),
				)
			: {},
	component: function Detail() {
		return <DriverPage resolvedDriverName={Route.useLoaderData()} />;
	},
});
