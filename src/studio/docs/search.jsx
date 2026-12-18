import React, { useState, useEffect } from "react";
import { Icon, Dialog, SearchField } from "../../kit/ui.jsx";
import { Action } from "../../kit/action.jsx";
import { iconKeywords } from "./icons.jsx";
import { pages } from "./docs.jsx";
const terms = {
  "Selection controls": "toggle switch radio checkbox",
  "Local storage":
    "localStorage persistence preferences cache browser settings save read createStorage",
  Icons: "iconify lucide svg symbols gallery library " + iconKeywords,
  "Design tokens": "css variables colors accent surface radius",
  "Text input": "field textbox",
  Search: "searchfield filter query find input",
  Feedback: "dialog modal toast status",
  Transitions: "slide forward back zoom wipe duration animation",
  "Action feedback": "shake ring confirm bounce error success animation",
  Entrances: "motion fade settle pop focus animation",
  "Staggered reveal": "motion revealOnEntry animation list",
  Dropdowns: "menu picker select",
  "Segmented control": "segments tabs",
  "Developer FAQ":
    "frequently asked questions troubleshooting npm 404 github git tag unstyled upgrade migration tailwind",
  "Getting started": "overview quickstart",
  "Project setup":
    "tutorial post install project tree folder structure files react vite next.js starter dashboard",
  "Page layouts":
    "layout guide appshell dashboard workspace directory reader sidebar page structure",
  "Launch checklist":
    "build deploy troubleshoot update upgrade rollback version production",
  Installation:
    "install npm react vite next.js typescript html setup github pages git tag",
  Loading: "spinner wait busy",
  Skeleton: "placeholder shimmer",
  Navigation: "navbar nav links menu sticky collapse swipe",
  Footer: "links bottom",
  Breadcrumbs: "path navigation",
  "Empty state": "emptystate no results",
  Notice: "alert banner dismiss",
  Slider: "range numeric volume perch intensity",
  Progress: "loading meter bar",
  Accordion: "details summary disclosure",
  Buttons: "icon tooltip action primary",
  Interactions: "fold hover expand collapse",
};
export function SearchButton({ open }) {
  return (
    <Action className="doc-search" aria-label="Search docs" onClick={open}>
      <Icon name="lucide:search" size={16} />
      Search docs <kbd>⌘ K</kbd>
    </Action>
  );
}
export function SearchDocs({ close, visit }) {
  const [query, set] = useState(""),
    [index, choose] = useState(0);
  const words = query.trim().toLowerCase().split(/\s+/);
  const results = [
    ...pages,
    { id: "faq", title: "Developer FAQ", group: "Introduction" },
  ].filter((p) =>
    words.every((w) =>
      [p.title, p.group, terms[p.title]].join(" ").toLowerCase().includes(w),
    ),
  );
  const normalized = query.trim().toLowerCase();
  if (normalized) {
    const rank = (page) =>
      page.title.toLowerCase() === normalized
        ? 0
        : page.title.toLowerCase().startsWith(normalized)
          ? 1
          : page.group.toLowerCase().startsWith(normalized)
            ? 2
            : 3;
    results.sort((a, b) => rank(a) - rank(b));
  }
  const groupIcons = {
    Introduction: "lucide:book-open",
    Foundations: "lucide:layers",
    Components: "lucide:blocks",
    Motion: "lucide:sparkles",
  };
  useEffect(() => {
    document
      .getElementById("match-" + index)
      ?.scrollIntoView({ block: "nearest" });
  }, [index, query]);
  return (
    <Dialog title="Search docs" variant="search-dialog" close={close}>
      <SearchField
        autoFocus
        ref={React.useCallback((node) => {
          if (node) requestAnimationFrame(() => node.focus());
        }, [])}
        role="combobox"
        label="Search documentation"
        aria-expanded="true"
        aria-controls="matches"
        aria-activedescendant={results.length ? "match-" + index : undefined}
        placeholder="Find a component, token or guide…"
        value={query}
        onChange={(value) => {
          set(value);
          choose(0);
        }}
        onKeyDown={(e) => {
          if (!results.length || e.nativeEvent.isComposing) return;
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            choose(
              (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                results.length,
            );
          }
          if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            choose(e.key === "Home" ? 0 : results.length - 1);
          }
          if (e.key === "Enter") visit(results[index]);
        }}
      />
      <div id="matches" role="listbox" aria-label="Results">
        {results.map((p, i) => {
          const icon = groupIcons[p.group] ?? "lucide:book-open";
          return (
            <button
              key={p.id}
              role="option"
              tabIndex={-1}
              id={"match-" + i}
              aria-selected={index === i}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => visit(p)}
            >
              <Icon name={icon} size={17} />
              <span>{p.title}</span>
              <small>{p.group}</small>{" "}
              {index === i && <Icon name="lucide:corner-down-left" size={14} />}
            </button>
          );
        })}
      </div>
      {!results.length && <p>No results. Try “button” or “motion”.</p>}
      <div className="search-hints">
        <span>
          <kbd>↑ ↓</kbd> Navigate
        </span>
        <span>
          <kbd>↵</kbd> Open
        </span>
        <span>
          <kbd>Esc</kbd> Close
        </span>
      </div>
    </Dialog>
  );
}
