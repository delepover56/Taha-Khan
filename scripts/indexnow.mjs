import { INDEXABLE_ROUTES, SITE, absoluteUrl } from "../src/seo/siteMetadata.js";

// Tells Bing and other IndexNow search engines that the pages changed.
// Run it by hand after a deploy is live: npm run indexnow
const KEY = "50eb960ad9e1576c976310cd3ae8010f"; // Public by design: it has to match /public/<key>.txt

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE.origin).host,
    key: KEY,
    keyLocation: absoluteUrl(`/${KEY}.txt`),
    urlList: INDEXABLE_ROUTES.map(absoluteUrl),
  }),
});

console.log(response.ok ? `Sent ${INDEXABLE_ROUTES.length} pages.` : `Failed: HTTP ${response.status}`);
process.exitCode = response.ok ? 0 : 1;
