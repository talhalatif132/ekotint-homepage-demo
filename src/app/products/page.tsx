import type { Metadata } from "next";
import HomeSite from "@/components/HomeSite";
import CatalogueView from "@/components/catalogue/CatalogueView";

export const metadata: Metadata = {
  title: "All Products | Ekotint Paints",
  description: "Explore Ekotint’s Premium and Assez paints, roof coatings and surface preparation products. Browse by surface, finish or series.",
};
export default function ProductsPage() {
  return <HomeSite catalogue={<CatalogueView />} />;
}
