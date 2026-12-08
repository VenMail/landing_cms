import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import nextEnv from "@next/env";
import { getBlogArticles } from "../src/data/content/published-blog.mjs";
import { isBlogPreview, verifyCmsApprovals } from "../src/data/content/blog-release.mjs";
import { writeFeeds } from "./generate-content-feeds.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
nextEnv.loadEnvConfig(root);
const articles = await getBlogArticles();
const preview = isBlogPreview();
if (!preview) await verifyCmsApprovals(articles);
const directory = await mkdtemp(join(tmpdir(), "venmail-blog-"));
try {
  const snapshot = join(directory, "posts.json");
  await writeFile(snapshot, JSON.stringify(articles), { mode: 0o600 });
  await writeFeeds(articles, { preview });
  const next = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
  process.exitCode = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [next, "build", ...process.argv.slice(2)], {
      cwd: root,
      env: { ...process.env, VENMAIL_BLOG_SNAPSHOT: snapshot },
      stdio: "inherit",
    });
    child.once("error", reject);
    child.once("exit", (code) => resolve(code ?? 1));
  });
} finally {
  await rm(directory, { recursive: true, force: true });
}
