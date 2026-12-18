import { Reader } from "./reader.jsx";
import { previewSession, directoryStore, noteStore } from "../storage.js";
import {
  Icon,
  Badge,
  Notice,
  Button,
  Segments,
  Footer,
  EmptyState,
  SearchField,
  Loading,
  Skeleton,
} from "../../kit/ui.jsx";
import React, { useState } from "react";
import { revealOnEntry } from "../../kit/motion.js";
import { Action } from "../../kit/action.jsx";
import { Arena } from "./arena.jsx";
import { PreviewHeader } from "./preview.jsx";
import { readNotes } from "./notes.js";
import "./layouts.css";

const Folio = React.lazy(() => import("./folio.jsx"));

const apps = [
  {
    id: "Dashboard",
    name: "Arena",
    category: "Sports",
    description: "Follow your club and compare standings across three leagues.",
    icon: <Icon name="lucide:trophy" size={26} />,
  },
  {
    id: "Workspace",
    name: "Folio",
    category: "Writing",
    description: "Write rich-text notes and keep them in a searchable library.",
    icon: <Icon name="lucide:notebook-pen" size={27} />,
  },
];
function readList(field) {
  const items = (field === "favorites" ? previewSession : directoryStore).read(
    field,
  );
  return Array.isArray(items)
    ? [...new Set(items)].filter((name) =>
        apps.some((app) => app.name === name),
      )
    : [];
}
function DriveOnGo({ launch, recents, updateRecents, toast }) {
  const [cleared, setCleared] = useState(null);
  const [query, search] = useState(""),
    [tab, setTab] = useState("All apps"),
    [stars, setStars] = useState(() => readList("favorites"));
  React.useEffect(
    () => previewSession.subscribe(() => setStars(readList("favorites"))),
    [],
  );
  function favorite(name) {
    const next = stars.includes(name)
      ? stars.filter((n) => n !== name)
      : [...stars, name];
    setStars(next);
    if (!previewSession.save("favorites", next)) toast("Storage unavailable");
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
    <div className="drive app-directory forma-page">
      <PreviewHeader
        name="DriveOnGo"
        icon={<Icon name="lucide:layout-grid" size={21} />}
      >
        <Segments
          label="App filter"
          values={["All apps", "Favorites"]}
          value={tab}
          onChange={setTab}
        />
      </PreviewHeader>
      <SearchField
        className="drive-search"
        label="Search apps"
        value={query}
        onChange={search}
      />
      <div className="directory">
        {filtered.map((app) => {
          const pinned = stars.includes(app.name);
          return (
            <section className="card app-card" key={app.id} ref={revealOnEntry}>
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
                  <Icon
                    name="lucide:star"
                    size={17}
                    filled={pinned}
                    className={pinned ? "forma-confirm" : ""}
                  />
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
                  Open <Icon name="lucide:arrow-up-right" size={15} />
                </Button>
              </div>
            </section>
          );
        })}
      </div>
      {!filtered.length && (
        <EmptyState
          title={query ? "No matching apps" : "No favorites yet"}
          icon={
            query ? (
              <Icon name="lucide:search" size={22} />
            ) : (
              <Icon name="lucide:star" size={22} />
            )
          }
          action={
            <Button
              onClick={() => {
                search("");
                setTab("All apps");
              }}
            >
              Show all apps
            </Button>
          }
        >
          {query
            ? tab === "Favorites"
              ? "Try another search or look in all apps."
              : "Search by app name or category."
            : "Star an app to keep it here."}
        </EmptyState>
      )}
      {!query && tab === "All apps" && recents.length > 0 && (
        <section className="recents forma-fade">
          <h3 className="row">
            <Icon name="lucide:clock" size={16} />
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
                <Icon name="lucide:arrow-up-right" size={16} />
              </Action>
            );
          })}
        </section>
      )}
      {cleared && (
        <Notice title="Recent apps cleared" onDismiss={() => setCleared(null)}>
          <Button
            onClick={() => {
              updateRecents(cleared);
              setCleared(null);
            }}
          >
            Undo
          </Button>
        </Notice>
      )}
      <Footer>
        <span aria-live="polite">
          {filtered.length} of {apps.length} apps · {stars.length}{" "}
          {stars.length === 1 ? "favorite" : "favorites"}
        </span>
        {!query && tab === "All apps" && recents.length > 0 && (
          <Action
            tooltip="Clear recent apps on this device"
            onClick={() => {
              setCleared(recents);
              updateRecents([]);
            }}
          >
            Clear recents
          </Action>
        )}
      </Footer>
    </div>
  );
}
const shared = [
  "Icons",
  "Search",
  "Buttons",
  "Empty state",
  "Feedback",
  "Local storage",
];
const motion = ["Entrances", "Interactions", "Action feedback"];
const inventories = {
  Reader: [
    "Field notes",
    "AppShell",
    "ArticleHeader",
    "ReadingToolbar",
    "ReadingProgress",
    "TableOfContents",
    "InlineTerm",
    "PullQuote",
    "ChapterPager",
    "Quiz",
  ],
  Dashboard: [
    "Arena",
    ...shared,
    "Badge",
    "Card",
    "Navigation",
    "Dropdowns",
    "Progress",
    "Pagination",
    "Accordion",
    ...motion,
    "Transitions",
    "Staggered reveal",
  ],
  Workspace: [
    "Folio",
    ...shared,
    "Text input",
    "Breadcrumbs",
    "Loading",
    "Skeleton",
    "Selection controls",
    "Dropdowns",
    "Progress",
    "Notice",
    ...motion,
    "Transitions",
  ],
  Directory: [
    "DriveOnGo",
    ...shared,
    "Badge",
    "Footer",
    "Card",
    "Segmented control",
    "Notice",
    ...motion,
    "Staggered reveal",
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
  const [recents, setRecents] = useState(() => readList("recents"));
  React.useEffect(
    () => directoryStore.subscribe(() => setRecents(readList("recents"))),
    [],
  );
  function save(next, force = false) {
    setNotes(next);
    if (auto || force) {
      if (noteStore.save("notes", next)) {
        setDirty(false);
        return true;
      }
      toast("Notes kept in this tab only");
    }
    setDirty(true);
    return false;
  }
  function updateRecents(next) {
    setRecents(next);
    if (!directoryStore.save("recents", next)) toast("Storage unavailable");
  }
  function launch(next) {
    const app = apps.find((a) => a.id === next);
    if (app) {
      const recent = [app.name, ...recents.filter((n) => n !== app.name)];
      updateRecents(recent);
    }
    lastLayout.current = next;
    setLayout(next);
  }
  function report(title, summary) {
    const suffix = "-" + title + "-" + summary;
    const id =
      notes.find((note) => note.id.endsWith(suffix))?.id ?? "arena" + suffix;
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
      <Icon name="lucide:layout-grid" size={16} />
    </Button>
  );
  return (
    <div className="layout-lab">
      <div className="layout-bar row">
        <Segments
          label="Layout"
          values={["Dashboard", "Workspace", "Directory", "Reader"]}
          value={layout}
          onChange={launch}
        />
      </div>
      <details className="component-map">
        <summary title="View component documentation">
          <Icon name="lucide:layers" size={16} />
          Components in {appName} <Badge>{components.length}</Badge>
          <Icon name="lucide:chevron-down" size={15} />
        </summary>
        <nav aria-label={appName + " components"}>
          {components.map((title) => (
            <a
              key={title}
              href={"#" + title.toLowerCase().replaceAll(" ", "-")}
            >
              {title}
              <Icon name="lucide:arrow-up-right" size={14} />
            </a>
          ))}
        </nav>
      </details>
      <div className="layout-preview" key={layout}>
        {layout === "Reader" ? (
          <Reader />
        ) : layout === "Dashboard" ? (
          <Arena {...{ picker, report, home, toast }} />
        ) : layout === "Workspace" ? (
          <React.Suspense
            fallback={
              <div className="drive folio-loading">
                <Loading label="Opening Folio" />
                <Skeleton lines={6} />
              </div>
            }
          >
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
          </React.Suspense>
        ) : (
          <DriveOnGo {...{ launch, recents, updateRecents, toast }} />
        )}
      </div>
    </div>
  );
}
