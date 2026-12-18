import React, { useState } from "react";
import {
  AppShell,
  ArticleHeader,
  Button,
  Card,
  Navigation,
  Progress,
  Segments,
  TableOfContents,
} from "../../kit/ui.jsx";
import { version } from "../../../package.json";

export const installCommand =
  "npm install github:anish-thapa4/Forma#v" + version;
const templates = {
  Vite: {
    tree: `field-notes/
├── index.html
├── package.json
├── package-lock.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── app.css
    └── components/
        └── NoteCounter.jsx`,
    entry: "src/main.jsx",
    page: "src/App.jsx",
    folder: "src",
    boot: `import { createRoot } from "react-dom/client";
import "@anish-thapa4/forma/styles.css";
import "./app.css";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);`,
  },
  "Next.js": {
    tree: `field-notes/
├── package.json
├── package-lock.json
└── app/
    ├── layout.jsx
    ├── page.jsx
    ├── app.css
    └── components/
        └── NoteCounter.jsx`,
    entry: "app/layout.jsx",
    page: "app/page.jsx",
    folder: "app",
    boot: `import "@anish-thapa4/forma/styles.css";
import "./app.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`,
  },
};
const counter = `"use client";

import { useState } from "react";
import { Button } from "@anish-thapa4/forma";

export default function NoteCounter() {
  const [count, setCount] = useState(0);
  return (
    <div className="note-counter">
      <span aria-live="polite">Notes saved · {count}</span>
      <Button variant="primary" onClick={() => setCount(count + 1)}>
        Add note
      </Button>
    </div>
  );
}`;
const page = `import { AppShell } from "@anish-thapa4/forma";
import NoteCounter from "./components/NoteCounter";

export default function App() {
  return (
    <AppShell layout="dashboard">
      <main className="card">
        <h1>Field notes</h1>
        <NoteCounter />
      </main>
    </AppShell>
  );
}`;
const styles = `.note-counter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  color: var(--muted);
}`;
export function ProjectSetup({ Code }) {
  const [framework, setFramework] = useState("Vite");
  const [count, setCount] = useState(0);
  const { tree, entry, folder, boot, page: filename } = templates[framework];
  return (
    <div className="setup-guide">
      <p className="intro">
        Build a small Field notes dashboard in an existing React app. Start here
        after <a href="#installation">installing Forma</a>. Pick your framework
        to see the matching files.
      </p>
      <Segments
        label="Project framework"
        values={Object.keys(templates)}
        value={framework}
        onChange={setFramework}
      />
      <h2>1. Find the files you’ll edit</h2>
      <p>
        This tree shows only the files used in the tutorial. Keep the rest of
        your project. npm installs Forma in <code>node_modules</code>. Commit{" "}
        <code>package.json</code> and <code>package-lock.json</code> so a fresh
        checkout uses the same GitHub revision.
      </p>
      <Code lang="Project tree" key={framework}>
        {tree}
      </Code>
      <p>
        {framework === "Vite" ? (
          <>
            Keep the <code>root</code> element in <code>index.html</code>. Vite
            loads <code>src/main.jsx</code> from that file.
          </>
        ) : (
          <>
            This example uses the App Router. If the project has{" "}
            <code>src/app/</code>, use that directory wherever you see{" "}
            <code>app/</code>.
          </>
        )}
      </p>
      <h2>2. Load the styles once</h2>
      <p>
        In <code>{entry}</code>, import Forma before your own CSS. The example
        shows a minimal entry file. Keep any existing providers, routes and
        metadata when merging the imports.
      </p>
      <Code lang={entry} key={entry}>
        {boot}
      </Code>
      <p>
        Create <code>{folder}/app.css</code> for the layout rules specific to
        your app. The color comes from Forma’s{" "}
        <a href="#design-tokens">design tokens</a>.
      </p>
      <Code lang={folder + "/app.css"}>{styles}</Code>
      <h2>3. Add the interactive part</h2>
      <p>
        Create <code>{folder}/components/NoteCounter.jsx</code>. The counter
        owns its state, so changing the number only updates this part of the
        page.{" "}
        {framework === "Next.js" &&
          "Keep the client directive on the counter so the page can remain a server component."}
      </p>
      <Code lang="NoteCounter.jsx">
        {framework === "Vite"
          ? counter.replace('"use client";\n\n', "")
          : counter}
      </Code>
      <h2>4. Assemble the page</h2>
      <p>
        Use <code>{filename}</code> to compose the layout and the counter. In an
        existing app, try the same markup on a test page before changing your
        home page.
      </p>
      <Code lang={filename}>{page}</Code>
      <h2>5. Check the result</h2>
      <p>
        Run <code>npm run dev</code> in your project and open the address it
        prints. Try Add note here and in your app. Each press should raise the
        count by one. Reloading resets it until you add{" "}
        <a href="#local-storage">local storage</a>.
      </p>
      <div className="card">
        <h3>Field notes</h3>
        <div className="row wrap between setup-counter">
          <span aria-live="polite">Notes saved · {count}</span>
          <Button variant="primary" onClick={() => setCount((n) => n + 1)}>
            Add note
          </Button>
        </div>
      </div>
      <p>
        Next, choose a <a href="#page-layouts">page layout</a> or customize the{" "}
        <a href="#themes">theme</a>.
      </p>
    </div>
  );
}

