"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./faq.module.css";

const topicIcons: Record<string, string> = {
  "choosing-paint": "paint-roller",
  "preparing-and-painting": "paintbrush",
  "colours-and-previews": "palette",
  "care-and-storage": "package",
  "quotes-and-support": "message-circle",
};

export default function FaqTopicNav({ topics }: { topics: ReadonlyArray<{ id: string; label: string }> }) {
  const navRef = useRef<HTMLElement>(null);
  const [currentTopic, setCurrentTopic] = useState(topics[0]?.id);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const layout = nav.parentElement;
    const header = nav.closest(".current-product-site")?.querySelector(".current-product-header");
    const sections = topics.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;
    let pageOffset = 0;

    function updateActiveTopic() {
      const readingLine = Math.max(navRef.current?.getBoundingClientRect().bottom ?? 0, pageOffset) + 18;
      let active = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        active = section;
      }
      setCurrentTopic(active?.id);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveTopic);
    }

    function updateOffsets() {
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      pageOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      layout?.style.setProperty("--faq-header-height", `${headerHeight}px`);
      const anchorOffset = Math.max(0, headerHeight + (navRef.current?.offsetHeight ?? 0) - pageOffset) + 12;
      layout?.style.setProperty("--faq-anchor-offset", `${anchorOffset}px`);
      scheduleUpdate();
    }

    const observer = new ResizeObserver(updateOffsets);
    observer.observe(nav);
    if (header) observer.observe(header);
    for (const section of sections) observer.observe(section);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("resize", updateOffsets);
    updateOffsets();
    const initialSection = sections.find(({ id }) => window.location.hash === `#${id}`);
    if (initialSection && initialSection.getBoundingClientRect().top < nav.getBoundingClientRect().bottom) {
      initialSection.scrollIntoView({ behavior: "instant", block: "start" });
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("resize", updateOffsets);
    };
  }, [topics]);

  useEffect(() => {
    const list = navRef.current?.querySelector("ul");
    const activeLink = list?.querySelector('[aria-current="location"]');
    if (!list || !activeLink || list.scrollWidth <= list.clientWidth) return;

    const track = list.getBoundingClientRect();
    const link = activeLink.getBoundingClientRect();
    if (link.left < track.left || link.right > track.right) {
      list.scrollLeft += (link.left + link.right - track.left - track.right) / 2;
    }
  }, [currentTopic]);

  return (
    <nav ref={navRef} className={styles.topicNav} aria-label="FAQ topics">
      <ul>
        {topics.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={currentTopic === id ? "location" : undefined}>
              <span className={styles.topicIcon} aria-hidden="true" style={{ maskImage: `url(/images/faq-icons/${topicIcons[id]}.svg)` }} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
