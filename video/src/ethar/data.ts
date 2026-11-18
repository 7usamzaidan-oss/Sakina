// Product posters supplied by Ethar Libya. Each `badge` marks the printed
// price circle (centre x/y and radius, as % of image width/height/width)
// so the video can cover it: prices must never be shown.

export type Product = {
  id: string;
  src: string;
  w: number;
  h: number;
  badge?: { cx: number; cy: number; r: number };
};

const p = (
  id: string,
  src: string,
  w: number,
  h: number,
  badge?: Product["badge"],
): Product => ({ id, src: `ethar/${src}`, w, h, badge });

export const products = {
  coconut: p("coconut", "snowflake-coconut.jpg", 904, 1600, { cx: 83.8, cy: 15.5, r: 13.5 }),
  milk: p("milk", "snowflake-milk.jpg", 904, 1600, { cx: 83.8, cy: 16.3, r: 13.5 }),
  pistachio: p("pistachio", "snowflake-pistachio.jpg", 720, 1280, { cx: 86.5, cy: 18.3, r: 11.5 }),
  swissHazel: p("swissHazel", "swissroll-hazelnut.jpg", 904, 1600, { cx: 84, cy: 15.5, r: 13.5 }),
  swissCocoa: p("swissCocoa", "swissroll-cocoa.jpg", 1447, 2560, { cx: 83, cy: 15.8, r: 13 }),
  mabella: p("mabella", "mabella.jpg", 720, 1280, { cx: 86, cy: 9.4, r: 10 }),
  nesquik: p("nesquik", "nesquik.png", 941, 1672),
  wafersHazel: p("wafersHazel", "wafers-hazelnut.jpg", 1536, 2752),
  wafersChoc: p("wafersChoc", "wafers-chocolate.jpg", 2752, 1536),
  tiramisu: p("tiramisu", "waffle-tiramisu.jpg", 904, 1600, { cx: 84, cy: 13.2, r: 13 }),
  croissant: p("croissant", "lookme-croissant.jpg", 904, 1600, { cx: 83.8, cy: 12.6, r: 13.5 }),
} satisfies Record<string, Product>;

export const families: { title: string; items: Product[] }[] = [
  { title: "❄️ عائلة سنوفليك", items: [products.coconut, products.milk, products.pistachio] },
  { title: "🍥 سويس رول", items: [products.swissHazel, products.swissCocoa] },
  { title: "🍫 لعشّاق الشوكولاتة", items: [products.mabella, products.nesquik] },
  { title: "🧇 ويفر إكسترا", items: [products.wafersHazel, products.wafersChoc] },
  { title: "⭐ ومن إيثار ليبيا كمان", items: [products.tiramisu, products.croissant] },
];

// Order for the "stop the video" roulette: neighbours never share a family.
export const rouletteOrder: Product[] = [
  products.coconut,
  products.mabella,
  products.swissHazel,
  products.wafersChoc,
  products.milk,
  products.croissant,
  products.nesquik,
  products.swissCocoa,
  products.pistachio,
  products.tiramisu,
  products.wafersHazel,
];
