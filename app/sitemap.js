import { industryLinks } from "./solutions/industry-links";
import { glassProducts } from "./products/[slug]/glassProducts";
import { stories } from './project-stories/stories';
import { indexableVerifiedProductSlugs } from "./products/[slug]/verifiedProducts";
import { resourceList } from "./_data/editorialContent";

const baseUrl = "https://oxylifediary.com";

const staticRoutes = [
  "/products/520ml-push-button-handle-kids-straw-bottle-kb261208",
  "/products/450ml-mushroom-lid-kids-straw-tumbler-kb261207",
  "/products/350ml-rabbit-ear-loop-kids-bottle-kb261206",
  "/products/420ml-handled-kids-tumbler-dual-sip-lid-kb261205-kb261205",
  "/products/600ml-flip-lid-kids-straw-bottle-kb261204",
  "/products/300ml-animal-cap-insulated-kids-water-bottle-kb261203",
  "/products/450ml-pink-rabbit-cap-insulated-kids-water-bottle-kb261202",
  "/products/450ml-duck-cap-insulated-kids-water-bottle-kb261201",
  "/products/4oz-ceramic-lined-espresso-mug-with-slider-lid-cf261014",
  "/products/20oz-two-part-lid-insulated-water-bottle-wb261207",
  "/products/500ml-color-block-insulated-water-bottle-wb261206",
  "/products/550-700ml-color-block-carry-cord-water-bottle-wb261205",
  "/products/700ml-color-block-push-button-sports-bottle-sp261214",
  "/products/1100ml-travel-flask-with-serving-cup-and-spoon-tb261210",
  "/products/750-950ml-angled-loop-sports-bottle-sp261213",
  "/products/1100ml-wide-mouth-carry-handle-water-bottle-wb261204",
  "/products/550-700ml-ombre-carry-loop-water-bottle-wb261203",
  "/products/500ml-glossy-ombre-insulated-water-bottle-wb261202",
  "/products/500ml-paint-splatter-insulated-water-bottle-wb261201",
  "/products/40oz-iridescent-dual-sip-travel-tumbler-tb261209",
  "/products/40oz-pearlescent-ombre-travel-tumbler-tb261208",
  "/products/40oz-crystalline-finish-travel-tumbler-tb261207",
  "/products/40oz-tapered-dual-sip-tumbler-tb261206",
  "/products/two-size-push-button-sports-bottle-sp261212",
  "/products/580ml-silicone-grip-sports-bottle-sp261211",
  "/products/40oz-glossy-ribbed-straw-tumbler-tb261205",
  "/products/push-button-insulated-sports-bottle-sp261210",
  "/products/20oz-denim-finish-dual-drink-tumbler-tb261204",
  "/products/900ml-dual-drink-open-handle-tumbler-tb261203",
  "/products/32oz-slim-handle-straw-tumbler-tb261202",
  "/products/40oz-press-lid-handled-tumbler-tb261201",
  "/products/36oz-two-lid-insulated-sports-bottle-sp261209",
  "/products/46oz-insulated-carry-handle-sports-bottle-sp261208",
  "/products/600ml-dual-drink-sports-bottle-sp261207",
  "/products/36oz-insulated-outdoor-sports-bottle-sp261206",
  "/products/46oz-insulated-outdoor-sports-bottle-sp261205",
  "/products/1000ml-ceramic-lined-straw-sports-bottle-sp261204",
  "/products/600ml-slim-flip-top-sports-bottle-sp261203",
  "/project-stories",
  "/solutions", "/solutions/brands-private-label", "/solutions/wholesale", "/solutions/retail",
  ...industryLinks.map(({ href }) => href),
  "",
  "/products",
  "/products/new-arrivals",
  "/products/best-sellers",
  "/oem-odm",
  "/factory",
  "/quality",
  "/about",
  "/contact",
  "/faq",
  "/resources",
];

const categorySlugs = [
  "coffee-cups",
  "tumblers",
  "smart-bottles",
  "water-bottles",
  "sports-bottles",
  "kids-bottles",
  "plastic-drinkware",
  "glass-drinkware",
  "lunch-boxes",
];

const paginatedCategoryRoutes = [
  "/products/tumblers?page=2",

];

const curatedProductSlugs = [
  "custom-20oz-stainless-steel-coffee-tumbler",
  "custom-leak-proof-stainless-steel-tumbler-with-straw",
  "750ml-stainless-steel-shaker-bottle-sp261201",
  "24oz-insulated-stainless-steel-shaker-bottle-sp261202",
  "custom-500ml-bpa-free-kids-stainless-steel-water-bottle",
  "custom-30oz-stainless-steel-travel-tumbler",
  "custom-500ml-smart-temperature-bottle",

  "custom-kids-insulated-stainless-steel-bottle",
  ...indexableVerifiedProductSlugs,
  ...Object.keys(glassProducts),
];

export default function sitemap() {
  const lastModified = new Date("2026-07-31T00:00:00+08:00");

  return [
    ...stories.map(story => ({url: `${baseUrl}/project-stories/${story.slug}`, lastModified: new Date("2026-12-07T00:00:00+08:00"), changeFrequency: "monthly", priority: 0.65})),
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : route === "/products" ? 0.9 : 0.7,
    })),
    ...categorySlugs.map((slug) => ({
      url: `${baseUrl}/products/${slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })),
    ...paginatedCategoryRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    })),
    ...curatedProductSlugs.map((slug) => ({
      url: `${baseUrl}/products/${slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...resourceList.map(({ slug, dates }) => ({
      url: `${baseUrl}/resources/${slug}`,
      lastModified: new Date(`${dates.modified}T00:00:00+08:00`),
      changeFrequency: "monthly",
      priority: 0.65,
    })),
  ];
}

