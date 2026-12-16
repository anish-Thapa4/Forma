import React, { useState, useEffect } from "react";
import { Check, Copy, RotateCcw, BookOpen, ChevronDown } from "lucide-react";
import { Button, Segments } from "../../kit/ui.jsx";
import { Dropdown } from "../../kit/dropdown.jsx";
import { revealOnEntry } from "../../kit/motion.js";

import { extra, Live } from "./reference.jsx";
const kit = "https://anish-thapa4.github.io/Forma/kit/";
const Notification = React.createContext(() => {});
const Current = React.createContext("");
const groups = [
  ["Introduction", ["Getting started", "Installation"]],
  ["Foundations", ["Design tokens", "Typography"]],
  [
    "Components",
    [
      "Buttons",
      "Text input",
      "Selection controls",
      "Card",
      "Segmented control",
      "Feedback",
      "Dropdowns",
      ...Object.keys(extra),
    ],
  ],
  [
    "Motion",
    ["Entrances", "Staggered reveal", "Interactions", "Reduced motion"],
  ],
];
const slug = (s) => s.toLowerCase().replaceAll(" ", "-");
export const pages = groups.flatMap(([group, links]) =>
  links.map((title) => ({ title, id: slug(title), group })),
);
export function Code({ children, lang = "jsx" }) {
  const notify = React.useContext(Notification);
  const [status, set] = useState("Copy code");
  return (
    <div className="snippet">
      <div className="row between">
        <span>{lang}</span>
        <Button
          variant="icon"
          aria-label={status}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(children);
              set("Copied");
              notify("Code copied");
            } catch {
              set("Select text to copy");
              notify("Clipboard unavailable");
            }
            setTimeout(() => set("Copy code"), 1600);
          }}
        >
          {status === "Copied" ? <Check size={15} /> : <Copy size={15} />}
        </Button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}
