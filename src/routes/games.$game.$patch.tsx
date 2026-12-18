import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import GamePage from "@/app/games/[game]/[patch]/page";
import {
	resolveGameNameFromRoute,
	getGameRouteSegment,
	getGameVersions,
	getVersionLabel,
} from "@/lib/rankings";
import { pageHead, createPageMetadata } from "@/lib/seo";
export const Route = createFileRoute("/games/$game/$patch")({
	loader: ({ params }) => {
		let gameName: string;
		try {
			gameName = resolveGameNameFromRoute(params.game);
		} catch {
			throw notFound();
		}
		const game = getGameRouteSegment(gameName);
		if (!getGameVersions(gameName).includes(params.patch)) throw notFound();
		if (params.game !== game)
			throw redirect({
				to: "/games/$game/$patch",
				params: { game, patch: params.patch },
			});
		return { gameName, patch: params.patch };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const { gameName, patch } = loaderData;
		const version = getVersionLabel(gameName, patch);
		return pageHead(
			createPageMetadata(
				gameName + " - " + version,
				"View driver ratings for " + gameName + " " + version + ".",
			),
			"/games/" +
				getGameRouteSegment(gameName) +
				"/" +
				encodeURIComponent(patch),
		);
	},
	component: function Detail() {
		return <GamePage {...Route.useLoaderData()} />;
	},
});
