"use client";

import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "../Icon/Icon.jsx";
import { Action } from "../Action/Action.jsx";
import { Dialog } from "../Dialog/Dialog.jsx";

// A floating list must escape the overflow and backdrop filters of its parent panel.
function Menu({ anchor, close, children }) {
  const menu = useRef(null);
  useLayoutEffect(() => {
    const el = menu.current;
    function position() {
      const rect = anchor.getBoundingClientRect();
      const below = innerHeight - rect.bottom - 16;
      const above = rect.top - 16;
      const up = below < el.scrollHeight && above > below;
      el.style.width = rect.width + "px";
      el.style.maxHeight =
        Math.max(60, Math.min(320, up ? above : below)) + "px";
      el.style.left =
        Math.max(
          8,
          Math.min(
            rect.left,
            document.documentElement.clientWidth - el.offsetWidth - 8,
          ),
        ) + "px";
      el.style.top =
        (up ? rect.top - 8 - el.offsetHeight : rect.bottom + 8) + "px";
    }
    function outside(e) {
      if (!el.contains(e.target) && !anchor.contains(e.target)) close();
    }
    position();
    const current =
      el.querySelector("[aria-selected=true]") || el.querySelector("button");
    current?.focus({ preventScroll: true });
    if (current)
      el.scrollTop =
        current.offsetTop - (el.clientHeight - current.offsetHeight) / 2;
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [anchor, close]);
  return createPortal(
    <div ref={menu} className="forma-menu">
      {children}
    </div>,
    anchor.closest("dialog") || document.body,
  );
}

const query = "(width < 800px)";
function subscribeWidth(callback) {
  const media = matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function Dropdown({
  label,
  value,
  values,
  onChange,
  variant = "Automatic",
  descriptions = {},
  shortTooltip = false,
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const id = useId();
  const narrow = React.useSyncExternalStore(
    subscribeWidth,
    () => matchMedia(query).matches,
    () => false,
  );
  const sheet =
    variant === "Picker sheet" || (variant === "Automatic" && narrow);
  const close = React.useCallback(() => setOpen(false), []);
  function returnFocus() {
    close();
    trigger.current?.focus({ preventScroll: true });
  }
  function keys(event) {
    const list = event.currentTarget;
    const items = Array.from(list.querySelectorAll('[role="option"]'));
    const i = items.indexOf(event.target);
    if (event.key === "Escape" && !sheet) {
      event.preventDefault();
      event.stopPropagation();
      returnFocus();
      return;
    }
    if (event.key === "Tab" && !sheet) {
      returnFocus();
      return;
    }
    let next;
    switch (event.key) {
      case "ArrowDown":
        next = (i + 1) % items.length;
        break;
      case "ArrowUp":
        next = (i + items.length - 1) % items.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      default:
        if (
          event.key.length !== 1 ||
          event.key === " " ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey
        )
          return;
        next = values.findIndex((v) =>
          v.toLowerCase().startsWith(event.key.toLowerCase()),
        );
        if (next < 0) return;
    }
    event.preventDefault();
    items[next].focus({ preventScroll: true });
    items[next].scrollIntoView({ block: "nearest" });
  }
  function choices(dismiss) {
    return (
      <div id={id} aria-label={label} role="listbox" onKeyDown={keys}>
        {values.map((v) => (
          <Action
            key={v}
            role="option"
            aria-label={v}
            aria-selected={v === value}
            tabIndex={v === value ? 0 : -1}
            tooltip={shortTooltip ? v : "Select " + v}
            tooltipSide="side"
            onClick={() => {
              onChange(v);
              dismiss();
            }}
          >
            <span>
              {v}
              {sheet && descriptions[v] && <small>{descriptions[v]}</small>}
            </span>
            {v === value && (
              <span className="picker-check">
                <Icon name="lucide:check" size={15} />
              </span>
            )}
          </Action>
        ))}
      </div>
    );
  }
  return (
    <div
      className="forma-dropdown"
      data-style={sheet ? "Picker sheet" : "Compact menu"}
    >
      <span>{label}</span>
      <Action
        ref={trigger}
        className="field picker-trigger"
        aria-label={label + ", " + value}
        tooltip={shortTooltip ? value : "Choose " + label.toLowerCase()}
        aria-expanded={open}
        aria-haspopup={sheet ? "dialog" : "listbox"}
        aria-controls={open ? id : undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        onClick={() => setOpen(!open)}
      >
        <span>{value}</span>
        {sheet ? (
          <span className="picker-icon">
            <Icon name="lucide:chevrons-up-down" size={16} />
          </span>
        ) : (
          <Icon name="lucide:chevron-down" size={16} />
        )}
      </Action>
      {open &&
        (sheet ? (
          <Dialog variant="forma-picker" title={label} close={close}>
            {choices}
          </Dialog>
        ) : (
          <Menu anchor={trigger.current} close={close}>
            {choices(returnFocus)}
          </Menu>
        ))}
    </div>
  );
}
