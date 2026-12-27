import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const home = "https://samar-asiri-portfolio.vercel.app/";
const template = readFileSync("dist/index.html", "utf8");
const pages = [
  {
    path: "/",
    lang: "ar",
    dir: "rtl",
    name: "سمر عامر عسيري",
    title: "سمر عامر عسيري | Samar Asiri - مهندسة برمجيات ومصممة مواقع",
    description: "الموقع الشخصي لسمر عامر عسيري (Samar Asiri)، مهندسة برمجيات ومطورة ويب Full-Stack في مكة المكرمة. تعرّف على مشاريعها وخبراتها وشهاداتها وطرق التواصل.",
  },
  {
    path: "/en",
    lang: "en",
    dir: "ltr",
    name: "Samar Amer Asiri",
    title: "Samar Asiri | سمر عسيري - Software Engineer & Web Designer",
    description: "Official website of Samar Amer Asiri (سمر عامر عسيري), a software engineer and full-stack web developer in Makkah, Saudi Arabia. See her projects, experience and contact details.",
  },
];

function metadata({ path, lang, name, title, description }) {
  const url = new URL(path, home).href;
  const image = home + "og-image.png";
  const website = { "@id": home + "#website" };
  const person = { "@id": home + "#person" };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", ...website, url: home,
        name: "Samar Asiri Portfolio", inLanguage: ["ar", "en"],
      },
      {
        "@type": "ProfilePage", "@id": url + "#profile", url,
        name: title, description, inLanguage: lang, isPartOf: website, mainEntity: person,
      },
      {
        "@type": "Person", ...person, url: home, name,
        alternateName: ["سمر عامر عسيري", "سمر عسيري", "Samar Amer Asiri", "Samar Asiri"]
          .filter((alias) => alias !== name),
        jobTitle: "Software Engineer",
        address: { "@type": "PostalAddress", addressLocality: "Makkah", addressCountry: "SA" },
        sameAs: ["https://www.linkedin.com/in/samaramerasiri", "https://github.com/samar12325"],
      },
    ],
  };

  const escapedTitle = title.replaceAll("&", "&amp;");
  return `<title>${escapedTitle}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="ar" href="${home}" />
    <link rel="alternate" hreflang="en" href="${home}en" />
    <link rel="alternate" hreflang="x-default" href="${home}" />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="Samar Asiri Portfolio" />
    <meta property="og:locale" content="${lang}_SA" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapedTitle}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapedTitle}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapedTitle}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

for (const page of pages) {
  const content = render(page.path);
  const html = template
    .replace('lang="ar" dir="rtl"', `lang="${page.lang}" dir="${page.dir}"`)
    .replace("<title>Samar Asiri</title>", () => metadata(page))
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);

  if (!html.includes(`>${page.name}</h1>`) || !html.includes('type="application/ld+json"')) {
    throw new Error(`Missing rendered name or metadata on ${page.path}`);
  }
  const directory = "dist" + page.path;
  mkdirSync(directory, { recursive: true });
  writeFileSync(directory + "/index.html", html);
}
