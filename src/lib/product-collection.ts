import { homePaints, type HomePaint } from "@/lib/homepage-content";
import { homePackSizes } from "@/lib/home-pack-sizes";
import { homeEstimatedPackPrice } from "@/lib/home-paint-pricing";

type PackSize = { amount: number; unit: string };
type CollectionVariant = {
  available: boolean;
  packSize?: PackSize;
  pricePkr?: number;
};
type CataloguePackSize = PackSize & { label: string };

type ProductTraits = {
  finish?: "Matt" | "Gloss" | "Not applicable";
  type: "Paint" | "Enamel" | "Primer" | "Putty" | "Coating" | "Varnish" | "Hardener" | "Preparation";
  surface?: "Walls" | "Wood & metal" | "Roofs" | "Multiple surfaces";
  variants?: readonly CollectionVariant[];
};

// Use the supplied catalogue and application guidance for filter labels.
// Use confirmed variant availability and prices in PKR.
const traits: Partial<Record<string, ProductTraits>> = {
  "water-matt": { finish: "Matt", type: "Paint", surface: "Walls" },
  "clima-shield": { finish: "Matt", type: "Paint", surface: "Walls" },
  epoxy: { type: "Coating", surface: "Multiple surfaces" },
  "hydra-matt": { finish: "Matt", type: "Paint", surface: "Walls" },
  "weather-paint": { type: "Paint", surface: "Walls" },
  "semi-plastic-emulsion": { type: "Paint", surface: "Walls" },
  "eko-shade": { type: "Coating", surface: "Roofs" },
  "eko-gleam": { finish: "Gloss", type: "Enamel", surface: "Multiple surfaces" },
  "synthetic-varnish": { type: "Varnish" },
  "primer-emulsion": { finish: "Not applicable", type: "Primer", surface: "Walls" },
  "wall-putty": { finish: "Not applicable", type: "Putty", surface: "Walls" },
  "eko-prime-oxide": { type: "Preparation" },
  hardener: { finish: "Not applicable", type: "Hardener" },
  "premium-semi-plastic": { type: "Paint", surface: "Walls" },
  "assez-wall-putty": { finish: "Not applicable", type: "Putty", surface: "Walls" },
  "assez-gloss-enamel": { finish: "Gloss", type: "Enamel", surface: "Wood & metal" },
};

export type CollectionProduct = HomePaint & Partial<Omit<ProductTraits, "finish" | "variants">> & {
  sheen?: ProductTraits["finish"];
  packSizes: readonly CataloguePackSize[];
  startingPricePkr?: number;
  demoOffer?: {
    packSizes: readonly CataloguePackSize[];
    startingPricePkr: number;
    pricedPackLabel: string;
  };
};

const packUnits: readonly { unit: string; divisor: number; aliases: readonly string[] }[] = [
  { unit: "L", divisor: 1, aliases: ["l", "lt", "lts", "ltr", "ltrs", "litre", "litres", "liter", "liters"] },
  { unit: "L", divisor: 1000, aliases: ["ml", "millilitre", "millilitres", "milliliter", "milliliters"] },
  { unit: "kg", divisor: 1, aliases: ["kg", "kgs", "kilogram", "kilograms"] },
  { unit: "kg", divisor: 1000, aliases: ["g", "gm", "gms", "gram", "grams"] },
  { unit: "pcs", divisor: 1, aliases: ["pc", "pcs", "piece", "pieces"] },
];

function normalisePackSize(size: PackSize): CataloguePackSize | undefined {
  const unitKey = size.unit.trim().toLowerCase().replace(/\s+/g, " ").replace(/\s*\.$/, "");
  if (!unitKey || !Number.isFinite(size.amount) || size.amount <= 0) return undefined;
  const measure = packUnits.find(({ aliases }) => aliases.includes(unitKey));
  const unit = measure?.unit ?? unitKey;
  const amount = size.amount / (measure?.divisor ?? 1);
  return { amount, unit, label: `${amount} ${unit}` };
}

function distinctPackSizes(sizes: readonly CataloguePackSize[]) {
  return Array.from(new Map(sizes.map((size) => [size.label, size])).values())
    .sort((first, second) => first.unit.localeCompare(second.unit) || first.amount - second.amount);
}

const featuredOrder = ["water-matt", "clima-shield", "eko-shade", "eko-gleam", "primer-emulsion", "wall-putty"];
const orderedPaints = [
  ...featuredOrder.flatMap((id) => homePaints.filter((paint) => paint.id === id)),
  ...homePaints.filter((paint) => !featuredOrder.includes(paint.id)),
];

const demoPackSizes = homePackSizes.map((amount) => ({ amount, unit: "L", label: `${amount} L` }));

function getDemoOffer(productId: string): CollectionProduct["demoOffer"] {
  let lowestOffer: { startingPricePkr: number; pricedPackLabel: string } | undefined;
  for (const packSize of homePackSizes) {
    const price = homeEstimatedPackPrice(productId, packSize);
    if (price !== undefined && price > 0 && (!lowestOffer || price < lowestOffer.startingPricePkr)) {
      lowestOffer = { startingPricePkr: price, pricedPackLabel: `${packSize} L` };
    }
  }
  return lowestOffer && { ...lowestOffer, packSizes: demoPackSizes };
}

export const collectionProducts: CollectionProduct[] = orderedPaints.map((paint) => {
  const { finish: sheen, variants = [], ...productTraits } = traits[paint.id] ?? {};
  const availableVariants = variants.filter(({ available }) => available);
  const packSizes = availableVariants.flatMap(({ packSize }) => {
    const size = packSize && normalisePackSize(packSize);
    return size ? [size] : [];
  });
  const prices = availableVariants.flatMap(({ pricePkr }) =>
    typeof pricePkr === "number" && Number.isFinite(pricePkr) && pricePkr > 0 ? [pricePkr] : [],
  );
  return {
    ...paint,
    ...productTraits,
    sheen,
    packSizes: distinctPackSizes(packSizes),
    startingPricePkr: prices.length ? Math.min(...prices) : undefined,
    demoOffer: variants.length === 0 ? getDemoOffer(paint.id) : undefined,
  };
});

export function collectionDisplayPricePkr(product: CollectionProduct) {
  return product.startingPricePkr ?? product.demoOffer?.startingPricePkr;
}

// Keep one availability mode for the sidebar so demo sizes and real variants are never mixed.
export const collectionUsesDemoPackSizes = !Object.values(traits).some((trait) => trait?.variants?.length);

export function collectionFilterPackSizes(product: CollectionProduct) {
  return collectionUsesDemoPackSizes ? product.demoOffer?.packSizes ?? [] : product.packSizes;
}

export const collectionPackSizeOptions = distinctPackSizes(collectionProducts.flatMap(collectionFilterPackSizes))
  .map(({ label }) => label);
