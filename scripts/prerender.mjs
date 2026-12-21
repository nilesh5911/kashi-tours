import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROUTES = [
  "/",
  "/varanasi-tour-packages",
  "/varanasi-taxi-service",
  "/vedic-puja-seva",
  "/cost-estimator",
  "/contact",
  "/404",
];

const distDir = path.resolve("dist");
const serverDir = path.resolve("dist-server");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

const serverEntryUrl = pathToFileURL(path.join(serverDir, "entry-server.js")).href;
const { render } = await import(serverEntryUrl);

for (const route of ROUTES) {
  const { html, helmet } = render(route);

  let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  if (helmet) {
    const helmetHead = [
      helmet.title?.toString() ?? "",
      helmet.meta?.toString() ?? "",
      helmet.link?.toString() ?? "",
      helmet.script?.toString() ?? "",
    ]
      .filter(Boolean)
      .join("\n  ");

    // Remove static fallback title and description so per-route Helmet tags are authoritative
    pageHtml = pageHtml
      .replace(/<title>[\s\S]*?<\/title>/i, "")
      .replace(/<meta\s+name="description"[^>]*>/i, "")
      .replace("</head>", `  ${helmetHead}\n</head>`);
  }

  if (route === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), pageHtml, "utf-8");
  } else if (route === "/404") {
    fs.writeFileSync(path.join(distDir, "404.html"), pageHtml, "utf-8");
  } else {
    const routeDir = path.join(distDir, route.slice(1));
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, "index.html"), pageHtml, "utf-8");
  }
}

fs.rmSync(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length} routes into dist/`);
