import {mkdir, readFile, writeFile} from "node:fs/promises";
import {resolve, dirname} from "node:path";
import {ReactElement, StrictMode} from "react";
import {renderToString} from "react-dom/server";
import App from "../src/App";
import LocalSeoGoogleMapsPage from "../src/pages/LocalSeoGoogleMapsPage";
import WebsiteUmkmPage from "../src/pages/WebsiteUmkmPage";
import {DigitalAdvertisingPage, GrowthAutomationPage} from "../src/pages/GrowthServicesPages";
import RestaurantGoogleAdsArticlePage, {restaurantGoogleAdsArticleMetadata} from "../src/pages/RestaurantGoogleAdsArticlePage";
import InsightIndexPage from "../src/pages/InsightIndexPage";
import {localSeoGoogleMapsMetadata, websiteUmkmMetadata, digitalAdvertisingMetadata, growthAutomationMetadata} from "../src/pages/pageMetadata";

const distPath = resolve(process.cwd(), "dist");
const homepagePath = resolve(distPath, "index.html");
const template = await readFile(homepagePath, "utf8");
if (!template.includes("<!--app-html-->")) {
  throw new Error("Prerender placeholder <!--app-html--> was not found in dist/index.html");
}

const render = (element: ReactElement) =>
  renderToString(<StrictMode>{element}</StrictMode>);

const homepageHtml = render(<App />);
await writeFile(homepagePath, template.replace("<!--app-html-->", homepageHtml), "utf8");
console.log(`Prerendered KetemuTerus homepage (${homepageHtml.length.toLocaleString("en-US")} HTML characters).`);

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function replaceJsonLd(html: string, jsonLd: object) {
  const startTag = '<script type="application/ld+json">';
  const start = html.indexOf(startTag);
  if (start === -1) throw new Error("JSON-LD script tag was not found in the HTML template.");
  const end = html.indexOf("</script>", start);
  if (end === -1) throw new Error("JSON-LD script closing tag was not found in the HTML template.");
  return html.slice(0, start) + startTag + JSON.stringify(jsonLd) + html.slice(end + "</script>".length);
}

type PageMetadata = typeof localSeoGoogleMapsMetadata | typeof websiteUmkmMetadata | typeof digitalAdvertisingMetadata | typeof growthAutomationMetadata;

function renderRouteDocument(source: string, appHtml: string, metadata: PageMetadata) {
  const {title, description, url, pageName, serviceName, serviceType} = metadata;
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.ketemuterus.biz.id/#organization",
        name: "KetemuTerus",
        url: "https://www.ketemuterus.biz.id/",
        description: "Mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia.",
        areaServed: {"@type": "Country", name: "Indonesia"},
        sameAs: [
          "https://www.instagram.com/ketemuterus.biz.id/",
          "https://www.tiktok.com/@ketemuterus.biz.id",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ketemuterus.biz.id/#website",
        url: "https://www.ketemuterus.biz.id/",
        name: "KetemuTerus",
        inLanguage: "id-ID",
        publisher: {"@id": "https://www.ketemuterus.biz.id/#organization"},
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: pageName,
        description,
        inLanguage: "id-ID",
        isPartOf: {"@id": "https://www.ketemuterus.biz.id/#website"},
        about: {"@id": "https://www.ketemuterus.biz.id/#organization"},
        mainEntity: {"@id": `${url}#service`},
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: serviceName,
        serviceType,
        description,
        provider: {"@id": "https://www.ketemuterus.biz.id/#organization"},
        areaServed: {"@type": "Country", name: "Indonesia"},
        url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {"@type": "ListItem", position: 1, name: "Beranda", item: "https://www.ketemuterus.biz.id/"},
          {"@type": "ListItem", position: 2, name: "Layanan", item: "https://www.ketemuterus.biz.id/#services"},
          {"@type": "ListItem", position: 3, name: pageName, item: url},
        ],
      },
    ],
  };

  let html = source.replace("<!--app-html-->", appHtml);
  html = html.replace("<title>KetemuTerus — Local Business Growth Partner</title>", `<title>${safeTitle}</title>`);
  html = html.replace('content="KetemuTerus adalah mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia. Tingkatkan visibilitas Google Search dan Maps, website, Google Ads, Meta Ads, serta otomasi pemasaran."', `content="${safeDescription}"`);
  html = html.replace('<link rel="canonical" href="https://www.ketemuterus.biz.id/" />', `<link rel="canonical" href="${url}" />`);
  html = html.replace('<meta property="og:url" content="https://www.ketemuterus.biz.id/" />', `<meta property="og:url" content="${url}" />`);
  html = html.replace('<meta property="og:title" content="KetemuTerus — Local Business Growth Partner" />', `<meta property="og:title" content="${safeTitle}" />`);
  html = html.replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="article" />');
  html = html.replace('<meta name="twitter:title" content="KetemuTerus — Local Business Growth Partner" />', `<meta name="twitter:title" content="${safeTitle}" />`);
  html = html.replace('content="Partner pertumbuhan digital untuk UMKM dan bisnis lokal. Bangun visibilitas, kepercayaan, dan pertumbuhan dengan strategi yang sesuai kebutuhan bisnis."', `content="${safeDescription}"`);
  html = html.replace('content="Mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia."', `content="${safeDescription}"`);
  html = replaceJsonLd(html, structuredData);
  return html;
}


