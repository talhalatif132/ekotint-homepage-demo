"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./services.module.css";

type PaintingStep = {
  title: string;
  description: ReactNode;
  image: string;
  scene?: string;
};

const stages: ReadonlyArray<{ id: string; label: string; steps: PaintingStep[] }> = [
  {
    id: "before",
    label: "Before painting",
    steps: [
      {
        title: "Request a visit",
        description: "Tell us where you are and what you’d like painted.",
        image: "step-01-consultation.webp",
      },
      {
        title: "Assess the site",
        description: "The team checks the surfaces, their condition and the light.",
        image: "step-02-site-assessment.webp",
      },
      {
        title: "Choose your finish",
        description: "Choose colours, paints and finishes with the team.",
        image: "step-03-colour-selection.webp",
      },
      {
        title: "Review your quote",
        description: "Approve the work, price and timeline before painting starts.",
        image: "step-01-consultation.webp",
        scene: "quote-detail",
      },
    ],
  },
  {
    id: "during",
    label: "During painting",
    steps: [
      {
        title: "Masking and covering",
        description: "The team covers floors and furniture and tapes off edges before preparing the surfaces.",
        image: "process-masking-covering.webp",
      },
      {
        title: "Prepare the surfaces",
        description: "The team follows the agreed preparation plan so the paint goes onto a clean, even surface.",
        image: "process-surface-preparation.webp",
      },
      {
        title: "Apply the paint",
        description: "The team applies the agreed paint and finish to each surface listed in your quote.",
        image: "process-paint-application.webp",
      },
      {
        title: "Check the finish",
        description: "The team checks the edges and coverage and takes care of any touch-ups.",
        image: "process-finish-check.webp",
      },
    ],
  },
  {
    id: "after",
    label: "After painting",
    steps: [
      {
        title: "Clean up the work area",
        description: "The team packs away tools and clears the work area once painting is complete.",
        image: "process-cleanup.webp",
      },
      {
        title: "Project handover",
        description: "The team recaps what was painted, the colours and finishes used, and when you can use the space again.",
        image: "process-project-handover.webp",
      },
      {
        title: "After-sales support",
        description: <>For advice on looking after the finish or touching up paint, <a className={styles.textAction} href="/#contact">contact Ekotint</a>.</>,
        image: "process-after-sales-support.webp",
      },
    ],
  },
];

export default function PaintingProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabList = useRef<HTMLDivElement>(null);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (activeIndex + stages.length - 1) % stages.length;
        break;
      case "ArrowRight":
        nextIndex = (activeIndex + 1) % stages.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = stages.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabList.current?.querySelectorAll("button")[nextIndex]?.focus();
  }

  return (
    <>
      <div className={styles.processTabs} ref={tabList} role="tablist" aria-label="Painting stages">
        {stages.map(({ id, label }, index) => (
          <button
            key={id}
            className={styles.processTab}
            id={`painting-tab-${id}`}
            type="button"
            role="tab"
            aria-controls={`painting-panel-${id}`}
            aria-selected={activeIndex === index}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={handleTabKey}
          >
            {label}
          </button>
        ))}
      </div>
      {stages.map(({ id, steps }, index) => (
        <div
          key={id}
          className={styles.processPanel}
          id={`painting-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`painting-tab-${id}`}
          hidden={activeIndex !== index}
          tabIndex={0}
        >
          {activeIndex === index && (
            <ol className={styles.steps} role="list">
              {steps.map(({ title, description, image, scene }, stepIndex) => (
                <li key={title} className={styles.step}>
                  <div className={styles.stepImage} data-scene={scene}>
                    <img src={`/images/services/${image}`} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className={styles.stepCopy}>
                    <span className={styles.stepNumber} aria-hidden="true">{String(stepIndex + 1).padStart(2, "0")}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      ))}
    </>
  );
}
