import React, { useState } from "react";
import {
  SearchField,
  Loading,
  Skeleton,
  Navigation,
  Footer,
  Breadcrumbs,
  EmptyState,
  Badge,
  Notice,
  Accordion,
  Progress,
  Pagination,
  Button,
} from "../../kit/ui.jsx";

const items = [
  {
    title: "Where are notes stored?",
    content: "Notes stay in this browser on this device.",
  },
  { title: "Can I take a copy?", content: "Use Export plain text in Folio." },
];
export const extra = {
  Search: [
    "Pass the current query to value. Use onChange to filter your data as the user types. The clear button restores focus to the input.",
    'const [query, setQuery] = useState("");\n\n<SearchField label="Search files" value={query} onChange={setQuery} />',
  ],
  Navigation: [
    "Give each page a unique label. Keep the selected page in state and render its content below the navigation. Scroll down inside the example to collapse the navbar. Tap the current page or scroll up to expand it. Swipe across the bar to change pages.",
    'const [page, setPage] = useState("Clubs");\n\n<Navigation sticky label="League" values={["Clubs", "Table", "Stats"]} value={page} onChange={setPage} />\n<p>{page}</p>',
  ],
  Loading: [
    "Render the status while a request is pending. Name the task in label and replace the spinner with data or an error when it finishes. Use Progress when the total is known.",
    '<Loading label="Loading scores" />',
  ],
  Skeleton: [
    "Reserve space for text while a list loads. Set lines to the expected row count and replace the placeholder once the content arrives. Use Loading alongside it for a spoken status.",
    "<Skeleton lines={3} />",
  ],
  Breadcrumbs: [
    "List parent pages from the top level down. Supply a label and URL for each parent, then pass the current page title separately. For a panel such as Folio’s library, pass onClick instead of href.",
    '<Breadcrumbs items={[{ label: "Home", href: "./" }]} current="Clubs" />',
  ],
  Footer: [
    "Place the footer after your main content. Pass the site name as children and add links with distinct destinations. Leave links out for a simple credit.",
    '<Footer links={[{ label: "Help", href: "#help" }]}>My site</Footer>',
  ],
  "Empty state": [
    "Show this after a search or request finishes without results. Explain the next step and pass a button that lets the reader recover.",
    '<EmptyState title="No results" action={<Button onClick={() => location.reload()}>Retry</Button>}>Check your connection.</EmptyState>',
  ],
  Badge: [
    "Label a short status beside the item it describes. Keep the meaning in the text so it works without color.",
    "<Badge>Published</Badge>",
  ],
  Notice: [
    "Keep important feedback visible until the reader dismisses it. Omit onDismiss for a persistent notice.",
    'const [visible, setVisible] = useState(true);\n\n{visible && (\n  <Notice title="Offline" onDismiss={() => setVisible(false)}>\n    Changes are stored locally.\n  </Notice>\n)}',
  ],
  Accordion: [
    "Group related answers under short, unique titles. Activate a heading to expand its content.",
    "<Accordion items={" + JSON.stringify(items, null, 2) + "} />",
  ],
  Progress: [
    "Show completion for a task with a known total. Set max to the total number of steps.",
    '<Progress label="Importing notes" value={3} max={5} />',
  ],
  Pagination: [
    "Use one-based page numbers. Render the matching slice of your data whenever onChange fires.",
    "const [page, setPage] = useState(1);\n\n<Pagination page={page} total={5} onChange={setPage} />",
  ],
};
export function Live({ name }) {
  const [show, set] = useState(true),
    [n, change] = useState(3),
    [page, go] = useState(1);
  const region = React.useRef(null);
  const [section, setSection] = useState("Clubs");
  const [query, setQuery] = useState("");
  switch (name) {
    case "Search":
      return (
        <div className="sample-content">
          <SearchField label="Search files" value={query} onChange={setQuery} />
          <small role="status">
            {["Project notes", "Brand assets", "Weekly review"]
              .filter((item) =>
                item.toLowerCase().includes(query.toLowerCase()),
              )
              .join(" · ") || "No files found"}
          </small>
        </div>
      );
    case "Navigation":
      return (
        <div
          className="nav-scroll"
          role="region"
          aria-label="Navbar preview"
          ref={region}
          tabIndex={0}
        >
          <Navigation
            sticky
            scrollRef={region}
            label="League"
            values={["Clubs", "Table", "Stats"]}
            value={section}
            onChange={setSection}
          />
          <p className="forma-fade" key={section}>
            {
              {
                Clubs: "Oakridge FC · Harbor League",
                Table: "1. Oakridge FC · 32 points",
                Stats: "10 wins · 2 draws · 2 losses",
              }[section]
            }
          </p>
          {[
            "Oakridge FC",
            "Harbor United",
            "Westfield",
            "Grove City",
            "Summit FC",
            "Eastgate",
            "Atlas",
            "Seaside",
          ].map((club, i) => (
            <div key={club} className="row between">
              <b>
                {i + 1} · {club}
              </b>
              <small>
                {section === "Clubs"
                  ? "Harbor League"
                  : section === "Table"
                    ? 32 - i * 2 + " pts"
                    : 10 - i + " wins"}
              </small>
            </div>
          ))}
        </div>
      );
    case "Loading":
      return (
        <div className="row wrap">
          {["sm", "md", "lg"].map((size) => (
            <Loading
              key={size}
              size={size}
              label={
                { sm: "Saving", md: "Loading scores", lg: "Syncing notes" }[
                  size
                ]
              }
            />
          ))}
        </div>
      );
    case "Skeleton":
      return (
        <div className="sample-content">
          <Loading label="Loading notes" size="sm" />
          <Skeleton lines={3} />
        </div>
      );
    case "Footer":
      return (
        <Footer
          links={[
            { label: "Guide", href: "#getting-started" },
            { label: "Install", href: "#installation" },
          ]}
        >
          Forma Studio
        </Footer>
      );
    case "Breadcrumbs":
      return (
        <Breadcrumbs
          items={[
            { label: "Docs", href: "#getting-started" },
            { label: "Buttons", href: "#buttons" },
          ]}
          current="Breadcrumbs"
        />
      );
    case "Empty state":
      return show ? (
        <EmptyState
          title="No matching clubs"
          action={<Button onClick={() => set(false)}>Clear filters</Button>}
        >
          Try a different league or clear your filters.
        </EmptyState>
      ) : (
        <div className="row between">
          Oakridge FC <Button onClick={() => set(true)}>Apply filters</Button>
        </div>
      );
    case "Badge":
      return (
        <div className="row">
          Release notes <Badge>Published</Badge>
        </div>
      );
    case "Notice":
      return show ? (
        <Notice title="Offline" onDismiss={() => set(false)}>
          Changes are stored locally.
        </Notice>
      ) : (
        <Button onClick={() => set(true)}>Show notice</Button>
      );
    case "Accordion":
      return <Accordion items={items} />;
    case "Progress":
      return (
        <>
          <Progress label="Importing notes" value={n} max={5} />
          <Button onClick={() => change(n === 5 ? 0 : n + 1)}>
            {n === 5 ? "Reset" : "Advance"}
          </Button>
        </>
      );
    case "Pagination":
      return <Pagination page={page} total={5} onChange={go} />;
  }
}
