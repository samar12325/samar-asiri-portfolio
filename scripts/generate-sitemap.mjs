import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const lastmod = execFileSync("git", ["log", "-1", "--format=%cs"], { encoding: "utf8" }).trim();
const urls = ["/", "/en"].map((path) => `  <url>
    <loc>https://samar-asiri-portfolio.vercel.app${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`);

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);
