"use client";

import React, { useState } from "react";
import { Button } from "./Button/Button.jsx";
import { Dialog } from "./Dialog/Dialog.jsx";
import { Dropdown } from "./Dropdown/Dropdown.jsx";
import { Action } from "./Action/Action.jsx";
import { Icon } from "./Icon/Icon.jsx";

export function ArticleHeader({ title, eyebrow, byline }) {
  return (
    <header className="forma-article-header">
      {eyebrow && <small>{eyebrow}</small>}
      <h2>{title}</h2>
      {byline && <p>{byline}</p>}
    </header>
  );
}
export function ReadingToolbar({ size, onChange }) {
  return (
    <div
      className="forma-reading-tools"
      role="group"
      aria-label="Reading controls"
    >
      <Button
        aria-label="Decrease text size"
        disabled={size <= 14}
        onClick={() => onChange(Math.max(14, size - 2))}
      >
        A−
      </Button>
      <span aria-live="polite">{size} px</span>
      <Button
        aria-label="Increase text size"
        disabled={size >= 28}
        onClick={() => onChange(Math.min(28, size + 2))}
      >
        A+
      </Button>
    </div>
  );
}
export function ReadingProgress({ target, label = "Reading progress" }) {
  const [value, set] = useState(0);
  React.useEffect(() => {
    const el = target.current;
    if (!el) return;
    const measure = () => {
      const max = el.scrollHeight - el.clientHeight;
      set(
        max > 0 ? Math.min(100, Math.max(0, (100 * el.scrollTop) / max)) : 100,
      );
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [target]);
  return (
    <progress
      className="forma-reading-progress"
      aria-label={label}
      max="100"
      value={value}
    />
  );
}
export function TableOfContents({
  items,
  value,
  onChange,
  label = "Contents",
}) {
  return (
    <nav className="forma-contents" aria-label={label}>
      <div>
        <b>{label}</b>
        {items.map((item) => (
          <Action
            key={item}
            aria-current={item === value ? "location" : undefined}
            onClick={() => onChange(item)}
          >
            {item}
          </Action>
        ))}
      </div>
      <Dropdown
        label={label}
        values={items}
        value={value}
        onChange={onChange}
      />
    </nav>
  );
}
export function PullQuote({ children, source }) {
  return (
    <blockquote className="forma-quote">
      {children}
      {source && <cite>{source}</cite>}
    </blockquote>
  );
}
export function ChapterPager({ chapters, value, onChange }) {
  const i = chapters.indexOf(value);
  return (
    <nav className="forma-pager" aria-label="Chapters">
      <Button disabled={i <= 0} onClick={() => onChange(chapters[i - 1])}>
        <Icon name="lucide:chevron-left" size={16} />
        Previous
      </Button>
      <span>
        {i + 1} / {chapters.length}
      </span>
      <Button
        disabled={i < 0 || i === chapters.length - 1}
        onClick={() => onChange(chapters[i + 1])}
      >
        Next
        <Icon name="lucide:chevron-right" size={16} />
      </Button>
    </nav>
  );
}
export function InlineTerm({ term, children }) {
  const [open, set] = useState(false);
  const id = React.useId();
  const ref = React.useRef(null);
  return (
    <>
      <Action
        className="forma-term"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        ref={ref}
        tooltip={"Define " + term}
        onClick={() => set(!open)}
      >
        {term}
      </Action>
      {open &&
        (matchMedia("(width < 800px)").matches ? (
          <Dialog title={term} close={() => set(false)}>
            <span id={id}>{children}</span>
          </Dialog>
        ) : (
          <span
            id={id}
            className="forma-definition"
            role="dialog"
            aria-label={term}
            tabIndex={-1}
            ref={(el) => {
              if (!el) return;
              const box = ref.current.getBoundingClientRect();
              el.showPopover();
              el.style.left =
                Math.max(
                  12,
                  Math.min(box.left, innerWidth - el.offsetWidth - 12),
                ) + "px";
              el.style.top =
                Math.max(
                  12,
                  box.bottom + el.offsetHeight + 12 < innerHeight
                    ? box.bottom + 6
                    : box.top - el.offsetHeight - 6,
                ) + "px";
              el.focus({ preventScroll: true });
            }}
            popover="manual"
            onBlur={() => set(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                set(false);
                ref.current?.focus();
              }
            }}
          >
            {children}
          </span>
        ))}
    </>
  );
}
