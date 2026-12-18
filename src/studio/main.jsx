import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Dropdown } from "../kit/dropdown.jsx";
import { SearchDocs, SearchButton } from "./docs/search.jsx";
import { MoveCard } from "./docs/additions.jsx";
import { Docs, Example } from "./docs/docs.jsx";
import { Layouts } from "./layouts/layouts.jsx";
import { Action } from "../kit/action.jsx";
import { revealOnEntry } from "../kit/motion.js";
import {
  Icon,
  Navigation,
  Button,
  Segments,
  Toggle,
  Slider,
  Checkbox,
  Radio,
  Dialog,
} from "../kit/ui.jsx";
import {
  apply,
  defaults,
  options,
  accents,
  pack,
  parse,
} from "../kit/appearance.js";
import "../kit/forma.css";
import "./studio.css";
import { storage, readAppearance, readPicker } from "./storage.js";
import { configurePerch } from "../kit/perch.js";
function readPerch() {
  const saved = storage.read("perch");
  return {
    intensity: Number.isFinite(saved?.intensity)
      ? Math.max(0, Math.min(100, saved.intensity))
      : 50,
  };
}
const initial = readAppearance();
apply(initial);
const icon = (name) => <Icon name={name} size={16} />;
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
  const [volume, setVolume] = useState(65);
  const [liked, like] = useState(false),
    [enabled, enable] = useState(true),
    [view, setView] = useState("Weekly");
  return (
    <div className="samples">
      <Example
        title="Buttons"
        description="Give the main action the primary variant. Supply an accessible label for icon buttons. Hover or focus to read the tooltip."
        code={
          '<Button variant="primary" onClick={() => alert("Created")}>Create</Button>\n<Button onClick={() => alert("Details")}>Details</Button>'
        }
      >
        <div className="sample-content">
          <div className="row wrap">
            <Button
              variant="primary"
              tooltip="Create a new project"
              onClick={() => open("New project")}
            >
              {icon("lucide:plus")} Create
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
              <Icon
                name="lucide:heart"
                key={String(liked)}
                className={liked ? "forma-confirm" : "forma-pop"}
                size={17}
                filled={liked}
              />
            </Button>
          </div>
        </div>
      </Example>
      <Example
        title="Text input"
        description="Use the field class on a native input. Always provide a visible label or an accessible name."
        code={
          '<label>Project name<input className="field" placeholder="Untitled project" /></label>'
        }
      >
        <div className="sample-content">
          <label>
            Project name
            <input className="field" placeholder="Untitled project" />
          </label>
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
        title="Slider"
        description="Drag the thumb or use the arrow keys to adjust a number. Set min, max and step to define the range. The format function supplies the visible and spoken value."
        code={
          'const [volume, setVolume] = useState(65);\n\n<Slider label="Volume" value={volume} step={5} format={n => n + "%"} onChange={setVolume} />'
        }
      >
        <div className="sample-content">
          <Slider
            label="Volume"
            value={volume}
            step={5}
            format={(n) => n + "%"}
            onChange={setVolume}
          />
        </div>
      </Example>
      <Example
        title="Card"
        description="Hold the handle briefly, then drag the card within its frame. You can also focus the handle and use the arrow keys."
        code={
          '<Card label="Mountain view" onMove={delta => console.log(delta)}>Mountain view</Card>'
        }
      >
        <MoveCard>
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
                {icon("lucide:arrow-up-right")}
              </Button>
            </div>
          </div>
        </MoveCard>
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
  const styles = getComputedStyle(document.documentElement);
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      toast("Copied " + value);
    } catch {
      toast("Clipboard unavailable");
    }
  }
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
        "accent-ink",
        "accent-thumb",
        "panel",
        "radius",
        "control",
        "field",
        "pill",
      ].map((name) => {
        const variable = "--" + name;
        const reference = "var(" + variable + ")";
        const raw = styles.getPropertyValue(variable).trim();
        const value = /^#[0-9a-f]{3}$/i.test(raw)
          ? raw.replace(/[0-9a-f]/gi, (digit) => digit + digit)
          : raw;
        const color = value.startsWith("#");
        return (
          <div className="row token" key={name} ref={revealOnEntry}>
            <Action
              className="row token-name forma-press"
              aria-label={"Copy " + reference}
              tooltip={"Copy " + reference}
              onClick={() => copy(reference)}
            >
              <i
                aria-hidden="true"
                style={
                  color
                    ? { background: reference }
                    : { borderRadius: reference, background: "var(--soft)" }
                }
              />
              {variable}
            </Action>
            <Action
              className="row token-value forma-press"
              aria-label={"Copy " + variable + " value " + value}
              tooltip={"Copy " + value}
              onClick={() => copy(value)}
            >
              <code>{value}</code>
              {icon("lucide:copy")}
            </Action>
          </div>
        );
      })}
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
      select(location.hash === "#layouts" ? "Example" : "Docs");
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
  const [perch, setPerch] = useState(readPerch);
  useEffect(() => {
    configurePerch(perch);
  }, [perch]);
  function changePerch(change) {
    const next = { ...perch, ...change };
    setPerch(next);
    if (!storage.save("perch", next))
      toast("Feedback settings kept in this tab only");
  }
  const [picker, setPicker] = useState(readPicker);
  useEffect(
    () =>
      storage.subscribe(() => {
        const next = readAppearance();
        apply(next);
        set(next);
        setPicker(readPicker());
        setPerch(readPerch());
      }),
    [],
  );
  function choosePicker(style) {
    setPicker(style);
    if (!storage.save("picker", style))
      toast("Dropdown style kept in this tab only");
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
    const saved = storage.save("appearance", next);
    if (!saved) toast("Appearance kept in this tab only");
    return saved;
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
          <span className="brand-mark" aria-hidden="true" />
          Forma
        </Action>
        <div className="forma-tools" role="group" aria-label="Tools">
          <Button
            variant="icon"
            aria-label="Settings"
            tooltip="Appearance settings"
            onClick={() => open("Settings")}
          >
            {icon("lucide:settings")}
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
            {icon("lucide:download")}
          </Button>
        </div>
      </header>
      <Navigation
        sticky
        label="Studio"
        values={["Docs", "Example"]}
        value={tab}
        onChange={(v) => {
          select(v);
          if (v === "Example") location.hash = "layouts";
          else if (location.hash === "#layouts") location.hash = "";
        }}
        icons={["lucide:book-open", "lucide:panels-top-left"].map(icon)}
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
                choosePicker("Automatic");
                changePerch({ intensity: 50 });
              }}
            >
              {icon("lucide:rotate-ccw")}
            </Button>
          </div>

          <div className="appearance-fields">
            <div>
              Mode
              <Segments
                label="Mode"
                values={options.mode}
                icons={["lucide:monitor", "lucide:sun", "lucide:moon"].map(
                  icon,
                )}
                value={a.mode}
                onChange={(mode) => update({ mode })}
              />
            </div>
            <fieldset className="picker-preference">
              <legend>Dropdown style</legend>
              <div className="row between">
                {["Automatic", "Compact menu", "Picker sheet"].map((style) => (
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
                      <Icon
                        name="lucide:check"
                        className="forma-pop"
                        size={16}
                      />
                    )}
                  </Action>
                ))}
              </div>
            </div>
            <hr />
            {dropdown("headingFont", "Heading font")}
            {dropdown("bodyFont", "Body font")}
            <hr />
            <h3>Interaction feedback</h3>
            <Slider
              label="Perch intensity"
              value={perch.intensity}
              step={5}
              format={(n) => n + "%"}
              onChange={(intensity) => changePerch({ intensity })}
            />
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
              {icon("lucide:upload")}Import appearance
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
                  const saved = update(parse(await f.text()));
                  fail("");
                  if (saved) toast("Appearance imported");
                } catch {
                  fail("Choose a valid Forma v1 appearance file.");
                }
              }}
            />
            {error && <p role="alert">{error}</p>}
            <hr />
            <div className="row between wrap">
              <h3>Local storage</h3>
              <Button
                tooltip="Open the local storage guide"
                onClick={() => visit({ id: "local-storage" })}
              >
                View guide
              </Button>
            </div>
            <small>
              Settings and preview data stay in this browser. Export saves only
              your appearance.
            </small>
          </div>
        </Dialog>
      )}
      <main className="studio">
        {tab === "Docs" ? (
          <Docs
            appearance={a}
            update={update}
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
                  ? "Forma Studio 0.2.0 · A foundation for building interfaces with shared components, themes and motion."
                  : modal === "Forma Studio"
                    ? "Forma 0.2.0 · Adjust appearance to preview shared controls and layouts. Settings stay in this browser. Export and import transfer appearance only. Each site uses its own storage key. Select a token name to copy its CSS reference or its value to copy the literal."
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
