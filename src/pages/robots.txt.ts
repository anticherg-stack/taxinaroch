import type { APIRoute } from "astro";

const baseURL = "https://narochtaxi.by";

export const GET: APIRoute = () => {
	const robots = `User-agent: *
Allow: /

Sitemap: ${baseURL}/sitemap.xml
`;

	return new Response(robots, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
