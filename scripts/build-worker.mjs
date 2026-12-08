import { spawn } from "node:child_process";
import { constants } from "node:fs";
import { copyFile, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isLegacyGuide, legacyGuides } from "../apps/emdash/src/blog/publication.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const app = join(root, "apps/emdash");
const destination = join(app, "dist/client");
const args = process.argv.slice(2);
const action = args[0];
const production = action === "--production";
const deployment = production || action === "--staging";
const dryRun = action === "--dry-run" || args.slice(1).includes("--dry-run");
const local = action === "--preview";
const expectedName = production ? "venmail-worker" : "venmail-worker-staging";
if (action && !local && !deployment && action !== "--dry-run") {
  throw new Error(`Unknown Worker build option: ${action}`);
}

const workerEnv = { ...process.env, CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: "false", CLOUDFLARE_ENV: "" };

function run(command, args, { cwd = root, env = process.env } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, env, stdio: "inherit" });
    child.once("error", reject);
    child.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`${command} ${args.join(" ")} exited with ${code}`)));
  });
}

function keepAsset(path) {
  if (["sitemap.xml", "rss.xml", "blog/llms.txt", "blog/routes.json", "blog.html"].includes(path)) return false;
  if (path.startsWith("blog/") && path.endsWith(".html")) {
    return isLegacyGuide(path.slice("blog/".length, -".html".length));
  }
  const data = /^_next\/data\/[^/]+\/blog(?:\/(.*))?\.json$/.exec(path);
  return !data || isLegacyGuide(data[1]);
}

async function copyLandingAssets() {
  const out = join(root, "out");
  const files = await readdir(out, { recursive: true, withFileTypes: true });
  for (const file of files) {
    if (!file.isFile()) continue;
    const relative = join(file.parentPath, file.name).slice(out.length + 1);
    if (!keepAsset(relative)) continue;
    const from = join(out, relative);
    const to = join(destination, relative);
    if ((await stat(from)).size > 25 * 1024 * 1024) throw new Error(`Cloudflare asset exceeds 25 MiB: ${relative}`);
    await mkdir(dirname(to), { recursive: true });
    await copyFile(from, to, constants.COPYFILE_EXCL);
  }
  await mkdir(join(destination, "blog"), { recursive: true });
  await writeFile(join(destination, "blog/routes.json"), JSON.stringify(
    legacyGuides.map(({ slug }) => `/blog/${slug}`),
  ), { flag: "wx" });
}

if (deployment && process.env.WRANGLER_CI_OVERRIDE_NAME && process.env.WRANGLER_CI_OVERRIDE_NAME !== expectedName) {
  throw new Error(`This command deploys ${expectedName}. Check the Worker connected to this branch.`);
}

if (production && !dryRun) await run(process.execPath, ["scripts/verify-pricing-catalog.mjs"]);
await run(process.execPath, ["scripts/validate-content.mjs"]);
await Promise.all([
  run(process.execPath, ["scripts/build-site.mjs", "--worker-assets"]),
  run("npm", ["run", "build", ...(local ? ["--", "--mode", "worker-preview"] : [])], {
    cwd: app,
    env: { ...workerEnv, CLOUDFLARE_ENV: production ? "" : "staging" },
  }),
]);
await copyLandingAssets();
const styles = join(destination, "_venmail/landing-blog.css");
await mkdir(dirname(styles), { recursive: true });
await run(join(root, "node_modules/.bin/tailwindcss"), [
  "-i", "src/styles/globals.css", "-o", styles, "--minify",
]);

const configPath = join(app, "dist/server/wrangler.json");
const config = JSON.parse(await readFile(configPath, "utf8"));
if (config.name !== expectedName) throw new Error(`Expected ${expectedName}, got ${config.name}`);
config.assets = {
  ...config.assets,
  html_handling: "none",
  not_found_handling: "none",
  run_worker_first: ["/*", "!/_next/static/*", "!/_astro/*"],
};
await writeFile(configPath, JSON.stringify(config, null, 2) + "\n");

const wrangler = join(app, "node_modules/.bin/wrangler");
if (deployment || action === "--dry-run") {
  await run(wrangler, ["deploy", "--config", configPath, ...(deployment ? [] : ["--dry-run"]), ...args.slice(1)], { cwd: app, env: workerEnv });
}
if (local) {
  await run(wrangler, ["dev", "--config", configPath, "--local", "--ip", "127.0.0.1", "--port", "8788", ...args.slice(1)], { cwd: app, env: workerEnv });
}
