import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async ({ url }, next) => {
	const response = await next();
	if (response.headers.get("Content-Type")?.includes("text/html")
		&& (url.hostname !== "venmail.io" || url.pathname.startsWith("/_emdash/"))) {
		response.headers.set("X-Robots-Tag", "noindex");
	}
	return response;
});
