"use client";

import Icon from "@/components/Icon";
import { homeContact, homeTechnicalGuide } from "@/lib/homepage-content";
import styles from "./HomeSiteFooter.module.css";

export default function HomeSiteFooter({ onPlan }: { onPlan?: () => void }) {
  const projectLabel = <>Discuss your project <Icon className={styles.diagonal} name="arrow" size={15} /></>;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <a className={styles.logo} href="/" aria-label="Ekotint Paints home">
              <img className={styles.wordmark} src="/images/ekotint-logo.png" width={715} height={289} alt="Ekotint Paints — The Perfect Chemistry" loading="lazy" />
              <img className={styles.symbol} src="/images/ekotint-logo.png" width={715} height={289} alt="" aria-hidden="true" loading="lazy" />
            </a>
            <p className={styles.tagline}>Colour for the spaces you love.</p>
            <p>Paints and coatings for the spaces you call your own.</p>
          </div>

          <nav className={styles.group} aria-label="Discover Ekotint">
            <h2>Discover</h2>
            <a href="/#paints">Our paints</a>
            <a href="/#colours">Explore colours</a>
            <a href="/about/">About Ekotint</a>
            <a href="/showroom/">Showroom</a>
          </nav>

          <nav className={styles.group} aria-label="Services and resources">
            <h2>Services &amp; resources</h2>
            <a href="/services/">Painting services</a>
            <a href="/get-a-quote/">Get a quote</a>
            <a href="/faq/">FAQs</a>
            <a href={homeTechnicalGuide} target="_blank" rel="noreferrer">Technical data sheets</a>
          </nav>

          <div className={styles.group}>
            <h2>Let’s talk colour</h2>
            <a className={styles.phone} href={homeContact.phoneHref}>{homeContact.phone}</a>
            <a className={styles.email} href={homeContact.emailHref}>{homeContact.email}</a>
            <address>{homeContact.address}</address>
            {onPlan
              ? <button className={styles.project} type="button" onClick={onPlan}>{projectLabel}</button>
              : <a className={styles.project} href="/#contact">{projectLabel}</a>}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Ekotint Paints</span>
          <p>Room imagery and colours are illustrative.</p>
          <a href="#main">Back to top <Icon className={styles.up} name="arrow" size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
