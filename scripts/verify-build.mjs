import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function walk(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(folder, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}

const routes = walk("app").filter((file) => path.basename(file) === "page.jsx");
const pages = new Map();
for (const route of routes) {
  const dir = path.dirname(path.relative("app", route));
  const html = fs.readFileSync(path.join("out", dir, "index.html"), "utf8");
  const key = dir === "." ? "/" : "/" + dir.split(path.sep).join("/") + "/";
  pages.set(key, html);
  assert.match(html, /<main\b/, route);
  for (const match of html.matchAll(
    /(?:src|poster)="(\/(?:images|media|fonts)\/[^"#?]+)"/g,
  )) {
    assert.ok(
      fs.existsSync(path.join("out", decodeURIComponent(match[1]))),
      route + " references " + match[1],
    );
  }
  assert.ok(
    !html.includes("/_next/image?url="),
    route + " needs an unavailable image server",
  );
}
console.log(`Verified output for ${routes.length} routes.`);

const notFound = fs.readFileSync("out/404.html", "utf8");
assert.match(notFound, /<main\b[^>]*id="main"/, "Missing 404 skip target");
pages.set("/404/", notFound);

let checkedLinks = 0;
for (const [from, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    const dest = new URL(href, "https://example.test" + from);
    if (dest.origin !== "https://example.test") continue;
    const key = dest.pathname.replace(/\/?$/, "/");
    const target = pages.get(key);
    assert.ok(
      target ||
        fs
          .statSync(path.join("out", dest.pathname), { throwIfNoEntry: false })
          ?.isFile(),
      `${from} links to missing ${href}`,
    );
    if (dest.hash && target) {
      const id = decodeURIComponent(dest.hash.slice(1));
      assert.ok(
        target.includes(`id="${id}"`),
        `${from} links to missing anchor ${href}`,
      );
    }
    checkedLinks++;
  }
}

const projects = JSON.parse(
  fs.readFileSync("content/PortfolioItems.json", "utf8"),
);
assert.ok(projects.length, "The homepage needs a featured project");
assert.equal(
  new Set(projects.map((item) => item.id)).size,
  projects.length,
  "Duplicate project ID",
);
for (const [index, project] of projects.entries()) {
  const route = `/portfolio/${project.id}/`;
  assert.ok(
    pages.get("/portfolio/").includes(`href="${route}"`),
    `Missing project link for ${project.id}`,
  );
  if (index === 0)
    assert.ok(
      pages.get("/").includes(`href="${route}"`),
      "Missing featured project",
    );
  assert.equal(new URL(project.url).protocol, "https:");
  assert.ok(
    pages.get(route)?.includes(`href="${project.url}"`),
    `Missing store link for ${project.id}`,
  );
}
console.log(
  `Checked ${checkedLinks} internal links and ${projects.length} portfolio ${projects.length === 1 ? "entry" : "entries"}.`,
);
