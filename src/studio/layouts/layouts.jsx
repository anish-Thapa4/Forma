import { Badge, Notice } from "../../kit/ui.jsx";
import React, { useState } from "react";
import {
  ArrowUpRight,
  Layers,
  ChevronDown,
  Clock3,
  Trophy,
  LayoutGrid,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Star,
} from "lucide-react";
import { Segments, Button } from "../../kit/ui.jsx";
import { Action } from "../../kit/action.jsx";
import { Arena } from "./arena.jsx";
import { PreviewHeader } from "./preview.jsx";
import { Folio, readNotes } from "./folio.jsx";
import "./layouts.css";

const apps = [
  {
    id: "Dashboard",
    name: "Arena",
    category: "Sports",
    description: "Follow your club and compare standings across three leagues.",
    icon: <Trophy size={26} />,
  },
  {
    id: "Workspace",
    name: "Folio",
    category: "Writing",
    description: "Write rich-text notes and keep them in a searchable library.",
    icon: <NotebookPen size={27} />,
  },
];
function readList(key) {
  try {
    const items = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(items))
      return [
        ...new Set(
          items.map((n) =>
            n === "Ludos" ? "Arena" : n === "NotesOnGo" ? "Folio" : n,
          ),
        ),
      ].filter((name) => apps.some((app) => app.name === name));
  } catch {}
  return [];
}
function DriveOnGo({ launch, recents, toast }) {
  const [query, search] = useState(""),
    [tab, setTab] = useState("All apps"),
    [stars, setStars] = useState(() => readList("forma:drive:favorites"));
  function favorite(name) {
    const next = stars.includes(name)
      ? stars.filter((n) => n !== name)
      : [...stars, name];
    setStars(next);
    try {
      localStorage.setItem("forma:drive:favorites", JSON.stringify(next));
    } catch {
      toast("Storage unavailable");
    }
  }
  const filtered = apps.filter(
    (app) =>
      (tab === "All apps" || stars.includes(app.name)) &&
      [app.name, app.category, app.description]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="drive forma-page">
      <PreviewHeader name="DriveOnGo" icon={<LayoutGrid size={21} />}>
        <Segments
          label="App filter"
          values={["All apps", "Favorites"]}
          value={tab}
          onChange={setTab}
        />
      </PreviewHeader>
      <div className="drive-search search">
        <Search size={17} />
        <input
          type="search"
          className="field"
          aria-label="Search apps"
          placeholder="Search apps by name or category"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <div className="directory">
        {filtered.map((app) => {
          const pinned = stars.includes(app.name);
          return (
            <section className="card app-card" key={app.id}>
              <div className="row between">
                <span className="app-icon">{app.icon}</span>
                <Button
                  variant="icon"
                  aria-label={"Favorite " + app.name}
                  aria-pressed={pinned}
                  tooltip={
                    (pinned
                      ? "Remove from favorites · "
                      : "Add to favorites · ") + app.name
                  }
                  onClick={() => favorite(app.name)}
                >
                  <Star size={17} fill={pinned ? "currentColor" : "none"} />
                </Button>
              </div>
              <h2>{app.name}</h2>
              <p>{app.description}</p>
              <div className="row between">
                <Badge>{app.category}</Badge>
                <Button
                  variant="primary"
                  aria-label={"Open " + app.name}
                  tooltip={"Open " + app.name + " in Forma"}
                  onClick={() => launch(app.id)}
                >
                  Open <ArrowUpRight size={15} />
                </Button>
              </div>
            </section>
          );
        })}
      </div>
      {!filtered.length && (
        <Notice title={query ? "No matching apps" : "No favorites yet"}>
          <p>
            {query
              ? "Try an app name or category."
              : "Star an app to keep it here."}
          </p>
          <Button
            onClick={() => {
              search("");
              setTab("All apps");
            }}
          >
            Show all apps
          </Button>
        </Notice>
      )}
      {!query && tab === "All apps" && recents.length > 0 && (
        <section className="recents">
          <h3 className="row">
            <Clock3 size={16} />
            Recently opened
          </h3>
          {recents.map((name) => {
            const app = apps.find((a) => a.name === name);
            return (
              <Action
                className="row"
                key={name}
                tooltip={"Return to " + name}
                onClick={() => launch(app.id)}
              >
                <span className="app-icon">{app.icon}</span>
                {name}
                <ArrowUpRight size={16} />
              </Action>
            );
          })}
        </section>
      )}
    </div>
  );
}
const shared = ["Buttons", "Text input", "Badge"];
const inventories = {
  Dashboard: [
    "Arena",
    ...shared,
    "Card",
    "Segmented control",
    "Dropdowns",
    "Progress",
    "Pagination",
    "Accordion",
  ],
  Workspace: [
    "Folio",
    "Buttons",
    "Text input",
    "Selection controls",
    "Dropdowns",
    "Feedback",
    "Progress",
    "Notice",
  ],
  Directory: [
    "DriveOnGo",
    ...shared,
    "Card",
    "Segmented control",
    "Notice",
    "Feedback",
  ],
};
export function Layouts({ picker, toast, draft, lastLayout }) {
  const [layout, setLayout] = useState(lastLayout.current);
  const [appName, ...components] = inventories[layout];
  const [notes, setNotes] = useState(() => draft.current?.notes ?? readNotes()),
    [selected, choose] = useState(draft.current?.selected ?? notes[0].id);
  const [auto, setAuto] = useState(!draft.current),
    [dirty, setDirty] = useState(!!draft.current);
  // Preserve manual-save work when Studio switches to Components or Tokens.
  React.useLayoutEffect(() => {
    draft.current = dirty ? { notes, selected } : null;
  }, [notes, selected, dirty, draft]);
  const [recents, setRecents] = useState(() => readList("forma:drive:recent"));
  function save(next, force = false) {
    setNotes(next);
    if (auto || force) {
      try {
        localStorage.setItem("forma:matchbook:v1", JSON.stringify(next));
        setDirty(false);
        return true;
      } catch {
        toast("Storage unavailable");
      }
    }
    setDirty(true);
    return false;
  }
  function launch(next) {
    const app = apps.find((a) => a.id === next);
    if (app) {
      const recent = [app.name, ...recents.filter((n) => n !== app.name)];
      setRecents(recent);
      try {
        localStorage.setItem("forma:drive:recent", JSON.stringify(recent));
      } catch {}
    }
    lastLayout.current = next;
    setLayout(next);
  }
  function report(title, summary) {
    const id = "ludos-" + title + "-" + summary;
    if (!notes.some((n) => n.id === id))
      save([{ id, title, body: summary + "\n\nMatch notes\n" }, ...notes]);
    choose(id);
    launch("Workspace");
  }
  const home = (
    <Button
      variant="icon"
      aria-label="Open DriveOnGo"
      tooltip="Open DriveOnGo"
      onClick={() => launch("Directory")}
    >
      <LayoutGrid size={16} />
    </Button>
  );
  return (
    <div className="layout-lab">
      <div className="layout-bar row">
        <Segments
          label="Layout"
          values={["Dashboard", "Workspace", "Directory"]}
          value={layout}
          onChange={launch}
        />
      </div>
      <details className="component-map">
        <summary title="View component documentation">
          <Layers size={16} />
          Components in {appName} <Badge>{components.length}</Badge>
          <ChevronDown size={15} />
        </summary>
        <nav aria-label={appName + " components"}>
          {components.map((title) => (
            <a
              key={title}
              href={"#" + title.toLowerCase().replaceAll(" ", "-")}
            >
              {title}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
      </details>
      <div className="layout-preview" key={layout}>
        {layout === "Dashboard" ? (
          <Arena {...{ picker, report, home }} />
        ) : layout === "Workspace" ? (
          <Folio
            {...{
              notes,
              selected,
              choose,
              save,
              auto,
              setAuto,
              dirty,
              toast,
              picker,
              home,
            }}
          />
        ) : (
          <DriveOnGo {...{ launch, recents, toast }} />
        )}
      </div>
    </div>
  );
}
