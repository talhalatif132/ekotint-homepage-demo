"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { quoteMoney } from "@/lib/home-quote";
import {
  collectionDisplayPricePkr,
  collectionFilterPackSizes,
  collectionPackSizeOptions,
  collectionProducts,
  collectionUsesDemoPackSizes,
  type CollectionProduct,
} from "@/lib/product-collection";
import CatalogueSort, { readSortOrder, type SortOrder } from "./CatalogueSort";
import styles from "./CatalogueView.module.css";

const categories = [
  { id: "all", label: "All products", icon: "grid" },
  { id: "interior", label: "Interior", icon: "home" },
  { id: "exterior", label: "Exterior", icon: "exterior" },
  { id: "wood-metal", label: "Wood & metal", icon: "brush" },
  { id: "roof", label: "Roof", name: "Roof coating", icon: "roof" },
  { id: "preparation", label: "Preparation", icon: "roller" },
] as const satisfies ReadonlyArray<{ id: string; label: string; name?: CollectionProduct["category"]; icon: IconName }>;

const filterGroups = [
  { key: "sheen", param: "finish", label: "Finish", values: ["Matt", "Gloss", "Not applicable"] },
  { key: "type", param: "type", label: "Product type", values: ["Paint", "Enamel", "Primer", "Putty", "Coating", "Varnish", "Hardener", "Preparation"] },
  { key: "surface", param: "surface", label: "Surface", values: ["Walls", "Wood & metal", "Roofs", "Multiple surfaces"] },
  { key: "series", param: "series", label: "Product series", values: ["Premium Series", "Assez Series", "Roof Coating"] },
  { key: "packSize", param: "pack-size", label: "Pack size", values: collectionPackSizeOptions },
] as const;

type CategoryId = (typeof categories)[number]["id"];
type FilterKey = (typeof filterGroups)[number]["key"];
type ProductView = "grid" | "list";
type CollectionFilters = {
  category: CategoryId;
  query: string;
  sort: SortOrder;
  facets: Record<FilterKey, string[]>;
};

const initialCount = 6;
const defaultFilters: CollectionFilters = {
  category: "all",
  query: "",
  sort: "featured",
  facets: { sheen: [], type: [], surface: [], series: [], packSize: [] },
};
const legacyCategories: Record<string, CategoryId> = {
  "water-matt": "interior",
  "hydra-matt": "interior",
  enamels: "wood-metal",
  Interior: "interior",
  Exterior: "exterior",
  "Wood & metal": "wood-metal",
  "Roof coating": "roof",
  "Surface preparation": "preparation",
};
const heroProducts = ["clima-shield", "water-matt", "eko-shade"].map((id) =>
  collectionProducts.find((product) => product.id === id)!,
);
function readFilters(params: URLSearchParams): CollectionFilters {
  const requestedCategory = params.get("category") ?? params.get("use") ?? "all";
  const legacyCategory = Object.entries(legacyCategories).find(([id]) => id === requestedCategory)?.[1];
  const category = categories.find(({ id }) => id === requestedCategory)?.id ?? legacyCategory ?? "all";
  const facets = { ...defaultFilters.facets };
  for (const { key, param, values } of filterGroups) {
    const selected = params.getAll(param);
    facets[key] = values.filter((value) => selected.includes(value));
  }
  const legacySeries = params.get("collection");
  if (!facets.series.length && legacySeries === "premium") facets.series = ["Premium Series"];
  if (!facets.series.length && legacySeries === "essentials") facets.series = ["Assez Series"];
  if (!facets.sheen.length && params.get("use") === "Matt finishes") facets.sheen = ["Matt"];
  const sort = readSortOrder(params.get("sort"));
  return { category, query: (params.get("q") ?? "").slice(0, 150), sort, facets };
}

