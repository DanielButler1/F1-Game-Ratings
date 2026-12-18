export const siteName = "F1 Driver Ratings Tracker";
export const siteDescription =
	"Track and visualise Formula One game driver ratings from F1 2020 through the F1 26 Season Pack.";

export function getSiteUrl() {
	return import.meta.env.VITE_WEBSITE_URL || "https://f1ratings.phaseo.app";
}
export function createPageMetadata(title: string, description: string) {
	return { title: title + " | " + siteName, description };
}
export function pageHead(
	{ title, description }: ReturnType<typeof createPageMetadata>,
	path: string,
) {
	const url = getSiteUrl() + path;
	const image =
		getSiteUrl() + "/og" + (path === "/" ? "/index" : path) + ".png";
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:site_name", content: siteName },
			{ property: "og:type", content: "website" },
			{ property: "og:locale", content: "en_GB" },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
			{ property: "og:image", content: image },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:image", content: image },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
		],
		links: [{ rel: "canonical", href: url }],
	};
}