export function Example({ title, description, code, children }) {
  if (React.useContext(Current) !== title) return null;
  return (
    <section className="example">
      <p>{description}</p>
      <div className="demo">{children}</div>
      <Code>{code}</Code>
    </section>
  );
}
function Motions() {
  const current = React.useContext(Current);
  const [run, replay] = useState(0),
    [effect, choose] = useState("Settle"),
    [batch, again] = useState(0),
    [fold, expand] = useState(false);
  const name = effect.toLowerCase();
  const rerun = (fn) => (
    <Button aria-label="Replay animation" onClick={() => fn((n) => n + 1)}>
      <RotateCcw size={14} />
      Replay
    </Button>
  );
  return (
    <>
      <Example
        title="Entrances"
        description="Use settle for panels, focus for short headings, pop for status icons and fade for quiet feedback. Choose an effect and replay it to compare timing."
        code={'<div key={revision} className="forma-' + name + '">Saved</div>'}
      >
        <Segments
          label="Entrance"
          values={["Settle", "Focus", "Pop", "Fade"]}
          value={effect}
          onChange={choose}
        />
        <div className="stage">
          <b key={effect + run} className={"motion-tile forma-" + name}>
            <Check size={17} />
            Saved
          </b>
        </div>
        {rerun(replay)}
      </Example>
      <Example
        title="Staggered reveal"
        description="Attach revealOnEntry to each new row. Visible items enter 24 ms apart, with a maximum delay of 192 ms. Stable keys keep existing rows still."
        code={
          'import { revealOnEntry } from "./motion.js";\n\n{items.map(item => (\n  <div key={item.id} ref={revealOnEntry}>{item.name}</div>\n))}'
        }
      >
        <div key={batch} className="stage">
          {["Plan", "Write", "Review", "Publish"].map((v) => (
            <b className="motion-tile" ref={revealOnEntry} key={v}>
              {v}
            </b>
          ))}
        </div>
        {rerun(again)}
      </Example>
      <Example
        title="Interactions"
        description="Toggle details to animate a height change in the flow of the page. Keep the panel mounted and make hidden controls inert. Hover over the reset icon to see its rotation."
        code={
          '<Button aria-expanded={open} onClick={() => setOpen(!open)}>\n  Details\n</Button>\n<div className="forma-fold" data-open={open} inert={!open}>\n  <div>Additional details</div>\n</div>'
        }
      >
        <div className="row">
          <Button aria-expanded={fold} onClick={() => expand(!fold)}>
            Details <ChevronDown size={15} />
          </Button>
          <Button
            variant="icon forma-spin-hover"
            aria-label="Reset details"
            onClick={() => expand(false)}
          >
            <RotateCcw size={16} />
          </Button>
        </div>
        <div className="forma-fold" data-open={fold} inert={!fold}>
          <div>
            <p>Opens in 260 ms and closes in 155 ms.</p>
          </div>
        </div>
      </Example>
      {current === "Reduced motion" && (
        <>
          <p>
            Use the gear to enable Reduce motion. The operating system
            preference also disables motion. Use the same check before starting
            custom animations.
          </p>
          <Code lang="js">
            {
              'import { reducedMotion } from "./motion.js";\n\nif (!reducedMotion()) playAnimation();'
            }
          </Code>
        </>
      )}{" "}
    </>
  );
}
export function Docs({ children, tokens, picker, toast, search, active }) {
  const [menu, toggle] = useState(false);
  const [fruit, update] = useState("Weekly");
  const index = Math.max(
    0,
    pages.findIndex((p) => p.id === active),
  );
  const { title, group } = pages[index];
  useEffect(() => {
    document.title = title + " · Forma Docs";
    window.scrollTo(0, 0);
    const link = document.querySelector(".doc-index [aria-current]");
    if (link)
      link.closest(".doc-index").scrollTop = Math.max(0, link.offsetTop - 300);
    return () => {
      document.title = "Forma Studio";
    };
  }, [title]);
  return (
    <div className="docs forma-page">
      <div className="doc-index">
        {search}
        <Button aria-expanded={menu} onClick={() => toggle(!menu)}>
          <BookOpen size={16} />
          Browse docs <ChevronDown size={15} />
        </Button>
        <nav aria-label="Documentation" data-open={menu}>
          {groups.map(([name, links]) => (
            <div key={name}>
              <b>{name}</b>
              {links.map((v) => (
                <a
                  key={v}
                  href={"#" + slug(v)}
                  aria-current={title === v ? "page" : undefined}
                  onClick={() => toggle(false)}
                >
                  {v}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <Notification.Provider value={toast}>
        <Current.Provider value={title}>
          <article className="guide" key={title}>
            <span className="eyebrow">Forma / {group}</span>
            <h1>{title}</h1>
            {title === "Getting started" && (
              <>
                <p className="intro">
                  Forma is a shared set of React controls, CSS tokens and motion
                  patterns for building consistent interfaces.
                </p>
                <p>
                  Try the examples below. Use the gear to change the theme, then
                  open Layouts to see the same choices in Arena, Folio and
                  DriveOnGo.
                </p>
              </>
            )}
            {title === "Installation" && (
              <>
                <h2>Use Forma from GitHub Pages</h2>
                <p>
                  Load the shared styles and components from anish-thapa4/Forma.
                  Updates arrive when the GitHub Pages workflow publishes a new
                  build.
                </p>
                <h3>Plain HTML</h3>
                <p>
                  Put the stylesheet in the head and the remaining lines in the
                  body. The module includes React and the default theme. Each
                  mount only replaces the contents of its target.
                </p>
                <Code lang="html">{`<link rel="stylesheet" href="${kit}forma.css">

<div id="welcome"></div>
<script type="module">
  import { h, createRoot, Button } from "${kit}forma.js";

  const root = createRoot(document.getElementById("welcome"));
  root.render(h(Button, {
    variant: "primary",
    onClick: () => root.render(h("p", null, "Welcome to Forma!"))
  }, "Get started"));
</script>`}</Code>
                <p>
                  For styles alone, keep the link and use classes such as btn
                  primary or card. Forma includes global typography and a
                  Tailwind reset. Check existing pages for styling changes.
                  Hosted URLs follow the latest deployment.
                </p>
                <h2>Local React integration</h2>
                <p>
                  For an existing React tree, share the app’s React runtime with
                  the components. The hosted module runs its own React root.
                </p>
                <p>
                  Use React 19 and Tailwind CSS 4. Copy src/kit into your
                  project as forma, including the components folder. Import the
                  stylesheet once at your app entry point.
                </p>
                <Code lang="files">
                  {
                    "forma/\n  components/     (all JSX and CSS folders)\n  forma.css       base.css       motion.css     motion.js\n  appearance.js   action.jsx     ui.jsx     dropdown.jsx"
                  }
                </Code>
                <Code lang="sh">
                  {
                    "npm install lucide-react @fontsource-variable/instrument-sans \\\n  @fontsource-variable/bricolage-grotesque @fontsource-variable/inter \\\n  @fontsource-variable/manrope @fontsource-variable/dm-sans \\\n  @fontsource-variable/source-serif-4"
                  }
                </Code>
                <p>
                  Apply saved preferences before rendering in the browser. The
                  following examples use imports relative to the Forma
                  directory.
                </p>
                <Code>
                  {
                    'import React, { useState } from "react";\nimport "./forma.css";\nimport { apply, load } from "./appearance.js";\nimport { Button, Checkbox, Radio, Toggle, Segments, Dialog } from "./ui.jsx";\nimport { Dropdown } from "./dropdown.jsx";\n\napply(load("my-app:appearance"));\n\nexport function Welcome() {\n  return <Button variant="primary">Get started</Button>;\n}'
                  }
                </Code>
              </>
            )}
            {title === "Design tokens" && (
              <>
                <p>
                  Use semantic variables so a preset change updates every
                  surface. Select a row to copy its CSS reference. Values
                  reflect the current appearance.
                </p>
                {tokens}
                <Code lang="css">
                  {
                    ".summary {\n  background: var(--surface);\n  color: var(--ink);\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n}"
                  }
                </Code>
              </>
            )}
            {title === "Typography" && (
              <>
                <p>
                  Use h1 for the page title, h2 for sections and h3 for
                  subsections. Use the body face for controls and supporting
                  text. Both faces can be changed in Settings.
                </p>
                <Code lang="css">
                  {
                    ".headline { font: 700 24px/32px var(--heading-face); }\n.caption { font: 400 13px/18px var(--body-face); }"
                  }
                </Code>
              </>
            )}
            {extra[title] && (
              <Example
                title={title}
                description={extra[title][0]}
                code={
                  "import { " +
                  title +
                  ' } from "./ui.jsx";\n\n' +
                  extra[title][1]
                }
              >
                <Live name={title} />
              </Example>
            )}
            {children}
            <Example
              title="Dropdowns"
              description="Use Compact menu for short lists or Picker sheet for longer choices. Switch styles in Settings to compare the two."
              code={
                'const [value, setValue] = useState("Weekly");\n\n<Dropdown label="Schedule" variant="' +
                picker +
                '"\n  values={["Daily", "Weekly", "Monthly"]}\n  value={value} onChange={setValue} />'
              }
            >
              <Dropdown
                label="Schedule"
                variant={picker}
                values={["Daily", "Weekly", "Monthly"]}
                value={fruit}
                onChange={update}
              />
            </Example>
            <Motions />
            {title === "Getting started" && (
              <div className="start-links">
                {["Installation", "Design tokens", "Buttons", "Entrances"].map(
                  (v, i) => (
                    <a key={v} href={"#" + slug(v)}>
                      <b>{v} ↗</b>
                      <small>
                        {
                          [
                            "Set up React and Tailwind",
                            "Explore colors and spacing",
                            "Try interactive controls",
                            "Replay motion examples",
                          ][i]
                        }
                      </small>
                    </a>
                  ),
                )}
              </div>
            )}
            <nav aria-label="Guide pages" className="page-links">
              {[index - 1, index + 1].map(
                (i) =>
                  pages[i] && (
                    <a key={i} href={"#" + pages[i].id}>
                      <small>{i < index ? "← Previous" : "Next →"}</small>
                      {pages[i].title}
                    </a>
                  ),
              )}
            </nav>
          </article>
        </Current.Provider>
      </Notification.Provider>
    </div>
  );
}
