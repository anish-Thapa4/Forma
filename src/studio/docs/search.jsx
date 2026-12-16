import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Dialog } from "../../kit/ui.jsx";
import { Action } from "../../kit/action.jsx";
import { pages } from "./docs.jsx";
const terms = {
  "Selection controls": "toggle switch radio checkbox",
  "Design tokens": "css variables colors accent surface radius",
  "Text input": "field search textbox",
  Feedback: "dialog modal toast status",
  Entrances: "motion fade settle pop focus animation",
  "Staggered reveal": "motion revealOnEntry animation list",
  Dropdowns: "menu picker select",
  "Segmented control": "segments tabs",
  "Getting started": "overview quickstart",
  Installation: "install npm react setup",
  Notice: "alert banner dismiss",
  Progress: "loading meter bar",
  Accordion: "details summary disclosure",
  Buttons: "icon tooltip action primary",
  Interactions: "fold hover expand collapse",
};
export function SearchButton({ open }) {
  return (
    <Action className="doc-search" aria-label="Search docs" onClick={open}>
      <Search size={16} />
      Search docs <kbd>⌘ K</kbd>
    </Action>
  );
}
export function SearchDocs({ close, visit }) {
  const [query, set] = useState(""),
    [index, choose] = useState(0);
  const words = query.trim().toLowerCase().split(/\s+/);
  const results = pages.filter((p) =>
    words.every((w) =>
      [p.title, p.group, terms[p.title]].join(" ").toLowerCase().includes(w),
    ),
  );
  useEffect(() => {
    document
      .getElementById("match-" + index)
      ?.scrollIntoView({ block: "nearest" });
  }, [index, query]);
  return (
    <Dialog title="Search docs" variant="search-dialog" close={close}>
      <input
        className="field"
        autoFocus
        ref={React.useCallback((node) => {
          if (node) requestAnimationFrame(() => node.focus());
        }, [])}
        role="combobox"
        aria-label="Search documentation"
        aria-expanded="true"
        aria-controls="matches"
        aria-activedescendant={results.length ? "match-" + index : undefined}
        placeholder="Find a component, token or guide…"
        value={query}
        onChange={(e) => {
          set(e.target.value);
          choose(0);
        }}
        onKeyDown={(e) => {
          if (!results.length) return;
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            choose(
              (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) %
                results.length,
            );
          }
          if (e.key === "Enter") visit(results[index]);
        }}
      />
      <div id="matches" role="listbox" aria-label="Results">
        {results.map((p, i) => (
          <button
            key={p.id}
            role="option"
            tabIndex={-1}
            id={"match-" + i}
            aria-selected={index === i}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => visit(p)}
          >
            {p.title}
            <small>{p.group}</small>
          </button>
        ))}
      </div>
      {!results.length && <p>No results. Try “button” or “motion”.</p>}
      <small>↑ ↓ Navigate　 ↵ Open　 Esc Close</small>
    </Dialog>
  );
}
