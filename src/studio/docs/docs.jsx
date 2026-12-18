import React, { useState, useEffect } from "react";
import { Icon, Button, Segments } from "../../kit/ui.jsx";
import { Dropdown } from "../../kit/dropdown.jsx";
import { revealOnEntry } from "../../kit/motion.js";

import { Icons } from "./icons.jsx";
import { MotionExamples } from "./motion-examples.jsx";
import {
  installCommand,
  ProjectSetup,
  PageLayouts,
  LaunchGuide,
} from "./setup.jsx";
import { StorageGuide } from "./storage-guide.jsx";
import { DeveloperFAQ } from "./faq.jsx";
import { Arguments } from "./arguments.jsx";
import { Themes, additions, Addition } from "./additions.jsx";
import { extra, Live } from "./reference.jsx";
import { kit, exampleCode, hasExample } from "./snippets.js";
const Notification = React.createContext(() => {});
const Current = React.createContext("");
const groups = [
  [
    "Introduction",
    [
      "Getting started",
      "Installation",
      "Project setup",
      "Page layouts",
      "Launch checklist",
    ],
  ],
  [
    "Foundations",
    ["Themes", "Design tokens", "Typography", "Icons", "Local storage"],
  ],
  [
    "Components",
    [
      "Buttons",
      "Text input",
      "Selection controls",
      "Slider",
      "Card",
      "Segmented control",
      "Feedback",
      "Dropdowns",
      ...Object.keys(extra),
      ...Object.keys(additions),
    ],
  ],
  [
    "Motion",
    [
      "Entrances",
      "Transitions",
      "Staggered reveal",
      "Interactions",
      "Action feedback",
      "Reduced motion",
    ],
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
          {status === "Copied" ? (
            <Icon name="lucide:check" className="forma-confirm" size={15} />
          ) : (
            <Icon name="lucide:copy" size={15} />
          )}
        </Button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}
export function Example({ title, description, code, children }) {
  const [format, setFormat] = useState("React / Next.js");
  const browser = format === "HTML / JavaScript";
  if (React.useContext(Current) !== title) return null;
  return (
    <section className="example">
      <p>{description}</p>
      <div className="demo">{children}</div>
      {hasExample(title) ? (
        <>
          <div className="code-choice">
            <Segments
              label="Code format"
              values={["React / Next.js", "HTML / JavaScript"]}
              value={format}
              onChange={setFormat}
            />
            <a href="#installation">
              Setup guide <Icon name="lucide:arrow-up-right" size={14} />
            </a>
          </div>
          <small>
            {browser
              ? "Use a separate mount in your HTML. New controls require the updated kit to be deployed."
              : "Save as Demo.jsx or Demo.tsx. In Vite you can omit the first “use client” line."}
          </small>
          <Code key={format} lang={browser ? "html" : "tsx"}>
            {exampleCode(title, code, browser)}
          </Code>
        </>
      ) : (
        <Code lang={additions[title] ? "tsx" : "jsx"}>
          {additions[title] ? exampleCode(title, code, false) : code}
        </Code>
      )}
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
      <Icon name="lucide:rotate-ccw" size={14} />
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
            <Icon name="lucide:check" size={17} />
            Saved
          </b>
        </div>
        {rerun(replay)}
      </Example>
      <Example
        title="Staggered reveal"
        description="Attach revealOnEntry to each new row. Visible items enter 24 ms apart, with a maximum delay of 192 ms. Stable keys keep existing rows still."
        code={
          'import { revealOnEntry } from "@anish-thapa4/forma";\n\n{items.map(item => (\n  <div key={item.id} ref={revealOnEntry}>{item.name}</div>\n))}'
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
            Details <Icon name="lucide:chevron-down" size={15} />
          </Button>
          <Button
            variant="icon forma-spin-hover"
            aria-label="Reset details"
            onClick={() => expand(false)}
          >
            <Icon name="lucide:rotate-ccw" size={16} />
          </Button>
        </div>
        <div className="forma-fold" data-open={fold} inert={!fold}>
          <div>
            <p>Opens in 260 ms and closes in 155 ms.</p>
          </div>
        </div>
      </Example>
      <MotionExamples title={current} Code={Code} />
      {current === "Reduced motion" && (
        <>
          <p>
            Use the gear to enable Reduce motion. The operating system
            preference also disables motion. Use the same check before starting
            custom animations.
          </p>
          <Code lang="js">
            {
              'import { reducedMotion } from "@anish-thapa4/forma";\n\nif (!reducedMotion()) playAnimation();'
            }
          </Code>
        </>
      )}{" "}
    </>
  );
}
export function Docs({
  appearance,
  update: applyTheme,
  children,
  tokens,
  picker,
  toast,
  search,
  active,
}) {
  const [menu, toggle] = useState(false);
  const [fruit, update] = useState("Weekly");
  const index = Math.max(
    0,
    pages.findIndex((p) => p.id === active),
  );
  const { title, group } = pages[index];
  useEffect(() => {
    document.title = title + " · Forma Docs";
    if (active === "faq") {
      const heading = document.getElementById("faq");
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: "start" });
    } else window.scrollTo(0, 0);
    const link = document.querySelector(".doc-index [aria-current]");
    if (link)
      link.closest(".doc-index").scrollTop = Math.max(0, link.offsetTop - 300);
    return () => {
      document.title = "Forma Studio";
    };
  }, [title, active]);
  return (
    <div className="docs forma-page">
      <div className="doc-index">
        {search}
        <Button aria-expanded={menu} onClick={() => toggle(!menu)}>
          <Icon name="lucide:book-open" size={16} />
          Browse docs <Icon name="lucide:chevron-down" size={15} />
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
                  Follow the guides below to build a Field notes app. If Forma
                  is already installed, start with Project setup. Open Example
                  to try all four layouts with the theme you choose in Settings.
                </p>
              </>
            )}
            {title === "Project setup" && <ProjectSetup Code={Code} />}
            {title === "Page layouts" && <PageLayouts Code={Code} />}
            {title === "Launch checklist" && <LaunchGuide Code={Code} />}
            {title === "Installation" && (
              <>
                <p className="intro">
                  Use the hosted kit for standalone widgets or install the React
                  package for an existing app. Both include the same components
                  and motion styles.
                </p>
                <h2>React / Next.js</h2>
                <h3>1. Install from GitHub</h3>
                <p>
                  With Git installed, run this from your React 19 app’s root.
                  npm downloads a prebuilt release from GitHub. You don’t need
                  an npm account or a separate copy of Forma.
                </p>
                <Code lang="sh">{installCommand}</Code>
                <p>
                  Keep the version tag in the command. The default branch holds
                  Studio source. Commit <code>package.json</code> and{" "}
                  <code>package-lock.json</code> to share the same release with
                  your team.
                </p>
                <h3>2. Load the stylesheet</h3>
                <p>
                  <strong>React with Vite</strong> — In src/main.jsx or
                  src/main.tsx, add the following line before your app CSS. Keep
                  your existing createRoot call. The package shares your app’s
                  React runtime.
                </p>
                <Code lang="js">
                  {'import "@anish-thapa4/forma/styles.css";'}
                </Code>
                <p>
                  <strong>Next.js</strong> — Import the same stylesheet once in
                  app/layout.tsx or pages/_app.tsx. Keep the “use client”
                  directive at the top of interactive component files in the App
                  Router.
                </p>
                <h3>3. Build your first page</h3>
                <p>
                  Continue to{" "}
                  <a className="underline" href="#project-setup">
                    Project setup
                  </a>{" "}
                  for the file tree, CSS imports and a working page in Vite or
                  Next.js.
                </p>
                <h2>HTML / JavaScript</h2>
                <h3>1. Load the stylesheet</h3>
                <p>
                  In index.html, add the link below inside the head before your
                  app styles. This is enough for CSS classes like card, field
                  and forma-page. Forma adds global typography and a Tailwind
                  reset, so check your existing theme.
                </p>
                <h3>2. Mount an interactive control</h3>
                <p>
                  Put the div and script in the body outside any existing React
                  root. The hosted module includes React and applies the default
                  theme. Give each widget a unique container. For controls that
                  share React state with your app, use the React package above.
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
                <h3>3. Check the build</h3>
                <p>
                  Run npm run build in Forma. Look for dist/kit/forma.js and
                  dist/kit/forma.css. The lowercase filenames matter. To test
                  unpublished changes, run npm run preview and replace the
                  hosted base URL with your local preview URL plus /kit/. Hosted
                  sites receive updates after the Pages deployment.
                </p>
              </>
            )}
            {title === "Icons" && <Icons {...{ Code, kit, toast, picker }} />}
            {title === "Local storage" && (
              <StorageGuide Code={Code} kit={kit} />
            )}
            {title === "Themes" && (
              <>
                <Themes appearance={appearance} update={applyTheme} />
                <Code lang="js">
                  {'import { apply, defaults } from "@anish-thapa4/forma";\n\napply({ ...defaults, design: "' +
                    appearance.design +
                    '", mode: "' +
                    appearance.mode +
                    '" });'}
                </Code>
              </>
            )}
            {additions[title] && (
              <Example
                title={title}
                description={additions[title][0]}
                code={additions[title][1]}
              >
                <Addition name={title} />
              </Example>
            )}
            {title === "Design tokens" && (
              <>
                <p>
                  Use semantic variables so a preset change updates every
                  surface. Select a name to copy its CSS variable. Select the
                  value on the right to copy the current hex color or size.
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
                code={extra[title][1]}
              >
                <Live name={title} />
              </Example>
            )}
            {children}
            <Example
              title="Dropdowns"
              description="Automatic opens an anchored menu on desktop and a sheet below 800 px. Drag the sheet header down to close. Choose an override in Settings."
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
            <Arguments title={title} />
            <Motions />
            {title === "Getting started" && (
              <div className="start-links">
                {[
                  "Installation",
                  "Project setup",
                  "Page layouts",
                  "Launch checklist",
                ].map((v, i) => (
                  <a key={v} href={"#" + slug(v)}>
                    <b>
                      {v} <Icon name="lucide:arrow-up-right" size={15} />
                    </b>
                    <small>
                      {
                        [
                          "Add Forma to your site or React app",
                          "Organize files and build your first page",
                          "Try four layouts and copy the code",
                          "Test, troubleshoot and update your app",
                        ][i]
                      }
                    </small>
                  </a>
                ))}
              </div>
            )}
            {title === "Getting started" && <DeveloperFAQ />}
            <nav aria-label="Guide pages" className="page-links">
              {[index - 1, index + 1].map(
                (i) =>
                  pages[i] && (
                    <a key={i} href={"#" + pages[i].id}>
                      <small>
                        {i < index ? (
                          <>
                            <Icon name="lucide:arrow-left" size={14} /> Previous
                          </>
                        ) : (
                          <>
                            Next <Icon name="lucide:arrow-right" size={14} />
                          </>
                        )}
                      </small>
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
