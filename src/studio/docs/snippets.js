export const kit = "https://anish-thapa4.github.io/Forma/kit/";
const hosted = {
  Search:
    'h(SearchField, { label: "Search files", value: query, onChange: setQuery })',
  Buttons:
    'h(Button, { variant: "primary", onClick: () => alert("Saved") }, "Save")',
  "Text input":
    'h("label", null, "Project name", h("input", { className: "field", placeholder: "Untitled project" }))',
  Card: 'h(Card, { label: "Mountain view", onMove: delta => console.log(delta) }, "Mountain view")',
  "Selection controls":
    'h(Toggle, { label: "Notifications", value: on, onChange: setOn })',
  "Segmented control":
    'h(Segments, { label: "Frequency", values: ["Daily", "Weekly", "Monthly"], value: view, onChange: setView })',
  Feedback:
    'h(React.Fragment, null,\n    h(Button, { onClick: () => setOpen(true) }, "Open dialog"),\n    open && h(Dialog, { title: "Details", close: () => setOpen(false) }, "Your changes are saved."))',
  Dropdowns:
    'h(Dropdown, { label: "Schedule", values: ["Daily", "Weekly", "Monthly"], value, onChange: setValue })',
  Badge: 'h(Badge, null, "Published")',
  Notice:
    'visible && h(Notice, { title: "Offline", onDismiss: () => setVisible(false) }, "Changes are stored locally.")',
  Accordion:
    'h(Accordion, { items: [{ title: "Where are notes stored?", content: "On this device." }] })',
  Slider:
    'h(Slider, { label: "Volume", value: volume, step: 5, format: n => n + "%", onChange: setVolume })',
  Progress: 'h(Progress, { label: "Importing notes", value: 3, max: 5 })',
  Pagination: "h(Pagination, { page, total: 5, onChange: setPage })",
  Navigation:
    'h(Navigation, { sticky: true, label: "League", values: ["Clubs", "Table", "Stats"], value: page, onChange: setPage })',
  Loading: 'h(Loading, { label: "Loading scores" })',
  Skeleton: "h(Skeleton, { lines: 3 })",
  Footer: 'h(Footer, { links: [{ label: "Help", href: "#help" }] }, "My site")',
  Breadcrumbs:
    'h(Breadcrumbs, { items: [{ label: "Home", href: "./" }], current: "Clubs" })',
  "Empty state":
    'h(EmptyState, { title: "No results", action: h(Button, { onClick: () => location.reload() }, "Retry") }, "Check your connection.")',
};
export function exampleCode(title, code, browser) {
  if (browser && !hosted[title]) return code;
  const [state, view] = code.startsWith("const ")
    ? code.split("\n\n", 2)
    : ["", code];
  const names = [
    ...new Set(Array.from(view.matchAll(/<([A-Z]\w*)/g), (match) => match[1])),
  ];
  if (browser) {
    const imports = names.filter((n) => hosted[title].includes("h(" + n + ","));
    return `<link rel="stylesheet" href="${kit}forma.css">
<div id="forma-demo"></div>
<script type="module">
  import { ${["React", "h", "createRoot", ...imports].join(", ")} } from "${kit}forma.js";

  function Demo() {
    ${state ? state.replace("useState(", "React.useState(") + "\n    " : ""}return ${hosted[title]};
  }
  createRoot(document.getElementById("forma-demo")).render(h(Demo));
</script>`;
  }
  return `"use client";

${state ? "import { " + (state.includes("useRef") ? "useRef" : "useState") + ' } from "react";\n' : ""}${names.length ? "import { " + names.join(", ") + ' } from "@anish-thapa4/forma";\n' : ""}
export default function Demo() {
  ${state ? state + "\n  " : ""}return (
    <>
      ${view.replaceAll("\n", "\n      ")}
    </>
  );
}`;
}
export const hasExample = (title) => Object.hasOwn(hosted, title);