const layouts = {
  Dashboard: {
    description:
      "Put a summary above a list of metrics or tasks. Navigation sits above the content. The dashboard leaves the arrangement of its children to your CSS.",
    imports: "Navigation, Progress",
    state: 'const [view, setView] = useState("Drafts");',
    markup: `<AppShell layout="dashboard" navigation={
  <Navigation label="Notes" values={["Drafts", "Published"]}
    value={view} onChange={setView} />
}>
  <main className="card" style={{ marginTop: 16 }}>
    <Progress label={view} value={view === "Drafts" ? 3 : 7} max={10} />
  </main>
</AppShell>`,
  },
  Workspace: {
    description:
      "Keep a list or tools beside a single editor. The first column uses a quarter of the width. At 700 px and below, the sidebar stacks above the article.",
    imports: "Button",
    state: 'const [note, setNote] = useState("Morning walk");',
    markup: `<AppShell layout="workspace" navigation={
  <aside>{["Morning walk", "Evening walk"].map(title => (
    <Button key={title} aria-pressed={title === note}
      onClick={() => setNote(title)}>{title}</Button>
  ))}</aside>
}>
  <article className="card">
    <h2>{note}</h2>
    <p>{note === "Morning walk" ? "Follow the river." : "Take the ridge."}</p>
  </article>
</AppShell>`,
  },
  Directory: {
    description:
      "Place filters above a collection. Pass each card as a direct child so the grid can fit as many columns as space allows. Each column aims for at least 200 px.",
    imports: "Card",
    markup: `<AppShell layout="directory" navigation={<h2>Collections</h2>}>
  {["Walks", "Sketches", "Maps"].map(title => (
    <Card key={title}>{title}</Card>
  ))}
</AppShell>`,
  },
  Reader: {
    description:
      "Pair a table of contents with a single article. The columns stack when the shell has 650 px or less of inner space. The contents list becomes a picker on narrow screens.",
    imports: "ArticleHeader, TableOfContents",
    state: 'const [chapter, setChapter] = useState("Dawn");',
    markup: `<AppShell layout="reader" navigation={
  <TableOfContents items={["Dawn", "Dusk"]}
    value={chapter} onChange={setChapter} />
}>
  <article>
    <ArticleHeader eyebrow="FIELD NOTES" title={chapter} />
    <p>{chapter === "Dawn" ? "The river catches the first light." : "Lights appear on the hill."}</p>
  </article>
</AppShell>`,
  },
};
function LayoutPreview({ layout }) {
  const [view, setView] = useState("Drafts");
  const [note, setNote] = useState("Morning walk");
  const [chapter, setChapter] = useState("Dawn");
  switch (layout) {
    case "Dashboard":
      return (
        <AppShell
          layout="dashboard"
          navigation={
            <Navigation
              label="Notes"
              values={["Drafts", "Published"]}
              value={view}
              onChange={setView}
            />
          }
        >
          <div className="card" style={{ marginTop: 16 }}>
            <Progress label={view} value={view === "Drafts" ? 3 : 7} max={10} />
          </div>
        </AppShell>
      );
    case "Workspace":
      return (
        <AppShell
          layout="workspace"
          navigation={
            <aside>
              {["Morning walk", "Evening walk"].map((title) => (
                <Button
                  key={title}
                  aria-pressed={title === note}
                  onClick={() => setNote(title)}
                >
                  {title}
                </Button>
              ))}
            </aside>
          }
        >
          <article className="card">
            <h2>{note}</h2>
            <p>
              {note === "Morning walk"
                ? "Follow the river."
                : "Take the ridge."}
            </p>
          </article>
        </AppShell>
      );
    case "Directory":
      return (
        <AppShell layout="directory" navigation={<h2>Collections</h2>}>
          {["Walks", "Sketches", "Maps"].map((title) => (
            <Card key={title}>{title}</Card>
          ))}
        </AppShell>
      );
    case "Reader":
      return (
        <AppShell
          layout="reader"
          navigation={
            <TableOfContents
              items={["Dawn", "Dusk"]}
              value={chapter}
              onChange={setChapter}
            />
          }
        >
          <article>
            <ArticleHeader eyebrow="FIELD NOTES" title={chapter} />
            <p>
              {chapter === "Dawn"
                ? "The river catches the first light."
                : "Lights appear on the hill."}
            </p>
          </article>
        </AppShell>
      );
  }
}
export function PageLayouts({ Code }) {
  const [layout, choose] = useState("Dashboard");
  const { description, imports, state, markup } = layouts[layout];
  const snippet = `"use client";

${state ? 'import { useState } from "react";\n' : ""}import { AppShell, ${imports} } from "@anish-thapa4/forma";

export default function Page() {
  ${state ? state + "\n  " : ""}return (
    ${markup.replaceAll("\n", "\n    ")}
  );
}`;
  return (
    <div className="setup-guide">
      <p className="intro">
        Start with the task your page supports. Choose a layout to try it and
        copy the matching React component.
      </p>
      <div className="layout-choice">
        <Segments
          label="Layout preview"
          values={Object.keys(layouts)}
          value={layout}
          onChange={choose}
        />
      </div>
      <p>{description}</p>
      <div className="layout-sample">
        <LayoutPreview key={layout} layout={layout} />
      </div>
      <h2>Build the {layout.toLowerCase()} page</h2>
      <p>
        After <a href="#project-setup">project setup</a>, use this example in{" "}
        <code>src/App.jsx</code> or <code>app/page.jsx</code>. Keep the
        stylesheet import in the app entry point.
      </p>
      <Code key={layout} lang="jsx">
        {snippet}
      </Code>
      <h2>Make it your own</h2>
      <p>
        Pass the controls that move between views to <code>navigation</code>.
        Put page content between the <code>AppShell</code> tags. Keep selection
        state in their common parent so both sides update together.
      </p>
      <p>
        For a persistent site menu, place a{" "}
        <a href="#navigation">sticky Navigation</a> above the shell. Share it
        across pages in your app’s root layout. Use{" "}
        <a href="#appshell">AppShell arguments</a> for the full API or open{" "}
        <a href="#layouts">Example</a> to explore the complete apps.
      </p>
    </div>
  );
}
export function LaunchGuide({ Code }) {
  return (
    <div className="setup-guide">
      <p className="intro">
        Check the app from a fresh install, then test the build your visitors
        will receive.
      </p>
      <h2>Verify the installation</h2>
      <p>
        Commit your manifest and lockfile. In a clean checkout of your app, run
        these commands. The dependency tree should list one Forma version with
        matching React and React DOM 19 packages.
      </p>
      <Code lang="sh">
        {"npm ci\nnpm ls @anish-thapa4/forma react react-dom\nnpm run build"}
      </Code>
      <h2>Try the production build</h2>
      <p>
        Run <code>npm run preview</code> for a Vite app or{" "}
        <code>npm run start</code> for a Next.js app with the standard scripts.
        Open the printed URL. Go directly to a nested page, reload, and check
        that the CSS, fonts and icons load there too.
      </p>
      <ul className="setup-checks">
        <li>
          Use Tab, Enter and Escape to open a dialog, dismiss it and find focus
          back on the trigger.
        </li>
        <li>
          Test a phone width and a wide desktop. Try the navigation, open a
          picker and check that long text wraps without horizontal scrolling.
        </li>
        <li>
          Try light and dark modes, then turn on reduced motion. Verify that
          selection and status messages remain clear.
        </li>
      </ul>
      <h2>Fix common setup issues</h2>
      <details>
        <summary>The controls look unstyled</summary>
        <p>
          Confirm the entry file imports{" "}
          <code>@anish-thapa4/forma/styles.css</code> once. Check for later
          global rules that overwrite button, input or heading styles.
        </p>
      </details>
      <details>
        <summary>The package cannot be found</summary>
        <p>
          Check that Git is installed and the dependency points to a release
          tag. Installing the default branch can leave out the compiled files.
          Use the <a href="#installation">GitHub install command</a> and restart
          the dev server.
        </p>
      </details>
      <details>
        <summary>A Next.js control cannot use state</summary>
        <p>
          Put <code>"use client";</code> at the top of the file that creates the
          state and event handlers. Keep those handlers in the client component.
        </p>
      </details>
      <h2>Update or roll back</h2>
      <p>
        Run the same install command with a different{" "}
        <a href="https://github.com/anish-thapa4/Forma/tags">published tag</a>.
        To roll back, use your previous tag. Check the build and commit the
        updated manifest and lockfile together.
      </p>
      <Code lang="sh">{`${installCommand}
npm run build`}</Code>
    </div>
  );
}
