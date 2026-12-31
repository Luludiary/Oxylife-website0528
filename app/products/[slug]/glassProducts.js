const folder = "/images/products/gc261201";
export const glassBearCover = folder + "/gc261201-bear-glass-cup-front.png";
const side = folder + "/gc261201-side.png";
const lid = folder + "/gc261201-silicone-lid.png";
const glass = folder + "/gc261201-glass-detail.png";
const base = folder + "/gc261201-base.png";

export const glassBearScene = folder + "/gc261201-cafe-lifestyle.webp";
const bakery = folder + "/gc261201-bakery-lifestyle.webp";
const gifting = folder + "/gc261201-gifting-lifestyle.webp";
const retail = folder + "/gc261201-retail-lifestyle.webp";
const breakfast = folder + "/gc261201-breakfast-lifestyle.webp";

const technicalRows = [
  ["Model", "GC261201", "Capacity", "20 oz (approx. 591 mL)"],
  ["Body material", "High-borosilicate glass", "Lid material", "Silicone"],
  ["Temperature range", "−40 to 120 °C", "Unit weight", "220 g"],
  ["Cup dimensions", "6.2 × 9 × 17 cm", "Color box dimensions", "9 × 10 × 23 cm"],
  ["Outer carton dimensions", "45 × 45 × 55 cm", "Carton pack", "40 pieces per carton"],
  ["Gross carton weight", "17 kg", "Standard packaging", "Color box"],
  ["Food-contact & material", "LFGB, FDA food-contact requirements, BPA-free", "Quality management", "ISO 9001"],
  ["Customization", "Fired artwork or logo, body shape, color and gift box", "MOQ", "200 pieces"],
];

const summaryRows = [
  ["Capacity", "20 oz (approx. 591 mL)"],
  ["Material", "High-borosilicate glass"],
  ["Lid material", "Silicone"],
  ["MOQ", "200 pieces"],
];

export const glassProducts = {
  "20oz-bear-borosilicate-glass-cup-gc261201": {
    sku: "GC261201",
    generatedContent: true,
    detailTemplate: "editorial",
    lidMaterial: "Silicone",
    indexable: true,
    category: "Glass Drinkware Series",
    categorySlug: "glass-drinkware",
    title: "20 oz Bear-Shaped Borosilicate Glass Cup",
    primaryKeyword: "bear-shaped borosilicate glass cup",
    seoTitle: "20 oz Bear-Shaped Borosilicate Glass Cup GC261201 | Wholesale",
    metaDescription: "GC261201 is a 20 oz bear-shaped borosilicate glass cup with a pink silicone lid. Wholesale MOQ is 200 pieces, with options for custom artwork and packaging.",
    heroSubtitle: "A transparent bear-shaped glass cup with a pink silicone hat lid for character-themed drinkware ranges and gift collections.",
    capacities: "20 oz / approx. 591 mL",
    image: glassBearCover,
    gallery: [glassBearCover, side, lid, glass, base],
    imageMetadata: {
      [glassBearCover]: { alt: "Front of GC261201 bear-shaped glass cup with a pink silicone hat lid" },
      [side]: { alt: "Side view of the bear-shaped glass cup with a striped straw" },
      [lid]: { alt: "Pink ribbed silicone hat lid with a flower detail" },
      [glass]: { alt: "Close-up of the clear glass bear face and body" },
      [base]: { alt: "Angled view of the shaped glass base" },
      [glassBearScene]: { alt: "Bear-shaped glass cup on a sunlit café table" },
      [bakery]: { alt: "Bear-shaped glass cup on a bakery counter with berries" },
      [gifting]: { alt: "Bear-shaped glass cup beside tissue, ribbon and a gift box" },
      [retail]: { alt: "Bear-shaped glass cup displayed on a retail shelf" },
      [breakfast]: { alt: "Bear-shaped glass cup on a breakfast table with citrus" },
    },
    summaryRows,
    technicalRows,
    specs: technicalRows.flatMap(([firstLabel, firstValue, secondLabel, secondValue]) => [
      [firstLabel, firstValue],
      [secondLabel, secondValue],
    ]),
    highlights: ["20 oz capacity", "High-borosilicate glass", "Pink silicone lid", "Fired logo decoration"],
    customOptionsSummary: "Artwork, logo, body shape, color and gift box",
    applicationImage: glassBearScene,
    applicationHeadline: "A familiar character for cafés, retail and gifts",
    applicationIntro: "A clear glass bear and a pink silicone hat give this 20 oz cup a distinct silhouette for seasonal menus, lifestyle stores and gift collections.",
    applicationBuyers: [
      ["Cafés & bakeries", "Build a recognizable cup around drinks, desserts or café merchandise."],
      ["Retailers & distributors", "Add a character-shaped glass cup to coordinated drinkware assortments."],
      ["Gift buyers", "Pair the cup with a branded color box and printed insert."],
      ["Private-label brands", "Customize the artwork, logo, body shape or color around your collection."],
    ],
    editorialStories: [
      ["Made for café service and merchandise", "The clear glass body shows the drink inside, while the ribbed pink lid carries the bear silhouette through to the top of the cup.", bakery],
      ["A gift box that fits the character", "Coordinate the retail box and printed artwork with the cup. The standard color box measures 9 × 10 × 23 cm.", gifting],
      ["A recognizable silhouette on the shelf", "Rounded paws, a molded bear face and the flower on the silicone lid give the cup a clear identity in a retail display.", retail],
      ["A playful detail at the breakfast table", "The 20 oz capacity works for a generous serving, and the transparent body lets drink colors show through.", breakfast],
    ],
    editorialCustomization: {
      intro: "Customize the glass body shape, color, fired artwork or logo, and the gift-box design.",
      options: [["Body shape & color", side], ["Gift-box design", gifting], ["Fired artwork & logo", glass]],
    },
    qualitySteps: [
      { title: "Glass and lid review", image: lid, text: "Confirm the condition of the glass, the lid fit and the approved color sample." },
      { title: "Packaging review", image: base, text: "Confirm the box, protective inserts and carton requirements for the order." },
    ],
    faqs: [
      { question: "What is the minimum order quantity?", answer: "The listed MOQ is 200 pieces. Confirm separate minimums for custom shapes, colors and packaging when requesting a quote." },
      { question: "Can I customize the cup and gift box?", answer: "Yes. Options include fired artwork or logo decoration, changes to body shape or color, and custom gift-box artwork." },
    ],
  },
};
