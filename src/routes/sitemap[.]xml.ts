import { createFileRoute } from "@tanstack/react-router";
import sitemap from "@/app/sitemap";
export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: () =>
				new Response(
					'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
						sitemap()
							.map(
								({ url, priority, changeFrequency }) =>
									"<url><loc>" +
									url.replaceAll("&", "&amp;") +
									"</loc><priority>" +
									priority +
									"</priority><changefreq>" +
									changeFrequency +
									"</changefreq></url>",
							)
							.join("") +
						"</urlset>",
					{ headers: { "content-type": "application/xml" } },
				),
		},
	},
});