function renderArticleRouteDocument(source: string, appHtml: string) {
  const metadata = restaurantGoogleAdsArticleMetadata;
  const safeTitle = escapeHtml(metadata.title);
  const safeDescription = escapeHtml(metadata.description);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.ketemuterus.biz.id/#organization",
        name: "KetemuTerus",
        url: "https://www.ketemuterus.biz.id/"
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ketemuterus.biz.id/#website",
        url: "https://www.ketemuterus.biz.id/",
        name: "KetemuTerus",
        inLanguage: "id-ID",
        publisher: {"@id": "https://www.ketemuterus.biz.id/#organization"}
      },
      {
        "@type": "WebPage",
        "@id": `${metadata.url}#webpage`,
        url: metadata.url,
        name: metadata.headline,
        description: metadata.description,
        inLanguage: "id-ID",
        isPartOf: {"@id": "https://www.ketemuterus.biz.id/#website"},
        mainEntity: {"@id": `${metadata.url}#article`}
      },
      {
        "@type": "Article",
        "@id": `${metadata.url}#article`,
        headline: metadata.headline,
        description: metadata.description,
        mainEntityOfPage: {"@id": `${metadata.url}#webpage`},
        author: {"@id": "https://www.ketemuterus.biz.id/#organization"},
        publisher: {"@id": "https://www.ketemuterus.biz.id/#organization"},
        datePublished: metadata.date,
        dateModified: metadata.date,
        inLanguage: "id-ID"
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {"@type": "ListItem", position: 1, name: "Beranda", item: "https://www.ketemuterus.biz.id/"},
          {"@type": "ListItem", position: 2, name: "Insight", item: "https://www.ketemuterus.biz.id/insight/"},
          {"@type": "ListItem", position: 3, name: metadata.headline, item: metadata.url}
        ]
      }
    ]
  };
  let html = source.replace("<!--app-html-->", appHtml);
  html = html.replace("<title>KetemuTerus — Local Business Growth Partner</title>", `<title>${safeTitle}</title>`);
  html = html.replace('content="KetemuTerus adalah mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia. Tingkatkan visibilitas Google Search dan Maps, website, Google Ads, Meta Ads, serta otomasi pemasaran."', `content="${safeDescription}"`);
  html = html.replace('<link rel="canonical" href="https://www.ketemuterus.biz.id/" />', `<link rel="canonical" href="${metadata.url}" />`);
  html = html.replace('<meta property="og:url" content="https://www.ketemuterus.biz.id/" />', `<meta property="og:url" content="${metadata.url}" />`);
  html = html.replace('<meta property="og:title" content="KetemuTerus — Local Business Growth Partner" />', `<meta property="og:title" content="${safeTitle}" />`);
  html = html.replace('<meta name="twitter:title" content="KetemuTerus — Local Business Growth Partner" />', `<meta name="twitter:title" content="${safeTitle}" />`);
  html = html.replace('content="Partner pertumbuhan digital untuk UMKM dan bisnis lokal. Bangun visibilitas, kepercayaan, dan pertumbuhan dengan strategi yang sesuai kebutuhan bisnis."', `content="${safeDescription}"`);
  html = html.replace('content="Mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia."', `content="${safeDescription}"`);
  html = replaceJsonLd(html, structuredData);
  return html;
}

const routes = [
  {metadata: localSeoGoogleMapsMetadata, element: <LocalSeoGoogleMapsPage />},
  {metadata: websiteUmkmMetadata, element: <WebsiteUmkmPage />},
  {metadata: digitalAdvertisingMetadata, element: <DigitalAdvertisingPage />},
  {metadata: growthAutomationMetadata, element: <GrowthAutomationPage />},
];

