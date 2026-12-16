import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ChevronDown,
  Monitor,
  Sun,
  Moon,
  Check,
  Plus,
  ArrowUpRight,
  Download,
  Upload,
  RotateCcw,
  CircleHelp,
  Settings,
  BookOpen,
  PanelsTopLeft,
  SwatchBook,
  Heart,
  Search,
  Copy,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { Dropdown } from "./dropdown.jsx";
import { SearchDocs, SearchButton } from "./search";
import { Docs, Example } from "./docs.jsx";
import { Layouts } from "./layouts.jsx";
import { Action } from "./action.jsx";
import { revealOnEntry, scrollBehavior } from "./motion.js";
import {
  Navigation,
  Button,
  Segments,
  Toggle,
  Checkbox,
  Radio,
  Dialog,
} from "./ui";
import {
  apply,
  load,
  defaults,
  options,
  accents,
  pack,
  parse,
} from "./appearance";
import "./forma.css";
import "./studio.css";
const key = "forma:preferences:v1",
  initial = load(key);
apply(initial);
const icon = (I) => <I size={16} strokeWidth={1.8} />;
function Placeholder() {
  return (
    <svg
      className="placeholder-image"
      viewBox="0 0 360 160"
      role="img"
      aria-label="Mountain landscape placeholder"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="160" fill="var(--accent)" />
      <circle cx="254" cy="51" r="20" fill="var(--surface)" opacity=".9" />
      <path
        d="M0 107 48 66 149 132 205 73 304 160H0Z"
        fill="currentColor"
        opacity=".22"
      />
      <path
        d="M0 149 124 40 218 125 303 80 360 124V160H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
function Components({ open, toast }) {
  const [liked, like] = useState(false),
    [enabled, enable] = useState(true),
    [view, setView] = useState("Weekly"),
    [query, setQuery] = useState("");
  return (
    <div className="samples">
      <Example
        title="Buttons"
        description="Give the main action the primary variant. Supply an accessible label for icon buttons. Hover or focus to read the tooltip."
        code={
          '<Button variant="primary" onClick={createProject}>Create</Button>\n<Button onClick={showDetails}>Details</Button>'
        }
      >
        <div className="sample-content">
          <div className="row wrap">
            <Button
              variant="primary"
              tooltip="Create a new project"
              onClick={() => open("New project")}
            >
              {icon(Plus)} Create
            </Button>
            <Button
              tooltip="View button details"
              onClick={() => open("Button details")}
            >
              Details
            </Button>
            <Button
              aria-label="Favorite"
              tooltip={liked ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={liked}
              variant="icon"
              onClick={() => like(!liked)}
            >
              <Heart
                key={String(liked)}
                className="forma-pop"
                size={17}
                fill={liked ? "currentColor" : "none"}
              />
            </Button>
          </div>
        </div>
      </Example>
      <Example
        title="Text input"
        description="Use the field class on a native input. Always provide a visible label or an accessible name."
        code={
          '<input className="field" type="search" aria-label="Search components" />'
        }
      >
        <div className="sample-content">
          <div className="search">
            {icon(Search)}
            <input
              className="field"
              type="search"
              placeholder="Search components…"
              aria-label="Search components"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {query && (
            <small>
              {[
                "Buttons",
                "Text input",
                "Selection controls",
                "Card",
                "Segmented control",
                "Dialog",
              ]
                .filter((x) => x.toLowerCase().includes(query.toLowerCase()))
                .join(", ") || "No matches"}
            </small>
          )}
        </div>
      </Example>
      <Example
        title="Selection controls"
        description="Use a toggle for an immediate setting, a checkbox for a separate choice and grouped radios for mutually exclusive options."
        code={
          'const [on, setOn] = useState(true);\n\n<Toggle label="Notifications" value={on} onChange={setOn} />\n<label>Remember me <Checkbox defaultChecked /></label>\n<label>Email <Radio name="channel" defaultChecked /></label>\n<label>Push <Radio name="channel" /></label>'
        }
      >
        <div className="sample-content">
          <div className="row between">
            Notifications
            <Toggle label="Notifications" value={enabled} onChange={enable} />
          </div>
          <label className="row between">
            Remember me
            <Checkbox defaultChecked />
          </label>
          <label className="row between">
            Email digest
            <Radio name="option" defaultChecked />
          </label>
          <label className="row between">
            Push alerts
            <Radio name="option" />
          </label>
        </div>
      </Example>
      <Example
        title="Card"
        description="Group related content on a surface. Use the panel class for a larger container with a shadow."
        code={
          '<article className="card">\n  <h3>Mountain view</h3>\n  <p>Image placeholder</p>\n</article>'
        }
      >
        <div className="sample-content">
          <Placeholder />
          <div className="row between">
            <div>
              <h2>Mountain view</h2>
              <p>Image placeholder</p>
            </div>
            <Button
              variant="icon forma-nudge-hover"
              aria-label="Preview image"
              onClick={() => open("Mountain view")}
            >
              {icon(ArrowUpRight)}
            </Button>
          </div>
        </div>
      </Example>
      <Example
        title="Segmented control"
        description="Keep a small set of alternatives visible. Pass the current selection and update it through onChange."
        code={
          'const [view, setView] = useState("Weekly");\n\n<Segments label="Frequency" values={["Daily", "Weekly", "Monthly"]}\n  value={view} onChange={setView} />'
        }
      >
        <div className="sample-content">
          <Segments
            label="Frequency"
            values={["Daily", "Weekly", "Monthly"]}
            value={view}
            onChange={setView}
          />
        </div>
      </Example>
      <Example
        title="Feedback"
        description="Use a dialog for an action that needs attention. Use a status region for brief confirmations. Escape dismisses the dialog and restores focus."
        code={
          'const [open, setOpen] = useState(false);\n\n<Button onClick={() => setOpen(true)}>Open dialog</Button>\n{open && <Dialog title="Details" close={() => setOpen(false)}>\n  Your changes are saved.\n</Dialog>}'
        }
      >
        <div className="sample-content">
          <div className="row wrap">
            <Button
              tooltip="Preview a dialog"
              onClick={() => open("Example dialog")}
            >
              Open dialog
            </Button>
            <Button
              tooltip="Preview a notification"
              onClick={() => toast("Changes saved")}
            >
              Show toast
            </Button>
          </div>
        </div>
      </Example>
    </div>
  );
}
function Tokens({ toast }) {
  return (
    <section className="card token-list">
      {[
        "bg",
        "surface",
        "soft",
        "ink",
        "muted",
        "line",
        "active",
        "on-active",
        "accent",
        "panel",
        "radius",
        "control",
        "field",
        "pill",
      ].map((x) => (
        <Action
          ref={revealOnEntry}
          className="row token forma-press"
          tooltip={"Copy --" + x}
          key={x}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText("var(--" + x + ")");
              toast("Copied --" + x);
            } catch {
              toast("Clipboard unavailable");
            }
          }}
        >
          <i style={{ background: "var(--" + x + ")" }} />
          --{x}
          <code>
            {getComputedStyle(document.documentElement).getPropertyValue(
              "--" + x,
            )}
          </code>
          {icon(Copy)}
        </Action>
      ))}
    </section>
  );
}
function Studio() {
  const [a, set] = useState(initial),
    [tab, select] = useState("Docs"),
    [modal, open] = useState(""),
    [message, notify] = useState(""),
    [error, fail] = useState("");
  const [active, setActive] = useState(() => location.hash.slice(1));
  useEffect(() => {
    function route() {
      setActive(location.hash.slice(1));
      select(location.hash === "#layouts" ? "Layouts" : "Docs");
    }
    function keys(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open("Search");
      }
    }
    route();
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  function visit(page) {
    open("");
    select("Docs");
    location.hash = page.id;
    setActive(page.id);
    window.scrollTo(0, 0);
  }
  const draft = React.useRef(null);
  const lastLayout = React.useRef("Dashboard");
  const [picker, setPicker] = useState(() => {
    try {
      return ["Picker sheet", "Ludos"].includes(
        localStorage.getItem("forma:picker"),
      )
        ? "Picker sheet"
        : "Compact menu";
    } catch {
      return "Compact menu";
    }
  });
  function choosePicker(style) {
    setPicker(style);
    try {
      localStorage.setItem("forma:picker", style);
    } catch {
      toast("Storage unavailable");
    }
  }
  const timer = React.useRef();
  function toast(msg) {
    notify(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => notify(""), 2400);
  }
  function update(change) {
    const next = { ...a, ...change };
    apply(next);
    set(next);
    try {
      localStorage.setItem(key, pack(next));
    } catch {
      toast("Storage unavailable");
    }
  }
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)"),
      sync = () => {
        apply(a);
        set({ ...a });
      };
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [a]);
  function dropdown(k, label) {
    return (
      <Dropdown
        label={label}
        variant={picker}
        value={a[k]}
        values={options[k]}
        onChange={(v) => update({ [k]: v })}
        descriptions={{
          Classic: "Rounded surfaces and soft shadows",
          Frosted: "Translucent panels and gradients",
          Brutalism: "Bold borders and sharp corners",
          Terrace: "Pitch greens and ivory",
          Gazette: "Warm paper and ink",
        }}
      />
    );
  }
  return (
    <>
      <header className="forma-masthead">
        <Action
          className="brand row forma-press"
          aria-label="About Forma Studio"
          onClick={() => open("About Forma Studio")}
        >
          <svg width="38" height="38" viewBox="0 0 30 30" fill="currentColor">
            <path d="M2 2H29L23 10H2ZM2 12H22L16 20H2ZM2 22H14L8 29H2Z" />
          </svg>
          Forma
        </Action>
        <div className="forma-tools" role="group" aria-label="Tools">
          <Button
            variant="icon"
            aria-label="Help"
            onClick={() => open("Forma Studio")}
          >
            {icon(CircleHelp)}
          </Button>
          <Button
            variant="icon"
            aria-label="Settings"
            tooltip="Appearance settings"
            onClick={() => open("Settings")}
          >
            {icon(Settings)}
          </Button>
          <Button
            variant="icon"
            aria-label="Export"
            tooltip="Export appearance"
            onClick={() => {
              const link = document.createElement("a");
              link.href =
                "data:application/json;charset=utf-8," +
                encodeURIComponent(pack(a));
              link.download = "forma.json";
              link.click();
            }}
          >
            {icon(Download)}
          </Button>
        </div>
      </header>
      <Navigation
        sticky
        label="Studio"
        values={["Docs", "Layouts"]}
        value={tab}
        onChange={(v) => {
          select(v);
          location.hash = v === "Layouts" ? "layouts" : "getting-started";
        }}
        icons={[BookOpen, PanelsTopLeft].map(icon)}
      />

      {modal === "Settings" && (
        <Dialog title="Settings" variant="settings" close={() => open("")}>
          <div className="row between">
            <h3>Appearance</h3>
            <Button
              variant="icon forma-spin-hover"
              aria-label="Reset appearance"
              onClick={() => {
                update(defaults);
                choosePicker("Compact menu");
              }}
            >
              {icon(RotateCcw)}
            </Button>
          </div>

          <div className="appearance-fields">
            <div>
              Mode
              <Segments
                label="Mode"
                values={options.mode}
                icons={[Monitor, Sun, Moon].map(icon)}
                value={a.mode}
                onChange={(mode) => update({ mode })}
              />
            </div>
            <fieldset className="picker-preference">
              <legend>Dropdown style</legend>
              <div className="row between">
                {["Compact menu", "Picker sheet"].map((style) => (
                  <label key={style} className="row">
                    <Radio
                      name="dropdown-style"
                      checked={picker === style}
                      onChange={() => choosePicker(style)}
                    />
                    {style}
                  </label>
                ))}
              </div>
            </fieldset>
            {dropdown("design", "Preset")}
            <div>
              Accent
              <div className="row between colors">
                {options.accent.map((v) => (
                  <Action
                    className="forma-press"
                    style={{ background: accents[v] }}
                    key={v}
                    aria-label={v}
                    tooltip={"Use " + v + " accent"}
                    aria-pressed={a.accent === v}
                    onClick={() => update({ accent: v })}
                  >
                    {a.accent === v && (
                      <Check className="forma-pop" size={16} />
                    )}
                  </Action>
                ))}
              </div>
            </div>
            <hr />
            {dropdown("headingFont", "Heading font")}
            {dropdown("bodyFont", "Body font")}
            <div className="row between">
              Reduce motion
              <Toggle
                label="Reduce motion"
                value={a.still}
                onChange={(still) => update({ still })}
              />
            </div>
            <hr />
            <Button
              tooltip="Import appearance from JSON"
              onClick={() => document.getElementById("file").click()}
            >
              {icon(Upload)}Import appearance
            </Button>
            <input
              hidden
              type="file"
              id="file"
              accept=".json"
              onChange={async (e) => {
                const f = e.target.files[0];
                if (!f) return;
                e.target.value = "";
                try {
                  update(parse(await f.text()));
                  fail("");
                  toast("Appearance imported");
                } catch {
                  fail("Choose a valid Forma v1 appearance file.");
                }
              }}
            />
            {error && <p role="alert">{error}</p>}
          </div>
        </Dialog>
      )}
      <main className="studio">
        {tab === "Docs" ? (
          <Docs
            active={active}
            toast={toast}
            search={<SearchButton open={() => open("Search")} />}
            tokens={<Tokens toast={toast} />}
            picker={picker}
          >
            <Components open={open} toast={toast} />
          </Docs>
        ) : (
          <div className="forma-page app-guide">
            <h1>Layouts</h1>
            <Layouts
              lastLayout={lastLayout}
              draft={draft}
              picker={picker}
              toast={toast}
            />
          </div>
        )}
      </main>
      {modal === "Search" && (
        <SearchDocs close={() => open("")} visit={visit} />
      )}
      {modal && modal !== "Search" && modal !== "Settings" && (
        <Dialog title={modal} close={() => open("")}>
          {(dismiss) =>
            modal === "New project" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  dismiss();
                  toast("Project created in preview");
                }}
              >
                <label>
                  Project name
                  <input className="field my-4" required />
                </label>
                <Button
                  variant="primary"
                  type="submit"
                  tooltip="Create preview project"
                >
                  Create
                </Button>
              </form>
            ) : modal === "Mountain view" ? (
              <Placeholder />
            ) : (
              <p>
                {modal === "About Forma Studio"
                  ? "Forma Studio 0.1.0 · Shared design system for Ludos, NotesOnGo and future applications."
                  : modal === "Forma Studio"
                    ? "Forma 0.1.0 · Adjust appearance to preview shared controls and layouts. Settings stay in this browser. Export and import transfer appearance only. Layouts stores preview notes, followed clubs, favorites and recent apps in this browser. Select a token to copy its CSS reference."
                    : modal === "Button details"
                      ? "Secondary buttons use a surface fill, a fine border and the current text color."
                      : "Press Escape or use the close button to return to the preview."}
              </p>
            )
          }
        </Dialog>
      )}
      <div role="status" className={message ? "forma-fade" : undefined}>
        {message}
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<Studio />);
