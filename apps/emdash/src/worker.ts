import { EmDashWorker, EmDashRoom, EmDashRoomSite, PluginBridge } from "@emdash-cms/cloudflare/worker";
import landing, { addLandingAttribution } from "../../../worker.js";
import { isLegacyGuide } from "./blog/publication.mjs";
import { createRequestHandler } from "./routing.mjs";

export { EmDashRoom, EmDashRoomSite, PluginBridge };

export default class extends EmDashWorker {
	override fetch(request: Request) {
		const { ASSETS } = this.env;
		const handle = createRequestHandler({
			cms: async (request: Request) => {
        const response = await super.fetch(request);
        const path = new URL(request.url).pathname;
        return path === "/blog" || path.startsWith("/blog/")
          ? addLandingAttribution(response, request.method)
          : response;
      },
			isLegacyGuide,
			landing: (request: Request) => landing.fetch(request, {
				BUCKET: { async get(key: string) {
					const url = new URL(request.url);
					url.pathname = "/" + key;
					url.search = "";
					const response = await ASSETS.fetch(new Request(url));
					return response.ok ? { body: response.body } : null;
				} },
			}),
		});
		return handle(request);
	}
}