for (const route of routes) {
  const routeHtml = renderRouteDocument(template, render(route.element), route.metadata);
  const routeOutput = resolve(distPath, route.metadata.path.replace(/^\/+/, ""), "index.html");
  await mkdir(dirname(routeOutput), {recursive: true});
  await writeFile(routeOutput, routeHtml, "utf8");
  console.log(`Prerendered ${route.metadata.path} (${routeHtml.length.toLocaleString("en-US")} HTML characters).`);
}

const insightIndexHtml = render(<InsightIndexPage />);
const insightIndexOutput = resolve(distPath, "insight", "index.html");
await mkdir(dirname(insightIndexOutput), {recursive: true});
const insightIndexTitle = "Insight KetemuTerus — Panduan Pemasaran untuk UMKM";
const insightIndexDescription = "Insight praktis tentang pemasaran digital, Google Ads, Local SEO, dan pertumbuhan untuk UMKM serta bisnis lokal di Indonesia.";
const insightIndexUrl = "https://www.ketemuterus.biz.id/insight/";
const insightIndexData = {
  "@context": "https://schema.org",
  "@graph": [
    {"@type":"Organization","@id":"https://www.ketemuterus.biz.id/#organization","name":"KetemuTerus","url":"https://www.ketemuterus.biz.id/"},
    {"@type":"WebSite","@id":"https://www.ketemuterus.biz.id/#website","url":"https://www.ketemuterus.biz.id/","name":"KetemuTerus","inLanguage":"id-ID"},
    {"@type":"CollectionPage","@id":insightIndexUrl+"#webpage","url":insightIndexUrl,"name":insightIndexTitle,"description":insightIndexDescription,"inLanguage":"id-ID","isPartOf":{"@id":"https://www.ketemuterus.biz.id/#website"}},
    {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Beranda","item":"https://www.ketemuterus.biz.id/"},{"@type":"ListItem","position":2,"name":"Insight","item":insightIndexUrl}]}
  ]
};
let insightIndexDocument = template.replace("<!--app-html-->", insightIndexHtml);
insightIndexDocument = insightIndexDocument.replace("<title>KetemuTerus — Local Business Growth Partner</title>", `<title>${escapeHtml(insightIndexTitle)}</title>`);
insightIndexDocument = insightIndexDocument.replace('content="KetemuTerus adalah mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia. Tingkatkan visibilitas Google Search dan Maps, website, Google Ads, Meta Ads, serta otomasi pemasaran."', `content="${escapeHtml(insightIndexDescription)}"`);
insightIndexDocument = insightIndexDocument.replace('<link rel="canonical" href="https://www.ketemuterus.biz.id/" />', `<link rel="canonical" href="${insightIndexUrl}" />`);
insightIndexDocument = insightIndexDocument.replace('<meta property="og:url" content="https://www.ketemuterus.biz.id/" />', `<meta property="og:url" content="${insightIndexUrl}" />`);
insightIndexDocument = insightIndexDocument.replace('<meta property="og:title" content="KetemuTerus — Local Business Growth Partner" />', `<meta property="og:title" content="${escapeHtml(insightIndexTitle)}" />`);
insightIndexDocument = insightIndexDocument.replace('<meta property="og:description" content="Partner pertumbuhan digital untuk UMKM dan bisnis lokal. Bangun visibilitas, kepercayaan, dan pertumbuhan dengan strategi yang sesuai kebutuhan bisnis." />', `<meta property="og:description" content="${escapeHtml(insightIndexDescription)}" />`);
insightIndexDocument = insightIndexDocument.replace('<meta name="twitter:title" content="KetemuTerus — Local Business Growth Partner" />', `<meta name="twitter:title" content="${escapeHtml(insightIndexTitle)}" />`);
insightIndexDocument = insightIndexDocument.replace('<meta name="twitter:description" content="Mitra pertumbuhan digital untuk UMKM dan bisnis lokal di Indonesia." />', `<meta name="twitter:description" content="${escapeHtml(insightIndexDescription)}" />`);
insightIndexDocument = replaceJsonLd(insightIndexDocument, insightIndexData);
await writeFile(insightIndexOutput, insightIndexDocument, "utf8");
console.log(`Prerendered /insight/ (${insightIndexDocument.length.toLocaleString("en-US")} HTML characters).`);

const articleHtml = renderArticleRouteDocument(template, render(<RestaurantGoogleAdsArticlePage />));
const articleOutput = resolve(distPath, restaurantGoogleAdsArticleMetadata.path.replace(/^\/+/, ""), "index.html");
await mkdir(dirname(articleOutput), {recursive: true});
await writeFile(articleOutput, articleHtml, "utf8");
console.log(`Prerendered ${restaurantGoogleAdsArticleMetadata.path} (${articleHtml.length.toLocaleString("en-US")} HTML characters).`);
