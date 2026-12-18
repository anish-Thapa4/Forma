import React from "react";

const label = "Accessible name for the control.";
const children = "Content rendered inside the component.";
const size = "Choose sm, md (default) or lg.";
const shortTooltip = "Show only the label in the tooltip. Defaults to false.";
const selection = {
  label,
  values: "Ordered list of unique strings.",
  value: "Selected string from values.",
  onChange: "Receives the next selection.",
  shortTooltip,
};
const icons = "Optional icons in the same order as values.";
const sticky =
  "Pin the bar and collapse it on downward scroll. Defaults to false.";
const navigation = {
  ...selection,
  icons,
  sticky,
  scrollRef: "Optional ref to a scrolling container. Defaults to the window.",
};
const action = {
  children,
  onClick: "Receives the button click event.",
  tooltip: "Optional help text. Falls back to the accessible name or content.",
  tooltipSide: "Use bottom (default) or side for menu items.",
  disabled: "Set true to prevent activation.",
  "aria-label": "Provide a name for an icon-only action.",
  type: "Native button type. Defaults to button.",
};
const progress = {
  label,
  value: "Current amount, between zero and max.",
  max: "Total amount. Defaults to 100.",
};
const choice = {
  checked: "Boolean for a controlled input.",
  defaultChecked: "Initial state for an uncontrolled input.",
  name: "Use the same name for mutually exclusive radios.",
  onChange: "Read event.currentTarget.checked for the new state.",
  disabled: "Prevent changes to the input.",
};
const chapter = {
  value: "Current chapter title.",
  onChange: "Receives the selected title.",
};
const dialog = {
  title: "Heading and accessible dialog name.",
  close: "Called after dismissal. Remove the dialog from the page here.",
  variant: "Optional CSS class for custom styling.",
  children:
    "Content, or a function receiving dismiss to start the exit animation.",
};
const fields = {
  Buttons: {
    variant:
      "Use primary for the main action, icon for a square control, or omit for the default style.",
    ...action,
  },
  Action: action,
  "Text input": {
    className: "Apply field to a native input or textarea.",
    type: "Choose a native input type, such as text or email.",
    placeholder: "Optional hint shown while empty.",
    value: "Controlled text. Use defaultValue for a starting value.",
    onChange: "Read event.currentTarget.value when editing.",
  },
  "Selection controls": {
    label,
    value: "Boolean switch state.",
    onChange: "Receives the next boolean.",
    size,
    shortTooltip,
  },
  Checkbox: choice,
  Radio: choice,
  Slider: {
    label,
    value: "Current number within the range.",
    onChange: "Receives a number while dragging or using the keyboard.",
    min: "Lower bound, default 0.",
    max: "Upper bound, default 100.",
    step: "Increment, default 1.",
    format: "Converts a value to visible and spoken text.",
    name: "Optional form field name.",
    disabled: "Prevent edits when true.",
  },
  Card: {
    children,
    label: "Name used by the move handle.",
    onMove:
      "Optional callback receiving x and y offsets in pixels after a drag or arrow key. Omit to hide the handle.",
    className: "Optional additional CSS classes.",
  },
  "Segmented control": { ...selection, icons },
  SelectionGroup: {
    ...navigation,
    navigation: "Use page navigation semantics instead of a button group.",
  },
  Feedback: dialog,
  Dropdowns: {
    ...selection,
    variant:
      "Automatic (default) uses a sheet below 800 px. Compact menu and Picker sheet override it.",
    descriptions:
      "Optional map from each option to supporting text in the sheet.",
  },
  Search: {
    label,
    value: "Current search text.",
    onChange: "Receives the new query or an empty string when cleared.",
    placeholder: "Empty hint. Defaults to label.",
    className: "Additional wrapper classes.",
    ref: "Ref to the native input.",
    onKeyDown: "Optional keyboard handler for search results.",
    autoFocus: "Focus the field when mounted.",
  },
  Navigation: navigation,
  Loading: { label: "Spoken status, default Loading.", size },
  Skeleton: { lines: "Number of placeholder rows. Defaults to 3." },
  Breadcrumbs: {
    label: "Navigation name, default Breadcrumb.",
    items: "Ordered parents with label and either href or onClick.",
    current: "Current location, shown without a link.",
  },
  Footer: {
    children,
    label: "Navigation name, default Footer.",
    links: "Optional array of label and href pairs.",
  },
  "Empty state": {
    title: "Short summary of the empty state.",
    children: "Optional explanation.",
    icon: "Optional symbol above the title.",
    action: "Optional recovery control.",
  },
  Badge: { children },
  Notice: {
    title: "Short heading.",
    children,
    onDismiss: "Optional callback. Supply it to show the close button.",
  },
  Accordion: {
    items: "Array of unique title strings paired with content nodes.",
  },
  Progress: progress,
  Pagination: {
    page: "Current page, starting at 1.",
    total: "Number of pages.",
    onChange: "Receives a page number.",
  },
  Icons: {
    name: "A bundled Lucide identifier.",
    size: "Width and height. Defaults to 20.",
    color: "Defaults to currentColor.",
    label: "Accessible image name. Omit for decorative icons.",
    filled: "Use a solid fill when true.",
    className: "Additional SVG classes.",
  },
  AppShell: {
    layout: "dashboard (default), workspace, directory or reader.",
    navigation: "Optional navigation node placed above or beside the content.",
    children,
  },
  ProgressRing: { ...progress, size: "Diameter in pixels, default 96." },
  RoadmapChecklist: {
    label: "Checklist title.",
    items: "Unique task names in display order.",
    completed: "Array of completed task names.",
    onChange: "Receives the updated array.",
  },
  TimelineScrubber: {
    label,
    events: "Ordered array of label and content pairs.",
    value: "Selected event index starting at zero.",
    onChange: "Receives the selected index.",
  },
  ArticleHeader: {
    title: "Article heading.",
    eyebrow: "Optional short category above the title.",
    byline: "Optional author or reading time.",
  },
  ReadingToolbar: {
    size: "Text size in pixels from 14 to 28.",
    onChange: "Receives the new size in two-pixel steps.",
  },
  ReadingProgress: {
    target:
      "Ref to the element with a constrained height and vertical scrolling.",
    label: "Accessible name, default Reading progress.",
  },
  TableOfContents: {
    items: "Ordered list of unique section titles.",
    ...chapter,
    label: "Navigation name, default Contents.",
  },
  ChapterPager: { chapters: "Ordered chapter titles.", ...chapter },
  PullQuote: { children, source: "Optional credit under the quotation." },
  InlineTerm: {
    term: "Clickable word or phrase.",
    children: "Definition shown on activation.",
  },
  Quiz: {
    question: "Question shown above the answers.",
    choices: "Unique answer strings.",
    answer: "Zero-based index of the correct choice.",
    explanation: "Optional explanation shown after a correct answer.",
  },
};
const related = {
  Buttons: ["Action"],
  "Selection controls": ["Checkbox", "Radio"],
  "Segmented control": ["SelectionGroup"],
};
const names = {
  Buttons: "Button",
  "Selection controls": "Toggle",
  "Segmented control": "Segments",
  Feedback: "Dialog",
  Dropdowns: "Dropdown",
  Search: "SearchField",
  Icons: "Icon",
  "Text input": "input",
  "Empty state": "EmptyState",
};
export function Arguments({ title }) {
  if (!fields[title]) return null;
  return (
    <section className="arg-list">
      <h2>Arguments</h2>
      {[title, ...(related[title] ?? [])].map((key) => (
        <React.Fragment key={key}>
          <h3>{names[key] ?? key}</h3>
          <dl>
            {Object.entries(fields[key]).map(([name, description]) => (
              <div key={name}>
                <dt>
                  <code>{name}</code>
                </dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </React.Fragment>
      ))}
    </section>
  );
}
