"use client";

import React from "react";
import { X, ChevronDown } from "lucide-react";
import { Action } from "./action.jsx";
import { useIndicator, scrollBehavior } from "./motion.js";

export function Button({ variant = "", ...props }) {
  return <Action className={"btn forma-press " + variant} {...props} />;
}

export function SelectionGroup({
  label,
  values,
  value,
  onChange,
  icons = [],
  navigation = false,
  sticky = false,
}) {
  const [compact, setCompact] = React.useState(false);
  const group = useIndicator(compact ? null : value);
  React.useEffect(() => {
    if (!sticky) return;
    let last = window.scrollY;
    function scroll() {
      const y = window.scrollY;
      if (Math.abs(y - last) > 5 || y < 60) {
        setCompact(
          y > 90 && y > last && !group.current?.matches(":has(:focus-visible)"),
        );
        last = y;
      }
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [sticky, group]);
  function choose(next) {
    onChange(next);
    if (sticky) window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }
  const Group = navigation ? "nav" : "div";
  return (
    <Group
      ref={group}
      role={navigation ? undefined : "group"}
      aria-label={label}
      className={
        "forma-track " +
        (navigation
          ? "forma-nav " + (compact ? "forma-compact" : "forma-settle")
          : "segments")
      }
      data-sticky={sticky || undefined}
    >
      {compact ? (
        <Action
          aria-label="Expand navigation"
          tooltip="Show all pages"
          className="current-page"
          onClick={(e) => {
            const keyboard = e.detail === 0;
            setCompact(false);
            if (keyboard)
              requestAnimationFrame(() =>
                group.current
                  ?.querySelector('[aria-current="page"]')
                  ?.focus({ preventScroll: true }),
              );
          }}
        >
          {icons.length > 0 && <span>{icons[values.indexOf(value)]}</span>}
          {value}
          <ChevronDown size={14} />
        </Action>
      ) : (
        values.map((v, i) => (
          <Action
            key={v}
            type="button"
            className={navigation ? "btn" : undefined}
            tooltip={
              navigation
                ? "View " + v
                : label + " · " + v[0].toUpperCase() + v.slice(1)
            }
            aria-current={navigation && v === value ? "page" : undefined}
            aria-pressed={navigation ? undefined : v === value}
            onClick={() => choose(v)}
          >
            {v === value && (
              <span className="forma-indicator" aria-hidden="true" />
            )}
            {icons[i]}
            {v[0].toUpperCase() + v.slice(1)}
          </Action>
        ))
      )}
    </Group>
  );
}
export function Segments(props) {
  return <SelectionGroup {...props} />;
}
export function Navigation(props) {
  return <SelectionGroup {...props} navigation />;
}
export function Toggle({ label, value, onChange, size = "md" }) {
  return (
    <Action
      className="switch"
      role="switch"
      data-size={size}
      aria-label={label}
      aria-checked={value}
      tooltip={(value ? "Turn off " : "Turn on ") + label.toLowerCase()}
      onClick={() => onChange(!value)}
    >
      <span className="toggle-track forma-surface" aria-hidden="true">
        <span className="toggle-thumb" />
      </span>
    </Action>
  );
}
export function AppShell({ layout = "dashboard", navigation, children }) {
  return (
    <div className="shell forma-page">
      {layout !== "workspace" && navigation}
      <div className={layout}>
        {layout === "workspace" && navigation}
        {children}
      </div>
    </div>
  );
}
export function Checkbox(props) {
  return <input {...props} type="checkbox" className="forma-choice" />;
}
export function Radio(props) {
  return <input {...props} type="radio" className="forma-choice" />;
}
export function Dialog({ title, children, close, variant = "" }) {
  const ref = React.useRef();
  const [closing, setClosing] = React.useState(false);
  const dismiss = () => setClosing(true);
  React.useLayoutEffect(() => {
    const dialog = ref.current;
    if (!closing) {
      dialog.showModal();
      dialog
        .querySelector('[role="option"][aria-selected=true]')
        ?.focus({ preventScroll: true });
      return;
    }
    // Wait only for our own exit. A motion preference change may cancel it.
    const exit = dialog
      .getAnimations?.()
      .find((a) => a.animationName?.endsWith("-exit"));
    if (!exit) {
      dialog.close();
      return;
    }
    let current = true;
    const finish = () => {
      if (current) dialog.close();
    };
    exit.finished.then(finish, finish);
    return () => {
      current = false;
    };
  }, [closing]);
  return (
    <dialog
      className={"forma-dialog " + variant}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          dismiss();
      }}
      data-closing={closing}
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.stopPropagation();
        e.preventDefault();
        dismiss();
      }}
      onClose={(e) => {
        e.stopPropagation();
        close();
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2>{title}</h2>
        <Button variant="icon" aria-label="Close" onClick={dismiss}>
          <X size={17} />
        </Button>
      </div>
      {typeof children === "function" ? children(dismiss) : children}
    </dialog>
  );
}

export function Badge({ children }) {
  return <span className="forma-badge">{children}</span>;
}
export function Notice({ title, children, onDismiss }) {
  return (
    <div className="forma-notice">
      <div>
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
      {onDismiss && (
        <Button variant="icon" aria-label="Dismiss notice" onClick={onDismiss}>
          <X size={16} />
        </Button>
      )}
    </div>
  );
}
export function Accordion({ items }) {
  const name = React.useId();
  return (
    <div className="forma-accordion">
      {items.map(({ title, content }) => (
        <details name={name} key={title}>
          <summary>
            {title}
            <ChevronDown size={16} />
          </summary>
          <div>{content}</div>
        </details>
      ))}
    </div>
  );
}
export function Progress({ label, value, max = 100 }) {
  const amount = Math.max(0, Math.min(value, max));
  return (
    <label className="forma-progress">
      <span>
        {label} <b>{Math.round((amount / max) * 100)}%</b>
      </span>
      <progress max={max} value={amount} />
    </label>
  );
}
export function Pagination({ page, total, onChange }) {
  return (
    <nav aria-label="Pagination" className="forma-pagination">
      <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </Button>
      <span aria-live="polite">
        {page} / {total}
      </span>
      <Button disabled={page >= total} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </nav>
  );
}
