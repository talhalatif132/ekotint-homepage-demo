"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import Icon from "@/components/Icon";
import styles from "./CatalogueView.module.css";

const options = [
  { value: "featured", label: "Featured" },
  { value: "az", label: "Name, A–Z" },
  { value: "za", label: "Name, Z–A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
] as const;

export type SortOrder = (typeof options)[number]["value"];

export function readSortOrder(value: string | null): SortOrder {
  return options.find((option) => option.value === value)?.value ?? "featured";
}

function focusOption(item: HTMLButtonElement | null | undefined) {
  if (!item) return;
  item.focus({ preventScroll: true });
  const menu = item.parentElement;
  if (!menu) return;
  const { offsetTop, offsetHeight } = item;
  if (offsetTop < menu.scrollTop) menu.scrollTop = offsetTop;
  else if (offsetTop + offsetHeight > menu.scrollTop + menu.clientHeight) {
    menu.scrollTop = offsetTop + offsetHeight - menu.clientHeight;
  }
}

export default function CatalogueSort({ value, onChange }: { value: SortOrder; onChange: (value: SortOrder) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const initialItem = useRef(0);
  const selected = options.find((option) => option.value === value) ?? options[0];

  function openMenu(last = false) {
    initialItem.current = last ? options.length - 1 : 0;
    setOpen(true);
  }

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useLayoutEffect(() => {
    const popup = menu.current;
    const button = trigger.current;
    if (!open || !popup || !button) return;

    const header = button.closest(".current-product-site")?.querySelector(".current-product-header");
    const positionPopup = () => {
      const rect = button.getBoundingClientRect();
      const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      const above = rect.top - headerBottom - 12;
      const below = window.innerHeight - rect.bottom - 12;
      const popupHeight = popup.scrollHeight + popup.offsetHeight - popup.clientHeight;
      const showAbove = below < popupHeight && above > below;
      popup.dataset.side = showAbove ? "above" : "below";
      popup.style.maxHeight = `${Math.max(0, showAbove ? above : below)}px`;
    };
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    };

    positionPopup();
    focusOption(items.current[initialItem.current]);
    window.addEventListener("resize", positionPopup);
    window.addEventListener("scroll", positionPopup, { passive: true });
    document.addEventListener("pointerdown", dismiss);
    return () => {
      window.removeEventListener("resize", positionPopup);
      window.removeEventListener("scroll", positionPopup);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open]);

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Tab") {
      closeMenu();
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    const current = items.current.findIndex((button) => button === event.target);
    const last = options.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowDown": next = current === last ? 0 : current + 1; break;
      case "ArrowUp": next = current <= 0 ? last : current - 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    focusOption(items.current[next]);
  }

  return <div className={styles.sort} ref={container} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <button
      className={styles.sortTrigger}
      type="button"
      id={`${id}-trigger`}
      ref={trigger}
      aria-label={`Sort by: ${selected.label}`}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={open ? id : undefined}
      onClick={() => open ? closeMenu() : openMenu()}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          openMenu(event.key === "ArrowUp");
        }
      }}
    >
      <span className={styles.sortLabel}>Sort by:</span>
      <span className={styles.sortValue}>{selected.label}</span>
      <Icon name="chevron" size={16} strokeWidth={2} />
    </button>
    {open && <div className={styles.sortMenu} id={id} ref={menu} role="menu" aria-labelledby={`${id}-trigger`} onKeyDown={navigate}>
      {options.map((option, index) => <button
        key={option.value}
        type="button"
        role="menuitemradio"
        aria-checked={option.value === value}
        tabIndex={-1}
        ref={(button) => { items.current[index] = button; }}
        onClick={() => {
          closeMenu();
          if (option.value !== value) onChange(option.value);
        }}
      >
        {option.label}{option.value === value && <Icon name="check" size={15} strokeWidth={2} />}
      </button>)}
    </div>}
  </div>;
}
