import { env } from "cloudflare:workers";
import { definePlugin, type ContentPolicyEvent } from "emdash";
import { hasApproval, recordApproval, validPostSlug } from "./publication.mjs";

async function approve({ actor, collection, content, origin }: ContentPolicyEvent) {
  if (collection !== "posts") return;

  const { id, slug, data, draftRevisionId, liveRevisionId } = content as {
    id: string;
    slug: string;
    data: { title?: string; content?: unknown[] };
    draftRevisionId?: string;
    liveRevisionId?: string;
  };
  const revision = draftRevisionId ?? liveRevisionId;
  if (!validPostSlug(slug)) {
    return { cancel: true as const, reason: "Use a unique lowercase slug that isn't already a Venmail guide." };
  }
  if (!data.title?.trim() || !data.content?.length) {
    return { cancel: true as const, reason: "Add a title and article body before publishing." };
  }
  if (!revision) {
    return { cancel: true as const, reason: "Save a draft revision before publishing or scheduling." };
  }

  if (origin.source === "scheduler" && await hasApproval(env.DB, id, revision)) return;
  if (!actor || actor.role < 40) {
    return { cancel: true as const, reason: "A Venmail Editor or Admin must approve this revision." };
  }
  await recordApproval(env.DB, id, revision, actor.id);
}

export default definePlugin({
  id: "venmail-blog-policy",
  version: "1.0.0",
  capabilities: ["hooks.content-policy:register"],
  hooks: {
    "content:beforePublish": approve,
    "content:beforeSchedule": approve,
  },
});
