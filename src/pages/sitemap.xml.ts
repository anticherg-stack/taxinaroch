import type { APIRoute } from "astro";
import { routePages } from "../data/routePages";

const baseURL = "https://narochtaxi.by";

export const GET: APIRoute = () => {
	const staticRoutes = [
		"/",
		"/sanatorii",
		"/prigorod",
	];

	const routeURLs = routePages.map((page) => `/${page.slug}`);

	const routes = [
		...staticRoutes,
		...routeURLs,
	];

	const uniqueRoutes = [...new Set(routes)];

	const urls = uniqueRoutes
		.map(
			(path) => `
	<url>
		<loc>${baseURL}${path}</loc>
	</url>`
		)
		.join("");

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
	xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
>
${urls}
</urlset>`;

	return new Response(sitemap.trim(), {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
