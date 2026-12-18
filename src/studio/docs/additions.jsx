import React, { useState, useRef } from "react";
import {
  AppShell,
  ArticleHeader,
  ChapterPager,
  InlineTerm,
  ProgressRing,
  PullQuote,
  Quiz,
  ReadingProgress,
  ReadingToolbar,
  RoadmapChecklist,
  TableOfContents,
  TimelineScrubber,
  Slider,
  Icon,
  Card,
} from "../../kit/ui.jsx";
import { options } from "../../kit/appearance.js";
const chapters = ["First light", "Noon", "Dusk"];
const events = [
  { label: "April", content: "Choose a route" },
  { label: "May", content: "Walk the trail" },
  { label: "June", content: "Publish the guide" },
];
const tasks = ["Draft the route", "Take field notes", "Review the guide"];
const sections = JSON.stringify(chapters);
export const additions = {
  AppShell: [
    "Choose a layout for an application. Open Example and choose Reader to try the complete reading layout.",
    '<AppShell layout="reader" navigation={<aside>Field notes</aside>}>\n  <article>First light</article>\n</AppShell>',
  ],
  ProgressRing: [
    "Use a ring for a known total. Change the value to see how it fills.",
    '<ProgressRing label="Draft completion" value={65} />',
  ],
  RoadmapChecklist: [
    "Track completion across a sequence of tasks.",
    'const [done, setDone] = useState<string[]>([]);\n\n<RoadmapChecklist label="Field guide" items={' +
      JSON.stringify(tasks) +
      "} completed={done} onChange={setDone} />",
  ],
  TimelineScrubber: [
    "Drag or use the arrow keys to explore a sequence of events.",
    'const [index, setIndex] = useState(0);\n\n<TimelineScrubber label="Release plan" events={' +
      JSON.stringify(events) +
      "} value={index} onChange={setIndex} />",
  ],
  ArticleHeader: [
    "Introduce an article with a category, headline and byline.",
    '<ArticleHeader eyebrow="FIELD NOTES" title="First light" byline="A walking guide · 2 min read" />',
  ],
  ReadingToolbar: [
    "Adjust reading size without changing the rest of the interface.",
    "const [size, setSize] = useState(18);\n\n<ReadingToolbar size={size} onChange={setSize} />\n<p style={{ fontSize: size }}>The sky brightens before sunrise.</p>",
  ],
  ReadingProgress: [
    "Scroll the text below. The bar measures the visible article’s scroll position.",
    'const target = useRef<HTMLDivElement>(null);\n\n<ReadingProgress target={target} />\n<div ref={target} style={{ height: 160, overflow: "auto" }}>\n  <article style={{ minHeight: 420 }}>Chapter text</article>\n</div>',
  ],
  TableOfContents: [
    "Choose a section. At narrow widths the list turns into a picker.",
    'const [title, setTitle] = useState("First light");\n\n<TableOfContents items={' +
      sections +
      "} value={title} onChange={setTitle} />",
  ],
  PullQuote: [
    "Give a line from the article room to stand out.",
    '<PullQuote source="Field notes">Shade has a color of its own.</PullQuote>',
  ],
  ChapterPager: [
    "Move between adjacent chapters. Each endpoint disables its unavailable direction.",
    'const [title, setTitle] = useState("First light");\n\n<ChapterPager chapters={' +
      sections +
      "} value={title} onChange={setTitle} />",
  ],
  InlineTerm: [
    "Open a definition without leaving the article.",
    '<InlineTerm term="Twilight">The light before sunrise or after sunset.</InlineTerm>',
  ],
  Quiz: [
    "Offer a short knowledge check with immediate feedback.",
    '<Quiz question="Which comes first?" choices={["Dawn", "Noon"]} answer={0} explanation="Dawn precedes sunrise." />',
  ],
};
export function Addition({ name }) {
  const [value, set] = useState(65),
    [done, check] = useState([tasks[0]]),
    [index, jump] = useState(0),
    [size, resize] = useState(18),
    [title, select] = useState(chapters[0]);
  const target = useRef(null);
  switch (name) {
    case "AppShell":
      return (
        <AppShell
          layout="reader"
          navigation={
            <TableOfContents items={chapters} value={title} onChange={select} />
          }
        >
          <article>
            <ArticleHeader title={title} eyebrow="FIELD NOTES" />
            <p>
              {
                [
                  "The sky brightens before sunrise.",
                  "Look for the shortest shadow.",
                  "Watch the first lamps come on.",
                ][chapters.indexOf(title)]
              }
            </p>
          </article>
        </AppShell>
      );
    case "ProgressRing":
      return (
        <div className="sample-content">
          <ProgressRing label="Draft completion" value={value} />
          <Slider label="Draft completion" value={value} onChange={set} />
        </div>
      );
    case "RoadmapChecklist":
      return (
        <RoadmapChecklist
          label="Field guide"
          items={tasks}
          completed={done}
          onChange={check}
        />
      );
    case "TimelineScrubber":
      return (
        <TimelineScrubber
          label="Release plan"
          events={events}
          value={index}
          onChange={jump}
        />
      );
    case "ArticleHeader":
      return (
        <ArticleHeader
          eyebrow="FIELD NOTES"
          title="First light"
          byline="A walking guide · 2 min read"
        />
      );
    case "ReadingToolbar":
      return (
        <>
          <ReadingToolbar size={size} onChange={resize} />
          <p style={{ fontSize: size }}>The sky brightens before sunrise.</p>
        </>
      );
    case "ReadingProgress":
      return (
        <>
          <ReadingProgress target={target} />
          <div tabIndex={0} ref={target} className="reading-sample">
            <div>
              {[
                "Before the sun reaches the rooftops, the upper windows catch the first light.",
                "On the pavement, the shadow of each tree points west. Trace its edges with your eyes.",
                "Look at the brightest wall. It lights the door across the road like a second sky.",
                "As noon approaches, the shadows shorten and the outline of every roof sharpens.",
                "At dusk, look back down the street and find the last lit window.",
              ].map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        </>
      );
    case "TableOfContents":
      return (
        <TableOfContents items={chapters} value={title} onChange={select} />
      );
    case "PullQuote":
      return (
        <PullQuote source="Field notes">
          Shade has a color of its own.
        </PullQuote>
      );
    case "ChapterPager":
      return (
        <>
          <h3>{title}</h3>
          <ChapterPager chapters={chapters} value={title} onChange={select} />
        </>
      );
    case "InlineTerm":
      return (
        <>
          The street changes at{" "}
          <InlineTerm term="twilight">
            The light before sunrise or after sunset.
          </InlineTerm>
          .
        </>
      );
    case "Quiz":
      return (
        <Quiz
          question="Which comes first?"
          choices={["Dawn", "Noon"]}
          answer={0}
          explanation="Dawn precedes sunrise."
        />
      );
  }
}

export function MoveCard({ children }) {
  const [position, set] = useState({ x: 0, y: 0 });
  const clamp = (n) => Math.max(-20, Math.min(20, n));
  return (
    <div className="card-stage">
      <div style={{ translate: position.x + "px " + position.y + "px" }}>
        <Card
          label="Mountain view"
          onMove={(delta) =>
            set({
              x: clamp(position.x + delta.x),
              y: clamp(position.y + delta.y),
            })
          }
        >
          {children}
        </Card>
      </div>
    </div>
  );
}
const descriptions = {
  Classic: "Neutral surfaces and rounded controls.",
  Frosted: "Translucent panels with a solid fallback.",
  Brutalism: "Square corners and offset shadows.",
  Terrace: "Deep green accents on soft cream.",
  Gazette: "Warm paper and rust-colored accents.",
};
export function Themes({ appearance, update }) {
  return (
    <>
      <p>
        Choose a preset to apply it throughout Studio. Your choice is saved in
        Settings. Mode, accent and fonts stay independent.
      </p>
      <div className="theme-grid">
        {options.design.map((design) => (
          <button
            key={design}
            data-preview={design}
            aria-pressed={appearance.design === design}
            onClick={() => update({ design })}
          >
            <span className="theme-scene" aria-hidden="true">
              <span>
                <i />
                <i />
                <i />
              </span>
            </span>
            <b>
              {design}
              {appearance.design === design && (
                <Icon name="lucide:check" size={18} />
              )}
            </b>
            <small>{descriptions[design]}</small>
          </button>
        ))}
      </div>
    </>
  );
}