function readPaintColour(params: URLSearchParams) {
  const colour = params.get("colour");
  if (!colour || !/^#?[0-9a-f]{6}$/i.test(colour)) return "";
  const preference = new URLSearchParams({ colour: colour.replace(/^#/, "") });
  const name = params.get("colourName")?.trim().slice(0, 80);
  if (name) preference.set("colourName", name);
  return `?${preference}`;
}

function writeFilters(filters: CollectionFilters, replace: boolean) {
  const url = new URL(window.location.href);
  for (const key of ["collection", "use", "category", "q", "sort", ...filterGroups.map(({ param }) => param)]) {
    url.searchParams.delete(key);
  }
  if (filters.category !== "all") url.searchParams.set("category", filters.category);
  if (filters.query.trim()) url.searchParams.set("q", filters.query.trim());
  if (filters.sort !== "featured") url.searchParams.set("sort", filters.sort);
  for (const { key, param } of filterGroups) {
    for (const value of filters.facets[key]) url.searchParams.append(param, value);
  }
  if (url.href === window.location.href) return;
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
}

function searchText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function matchesFacetValue(product: CollectionProduct, key: FilterKey, value: string) {
  return key === "packSize" ? collectionFilterPackSizes(product).some(({ label }) => label === value) : product[key] === value;
}

function orderProducts(products: CollectionProduct[], sort: SortOrder) {
  if (sort === "featured") return;
  const byPrice = sort === "price-asc" || sort === "price-desc";
  const direction = sort === "za" || sort === "price-desc" ? -1 : 1;

  products.sort((first, second) => {
    if (byPrice) {
      const firstPrice = collectionDisplayPricePkr(first);
      const secondPrice = collectionDisplayPricePkr(second);
      if (firstPrice === undefined) return secondPrice === undefined ? 0 : 1;
      if (secondPrice === undefined) return -1;
      if (firstPrice !== secondPrice) return (firstPrice - secondPrice) * direction;
    }

    const name = first.name.localeCompare(second.name);
    return (byPrice ? name : name * direction) || first.series.localeCompare(second.series) || first.id.localeCompare(second.id);
  });
}

function ProductPack({ product, priority = false }: { product: CollectionProduct; priority?: boolean }) {
  return <img
    className={styles.packshot}
    src={`/images/collection/${product.id}.webp`}
    width={product.imageWidth}
    height={product.imageHeight}
    alt={priority ? "" : `${product.name}, ${product.series} packaging`}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
  />;
}

function ProductCard({ product, colourQuery, view, linkRef }: {
  product: CollectionProduct;
  colourQuery: string;
  view: ProductView;
  linkRef?: React.Ref<HTMLAnchorElement>;
}) {
  const sheen = product.sheen === "Not applicable" ? undefined : product.sheen;
  const finish = sheen ? `${sheen} finish` : product.type;
  const packSizes = product.demoOffer?.packSizes ?? product.packSizes;
  const price = collectionDisplayPricePkr(product);
  const link = <Link ref={linkRef} href={`/products/${product.id}/${colourQuery}`} className={styles.productLink} aria-label={`View ${product.name}, ${product.series}`}>
    View product <Icon name="arrow" size={16} />
  </Link>;

  return <article className={styles.productCard}>
    <div className={styles.productPhoto}>
      <ProductPack product={product} />
      <span className={styles.categoryBadge}>{product.category === "Roof coating" ? "Roof" : product.category}</span>
    </div>
    <div className={styles.productCopy}>
      <p className={styles.series}>{product.series}</p>
      <h3>{product.name}</h3>
      {view === "list" ? <>
        <p className={styles.productSummary}>{product.finish}</p>
        {(product.type || sheen || product.surface) && <ul className={styles.productSpecs} aria-label="Product specifications" role="list">
          {product.type && <li><Icon name="roller" size={16} /><span><span className="sr-only">Product type: </span>{product.type}</span></li>}
          {sheen && <li><Icon name="brush" size={16} /><span>{finish}</span></li>}
          {product.surface && <li><Icon name="layers" size={16} /><span><span className="sr-only">Surface: </span>{product.surface}</span></li>}
        </ul>}
        {packSizes.length > 0 && <dl className={styles.productSizes}>
          <dt>{product.demoOffer ? "Demo pack sizes" : "Available sizes"}</dt>
          <dd><ul role="list">{packSizes.map(({ label }) => <li key={label}>{label}</li>)}</ul></dd>
        </dl>}
      </> : <>
        {(finish || product.surface) && <ul className={styles.productDetails} aria-label="Product specifications" role="list">
          {finish && <li><Icon name="roller" size={17} />{finish}</li>}
          {product.surface && <li><Icon name="layers" size={17} />{product.surface}</li>}
        </ul>}
        <div className={styles.gridPurchase}>
          {(packSizes.length > 0 || price !== undefined) && <div className={styles.gridOffer}>
            {packSizes.length > 0 && <dl className={styles.gridSizes}>
              <dt>Pack sizes</dt>
              <dd><ul role="list">{packSizes.map(({ label }) => <li key={label}>{label}</li>)}</ul></dd>
            </dl>}
            {price !== undefined && <div className={styles.gridPrice}>
              <dl><dt>Starting from</dt><dd>{quoteMoney(price)}</dd></dl>
              {product.demoOffer && <small>Estimate · {product.demoOffer.pricedPackLabel} pack</small>}
            </div>}
          </div>}
          {link}
        </div>
      </>}
    </div>
    {view === "list" && <div className={styles.productPurchase}>
      {price === undefined ? <Link
        className={styles.productQuote}
        href={`/get-a-quote/?product=${product.id}`}
        aria-label={`Request a quote for ${product.name}, ${product.series}`}
      >Request a quote</Link> : <div className={styles.productPrice}>
        <span>Starting from</span>
        <strong>{quoteMoney(price)}</strong>
        {product.demoOffer && <small>Estimate · {product.demoOffer.pricedPackLabel} pack</small>}
      </div>}
      {link}
    </div>}
  </article>;
}

export default function CatalogueView() {
  const [filters, setFilters] = useState(defaultFilters);
  const [colourQuery, setColourQuery] = useState("");
  const [desktopFilters, setDesktopFilters] = useState(false);
  const [filterVisibility, setFilterVisibility] = useState<boolean | null>(null);
  const filtersOpen = filterVisibility ?? desktopFilters;
  const [view, setView] = useState<ProductView>("grid");
  const [showAll, setShowAll] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const filterRail = useRef<HTMLElement>(null);
  const filterToggle = useRef<HTMLButtonElement>(null);
  const resetButton = useRef<HTMLButtonElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const nextProductLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(window.location.search);
      setFilters(readFilters(params));
      setColourQuery(readPaintColour(params));
      setShowAll(false);
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    const toolbar = toolbarRef.current;
    const header = page?.closest(".home-site")?.querySelector("[data-site-header]");
    if (!page || !toolbar || !header) return;

    const measure = () => {
      const pageScrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      page.style.setProperty("--collection-header-height", `${header.getBoundingClientRect().height}px`);
      page.style.setProperty("--collection-toolbar-height", `${toolbar.getBoundingClientRect().height}px`);
      page.style.setProperty("--collection-scroll-padding", `${pageScrollPadding}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(toolbar);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(width > 760px)");
    setDesktopFilters(desktop.matches);

    const resetForViewport = ({ matches }: MediaQueryListEvent) => {
      setDesktopFilters(matches);
      setFilterVisibility(null);
      if (!matches && filterRail.current?.contains(document.activeElement)) {
        filterToggle.current?.focus({ preventScroll: true });
      }
    };
    desktop.addEventListener("change", resetForViewport);
    return () => desktop.removeEventListener("change", resetForViewport);
  }, []);

  useEffect(() => {
    const panel = filterRail.current;
    const toolbar = toolbarRef.current;
    if (!filterVisibility || !panel || !toolbar) return;

    if (window.matchMedia("(max-width: 760px)").matches) {
      panel.scrollIntoView({ block: "start", behavior: "instant" });
    } else if (panel.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom) {
      resultsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [filterVisibility]);

  useEffect(() => {
    if (showAll) nextProductLink.current?.focus();
  }, [showAll]);

  function returnToResultsStart() {
    const results = resultsRef.current;
    const toolbar = toolbarRef.current;
    if (results && toolbar && results.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom) {
      results.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function updateFilters(next: Partial<CollectionFilters>, typing = false) {
    const updated = { ...filters, ...next };
    returnToResultsStart();
    setFilters(updated);
    setShowAll(false);
    writeFilters(updated, typing);
  }

  function changeSort(sort: SortOrder) {
    const updated = { ...filters, sort };
    setFilters(updated);
    writeFilters(updated, false);
  }

  function resetFilters() {
    updateFilters({ ...defaultFilters, sort: filters.sort });
  }

  function changeView(next: ProductView) {
    if (next === view) return;
    returnToResultsStart();
    setView(next);
  }

  function toggleFacet(key: FilterKey, value: string) {
    const selected = filters.facets[key];
    const values = selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value];
    updateFilters({ facets: { ...filters.facets, [key]: values } });
  }

  const activeCategory = categories.find(({ id }) => id === filters.category);
  const categoryName = activeCategory && "name" in activeCategory ? activeCategory.name : activeCategory?.label;
  const keywords = searchText(filters.query);
  const categoryMatches = collectionProducts.filter((product) => {
    if (filters.category !== "all" && product.category !== categoryName) return false;
    const searchable = searchText([product.name, product.category, product.series, product.sheen, product.type, product.surface, product.finish].join(" "));
    return keywords.split(" ").every((word) => searchable.includes(word));
  });
  function matchesFacets(product: CollectionProduct, omit?: FilterKey) {
    return filterGroups.every(({ key }) => key === omit || !filters.facets[key].length ||
      filters.facets[key].some((value) => matchesFacetValue(product, key, value)));
  }
  const results = categoryMatches.filter((product) => matchesFacets(product));
  orderProducts(results, filters.sort);
  const selectedFacets = filterGroups.flatMap(({ key, label }) =>
    filters.facets[key].map((value) => ({ key, label, value })),
  );
  const selectedCount = selectedFacets.length;
  const visibleProducts = showAll ? results : results.slice(0, initialCount);

  return <main className={styles.page} id="main" ref={pageRef}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
      <Link href="/">Home</Link><Icon name="chevron" size={14} /><span aria-current="page">All products</span>
    </nav>

    <section className={styles.hero} aria-labelledby="collection-heading">
      <div className={styles.heroCopy}>
        <p className={styles.kicker}>The Ekotint collection</p>
        <h1 id="collection-heading">Find your perfect<br />paint &amp; finish.</h1>
        <p className={styles.heroDescription}>Explore paints and coatings for walls, rooftops, wood and metal.</p>
        <a className={styles.primaryButton} href="#catalogue-browse">Explore all products <Icon name="arrow" size={18} /></a>
      </div>
      <div className={styles.heroProducts} aria-hidden="true">
        {heroProducts.map((product) => <ProductPack key={product.id} product={product} priority />)}
      </div>
    </section>

    <section id="catalogue-browse" className={styles.browse} aria-label="Browse paints and coatings">
      <div className={styles.categories} role="group" aria-label="Product categories">
        {categories.map(({ id, icon, label }) => <button
          key={id}
          type="button"
          aria-pressed={filters.category === id}
          onClick={() => updateFilters({ category: id })}
        >
          <Icon name={icon} size={24} />{label}
        </button>)}
      </div>

      <div className={styles.toolbar} ref={toolbarRef} role="group" aria-label="Catalogue controls">
        <button type="button" className={styles.filterButton} ref={filterToggle} aria-expanded={filtersOpen} aria-controls="collection-filters" onClick={() => setFilterVisibility(!filtersOpen)}>
          <Icon name="filter" size={19} /> {filtersOpen ? "Hide filters" : "Show filters"}{selectedCount > 0 && <span>{selectedCount}</span>}
        </button>
        <div className={styles.search}>
          <Icon name="search" size={20} />
          <input id="product-search" aria-label="Search products" type="search" placeholder="Search products…" maxLength={150} value={filters.query} onChange={(event) => updateFilters({ query: event.target.value }, true)} />
          {filters.query && <button type="button" aria-label="Clear search" onClick={() => updateFilters({ query: "" })}><Icon name="close" size={16} /></button>}
        </div>
        <CatalogueSort value={filters.sort} onChange={changeSort} />
        <p className={styles.resultCount} role="status">{results.length} {results.length === 1 ? "product" : "products"} found</p>
        <div className={styles.viewOptions} role="group" aria-label="Product layout">
          <button type="button" aria-label="Grid view" title="Grid view" aria-pressed={view === "grid"} onClick={() => changeView("grid")}>
            <Icon name="grid" size={17} />
          </button>
          <button type="button" aria-label="List view" title="List view" aria-pressed={view === "list"} onClick={() => changeView("list")}>
            <Icon name="list" size={18} />
          </button>
        </div>
      </div>

      <div className={styles.catalogueLayout} data-filters={filtersOpen ? "open" : "closed"}>
        <aside className={styles.filterRail} id="collection-filters" aria-labelledby="collection-filters-title" ref={filterRail} hidden={!filtersOpen}>
          <div className={styles.filterHeading}>
            <h2 id="collection-filters-title"><span className={styles.filterHeadingIcon} aria-hidden="true" />Filter by</h2>
            <button type="button" ref={resetButton} onClick={resetFilters}>Reset all</button>
          </div>
          <div className={styles.filterContent} role="region" aria-label="Filter options" tabIndex={0}>
            {selectedCount > 0 && <ul className={styles.filterTags} aria-label="Active filters">
              {selectedFacets.map(({ key, label, value }) => (
                <li key={`${key}:${value}`}>
                  <button type="button" aria-label={`Remove ${label} filter ${value}`} onClick={(event) => {
                    if (event.detail === 0) resetButton.current?.focus({ preventScroll: true });
                    toggleFacet(key, value);
                  }}>
                    {value}<Icon name="close" size={13} />
                  </button>
                </li>
              ))}
            </ul>}
            {filterGroups.map(({ key, label, values }) => {
              const matches = categoryMatches.filter((product) => matchesFacets(product, key));
              return <details className={styles.filterGroup} key={key} open={key === "sheen" || key === "type"}>
                <summary>{label}<Icon name="chevron" size={16} /></summary>
                <div role="group" aria-label={label}>
                  {values.length === 0 && <p className={styles.filterAvailability}>Pack sizes are awaiting confirmation.</p>}
                  {key === "packSize" && values.length > 0 && collectionUsesDemoPackSizes && (
                    <p className={styles.filterAvailability}>Demo pack sizes</p>
                  )}
                  {values.filter((value) => value !== "Not applicable").map((value) => <label key={value} className={styles.filterOption}>
                    <input type="checkbox" checked={filters.facets[key].includes(value)} onChange={() => toggleFacet(key, value)} />
                    <Icon name="check" className={styles.optionCheck} size={12} strokeWidth={2} />
                    <span>{value}</span>
                    <span className={styles.optionCount}>{matches.filter((product) => matchesFacetValue(product, key, value)).length}</span>
                  </label>)}
                </div>
              </details>;
            })}
            <div className={styles.help}>
              <div className={styles.helpTitle}><Icon name="headset" size={19} /><h3>Need help choosing?</h3></div>
              <p>Speak to our team to find the right paint and finish.</p>
              <Link href="/#contact">Contact us <Icon name="arrow" size={14} /></Link>
            </div>
            <button className={`${styles.primaryButton} ${styles.showResults}`} type="button" onClick={() => {
              setFilterVisibility(false);
              filterToggle.current?.focus();
            }}>Show {results.length} {results.length === 1 ? "product" : "products"}<Icon name="arrow" size={17} /></button>
          </div>
        </aside>

        <div className={styles.results} ref={resultsRef}>
          {visibleProducts.length ? <>
            <div className={styles.productGrid} data-view={view}>
              {visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} colourQuery={colourQuery} view={view} linkRef={index === initialCount ? nextProductLink : undefined} />)}
            </div>
            {!showAll && results.length > initialCount && <button type="button" className={styles.moreButton} onClick={() => setShowAll(true)}>
              Show all {results.length} products <Icon name="chevron" size={16} />
            </button>}
          </> : <div className={styles.empty}>
            <Icon name="search" size={28} />
            <h3>No matching products</h3>
            <p>Try a different search or reset the filters.</p>
            <button className={styles.primaryButton} type="button" onClick={resetFilters}>Reset filters</button>
          </div>}
        </div>
      </div>
    </section>

    <section className={styles.calculator} aria-labelledby="collection-calculator-title">
      <div className={styles.calculatorImage} aria-hidden="true" />
      <div className={styles.calculatorCopy}>
        <p className={styles.kicker}>Plan your project</p>
        <h2 id="collection-calculator-title">How much paint do you need?</h2>
        <p>Estimate your paint requirements before getting started.</p>
      </div>
      <Link className={styles.primaryButton} href="/get-a-quote/"><Icon name="calculator" size={20} /> Paint calculator <Icon name="arrow" size={18} /></Link>
    </section>
  </main>;
}
