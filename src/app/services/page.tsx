import type { Metadata } from "next";
import HomePaintShell from "@/components/HomePaintShell";
import Icon from "@/components/Icon";
import { homeContact } from "@/lib/homepage-content";
import PaintingProcess from "./PaintingProcess";
import SiteVisitEnquiry from "./SiteVisitEnquiry";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Interior & Exterior Painting Services | Ekotint Paints",
  description: "Explore Ekotint’s painting services, from on-site assessment and colour advice to surface preparation, application and final inspection.",
};

const serviceOptions: ReadonlyArray<{
  id: string;
  projectType?: "interior" | "exterior";
  title: string;
  image: string;
  width: number;
  height: number;
  href: string;
  action?: string;
}> = [
  {
    id: "interior-painting",
    projectType: "interior",
    title: "Interior painting",
    image: "/images/hero-wide-lavender-bedroom-v1.webp",
    width: 1672,
    height: 941,
    href: "/?surface=Interior#paints",
    action: "View interior paints",
  },
  {
    id: "exterior-painting",
    projectType: "exterior",
    title: "Exterior painting",
    image: "/images/hero-exterior-lavender-courtyard-v4.webp",
    width: 1672,
    height: 941,
    href: "/?surface=Exterior#paints",
    action: "View exterior paints",
  },
  {
    id: "additional-finishes",
    title: "Roof coatings",
    image: "/images/services/roof-coatings.webp",
    width: 840,
    height: 1050,
    href: "/products/eko-shade/",
    action: "View Eko Shade",
  },
  {
    id: "wood-and-metal-finishes",
    title: "Wood & metal finishes",
    image: "/images/services/wood-and-metal-finishes.webp",
    width: 840,
    height: 1050,
    href: "/?surface=Wood%20%26%20metal#paints",
    action: "View wood & metal finishes",
  },
];

export default function ServicesPage() {
  return (
    <HomePaintShell>
      <main className={styles.page} id="main">
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Painting services</span>
          </nav>

          <header className={styles.hero}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Ekotint painting services</p>
              <h1>Painting services <em>inside and out.</em></h1>
              <p className={styles.heroDescription}>From colour advice and surface preparation to painting and cleanup, we help you refresh a room or repaint a property.</p>
              <div className={styles.heroActions}>
                <a className={styles.primaryAction} href="#site-visit">Request a site visit</a>
                <a className={styles.textAction} href="/get-a-quote/">Estimate paint cost</a>
              </div>
            </div>
            <img
              className={styles.heroImage}
              src="/images/services/painter-at-work.webp"
              alt="A painter applying muted plum paint to an interior wall."
              width={1440}
              height={960}
              fetchPriority="high"
            />
          </header>

          <section className={styles.scope} id="painting-services" aria-labelledby="services-scope">
            <div className={styles.scopeHeading}>
              <h2 id="services-scope">Our services</h2>
              <p>Plan an interior or exterior painting visit, or explore products for roofs, wood and metal.</p>
            </div>
            <div className={styles.serviceGrid}>
              {serviceOptions.map(({ id, projectType, title, image, width, height, href, action }) => (
                <a className={styles.serviceCard} key={id} id={id} href={href} target="_blank" rel="noopener" data-visit-project={projectType}>
                  <div className={styles.serviceImage}>
                    <img src={image} alt="" width={width} height={height} loading="lazy" decoding="async" />
                  </div>
                  <div className={styles.serviceCopy}>
                    <div>
                      <h3>{title}</h3>
                      {action && <span className={styles.serviceAction}>{action}</span>}
                    </div>
                    <span className={styles.serviceArrow}><Icon name="arrow" size={16} /></span>
                  </div>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <section className={styles.process} aria-labelledby="services-process">
          <div className={styles.container}>
            <div className={styles.processHeader}>
              <h2 id="services-process">How it works</h2>
              <p>See what to expect from your first site visit through to project handover and after-sales support.</p>
            </div>
            <PaintingProcess />
          </div>
        </section>

        <div className={styles.container}>
          <section className={styles.visit} id="site-visit" aria-labelledby="site-visit-heading">
            <div className={styles.visitIntro}>
              <h2 id="site-visit-heading">On-site paint consultation</h2>
              <div className={styles.consultationImage}>
                <img
                  src="/images/services/on-site-consultation.webp"
                  alt="A paint consultant and homeowner compare paint samples in a sunlit room."
                  width={1440}
                  height={810}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className={styles.visitDescription}>During the visit, the team checks the condition of your surfaces and how the light falls in your space.</p>
              <p className={styles.visitDescription}>You’ll get colour, finish and product recommendations, followed by a detailed quote and proposed timeline to review.</p>
              <div className={styles.callBlock}>
                <p>Prefer to talk it through?</p>
                <a className={styles.callLink} href={homeContact.phoneHref} aria-label={`Call Ekotint at ${homeContact.phone}`}>
                  <Icon name="phone" size={18} /> {homeContact.phone}
                </a>
              </div>
            </div>
            <SiteVisitEnquiry />
          </section>
        </div>
      </main>
    </HomePaintShell>
  );
}
