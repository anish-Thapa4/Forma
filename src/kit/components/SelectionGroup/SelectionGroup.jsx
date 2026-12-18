"use client";

import React from "react";
import { Icon } from "../Icon/Icon.jsx";
import { Action } from "../Action/Action.jsx";
import { useIndicator, scrollBehavior } from "../../motion.js";

export function SelectionGroup({
  label,
  values,
  value,
  onChange,
  icons = [],
  navigation = false,
  sticky = false,
  shortTooltip = false,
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
          <Icon name="lucide:chevron-down" size={14} />
        </Action>
      ) : (
        values.map((v, i) => (
          <Action
            key={v}
            type="button"
            className={navigation ? "btn" : undefined}
            tooltip={
              shortTooltip
                ? v
                : navigation
                  ? "View " + v
                  : label + " · " + v[0].toUpperCase() + v.slice(1)
            }
            aria-current={navigation && v === value ? "page" : undefined}
            aria-pressed={navigation ? undefined : v === value}
            onClick={() => choose(v)}
          >
            {v === value && <span className="forma-indicator" />}
            {icons[i]}
            {v[0].toUpperCase() + v.slice(1)}
          </Action>
        ))
      )}
    </Group>
  );
}
