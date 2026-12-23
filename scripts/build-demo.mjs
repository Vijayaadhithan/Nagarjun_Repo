import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL("../", import.meta.url));
const demo = join(root, ".demo");
mkdirSync(demo, { recursive: true });
const stage = mkdtempSync(join(demo, "stage-"));

// Only the static catalogue and the client-side enquiry draft belong in the demo.
// Build separately so local Next.js servers and the production mail route stay intact.
try {
  for (const entry of [
    "app",
    "components",
    "lib",
    "public",
    "tsconfig.json",
    "package.json",
  ]) {
    cpSync(join(root, entry), join(stage, entry), {
      recursive: true,
      filter: (path) =>
        !basename(path).startsWith(".") &&
        !["api", "sitemap.ts", "robots.ts"].includes(basename(path)),
    });
  }
  writeFileSync(
    join(stage, "next.config.mjs"),
    "export default {output:'export',trailingSlash:true};\n",
  );
  const files = {
    "robots.txt": "User-agent: *\nAllow: /\n",
    _headers:
      "/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n  Referrer-Policy: strict-origin-when-cross-origin\n",
    _redirects:
      "/category/nagarjun/ /blog/ 301\n/category/nagarjun /blog/ 301\n",
  };
  for (const [name, content] of Object.entries(files))
    writeFileSync(join(stage, "public", name), content);
  execFileSync(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "build", "--webpack"],
    {
      cwd: stage,
      stdio: "inherit",
      env: {
        ...process.env,
        NEXT_TELEMETRY_DISABLED: "1",
        DEMO_BUILD: "1",
        SMTP_HOST: "",
        WHATSAPP_NUMBER: "",
      },
    },
  );
  const out = join(stage, "out");
  const { services, articles } = require("../lib/business.json");
  const routes = [
    "",
    "about-us",
    "services",
    "projects",
    "blog",
    "contact-us",
    ...[...services, ...articles].map((item) =>
      new URL(item.url).pathname.slice(1),
    ),
  ];
  const pages = ["", "ta"].flatMap((language) =>
    routes.map((route) => join(language, route, "index.html")),
  );
  assert.equal(new Set(pages).size, 30, "Expected 15 pages in each language");
  for (const file of pages) {
    const text = readFileSync(join(out, file), "utf8");
    assert.ok(
      text.includes('name="robots" content="noindex, nofollow"'),
      "Missing noindex on " + file,
    );
    assert.ok(
      text.includes('rel="canonical" href="https://nagarjun.querix.co/'),
      "Missing demo canonical on " + file,
    );
  }
  assert.ok(
    readFileSync(join(out, "contact-us/index.html"), "utf8").includes(
      "Prepare enquiry",
    ),
  );
  assert.ok(
    !existsSync(join(out, "api")) && !existsSync(join(out, "sitemap.xml")),
  );
  for (const file of Object.keys(files)) assert.ok(existsSync(join(out, file)));
  const dest = join(demo, "out");
  if (existsSync(dest)) renameSync(dest, join(stage, "previous"));
  renameSync(out, dest);
  console.log(
    "Verified 30 demo pages, noindex metadata, draft-only contact and Cloudflare configuration.",
  );
} finally {
  rmSync(stage, { recursive: true, force: true });
}
