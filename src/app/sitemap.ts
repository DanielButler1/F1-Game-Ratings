import {
	getAllGames,
	getAllDrivers,
	getGameRouteSegment,
	getDriverRouteSegment,
} from "@/lib/rankings";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap() {
	const baseUrl = getSiteUrl();

	// Static routes
	const staticRoutes = [
		"/",
		"/about",
		"/compare",
		"/drivers",
		"/faq",
		"/games",
		"/rating-system",
		"/teams",
		"/timeline",
		"/updates",
	];

	// Create static route items
	const staticItems = staticRoutes.map((route) => ({
		url: `${baseUrl}${route}`,
		changeFrequency: route === "/" ? ("daily" as const) : ("weekly" as const),
		priority: route === "/" ? 1.0 : 0.8,
	}));

	// Dynamic driver pages
	const driverNames = getAllDrivers();
	const driverItems = driverNames.map((name) => ({
		url: `${baseUrl}/drivers/${getDriverRouteSegment(name)}`,
		changeFrequency: "weekly" as const,
		priority: 0.7,
	}));

	// Dynamic game/patch pages
	const games = getAllGames();
	const gamePatchItems = games.flatMap((game) =>
		game.versions.map((patch) => ({
			url: `${baseUrl}/games/${getGameRouteSegment(game.gameName)}/${encodeURIComponent(
				patch,
			)}`,
			changeFrequency: "weekly" as const,
			priority: 0.7,
		})),
	);

	return [...staticItems, ...driverItems, ...gamePatchItems];
}
