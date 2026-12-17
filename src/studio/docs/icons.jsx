import React, { useState } from "react";
import { Icon, Button, Segments, SearchField } from "../../kit/ui.jsx";
import { Dropdown } from "../../kit/dropdown.jsx";
import { iconGroups } from "../../kit/components/Icon/groups.js";
import "./icons.css";

const categories = Object.keys(iconGroups);
const names = Object.values(iconGroups).flat();
const aliases = {
  house: "home",
  "letter-b": "bold",
  trophy: "sports award",
  settings: "gear preferences",
  trash: "delete bin",
  pencil: "edit",
  x: "close clear",
  "circle-question-mark": "help",
  "circle-exclamation-point": "alert error",
  "triangle-exclamation-point": "warning alert",
  "loader-circle": "loading spinner",
  ellipsis: "more menu",
  "notebook-pen": "notes",
};
export const iconKeywords = [
  ...names.map((name) => "lucide:" + name),
  ...Object.values(aliases),
].join(" ");

export function Icons({ Code, kit, toast, picker }) {
  const [query, search] = useState("");
  const [category, filter] = useState("All icons");
  const [selected, select] = useState("bookmark");
  const [size, resize] = useState("24");
  const [format, choose] = useState("React / Next.js");
  const q = query
    .trim()
    .toLowerCase()
    .replace(/^lucide:/, "")
    .replaceAll(" ", "-");
  const results = (iconGroups[category] ?? names).filter(
    (n) => n.includes(q) || aliases[n]?.includes(q),
  );
  const name = "lucide:" + selected;
  const browser = format === "HTML / JavaScript";
  async function copy() {
    try {
      await navigator.clipboard.writeText(name);
      toast("Icon name copied");
    } catch {
      toast("Select the icon name to copy it");
    }
  }
  return (
    <>
      <p className="intro">
        Browse {names.length} Lucide icons rendered with{" "}
        <a href="https://iconify.design/" className="underline">
          Iconify
        </a>
        . The icons ship with Forma and work offline.
      </p>
      <div className="icon-filters">
        <SearchField
          label="Search icons"
          placeholder="Search icons by name…"
          value={query}
          onChange={search}
        />
        <Dropdown
          label="Category"
          variant={picker}
          values={["All icons", ...categories]}
          value={category}
          onChange={filter}
        />
      </div>
      <section className="icon-browser" aria-label="Icon gallery">
        <div className="icon-selection">
          <span className="icon-swatch">
            <Icon
              key={name}
              className="forma-zoom"
              name={name}
              size={Number(size)}
            />
          </span>
          <div>
            <small>Selected icon</small>
            <div className="icon-id">
              <code>{name}</code>
              <Button variant="icon" aria-label="Copy icon name" onClick={copy}>
                <Icon name="lucide:copy" size={15} />
              </Button>
            </div>
          </div>
          <Segments
            label="Icon size in pixels"
            values={["16", "20", "24", "32"]}
            value={size}
            onChange={resize}
          />
        </div>
        <div className="icon-grid">
          {results.map((n) => (
            <Button
              key={n}
              aria-label={"Select " + n}
              aria-pressed={selected === n}
              onClick={() => select(n)}
              tooltip={"lucide:" + n}
            >
              <Icon name={"lucide:" + n} size={22} />
              <span>{n}</span>
            </Button>
          ))}
        </div>
        {!results.length && (
          <div className="icon-missing">
            <p>No matching icons</p>
            <Button
              onClick={() => {
                filter("All icons");
                search("");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>
      <div className="code-choice">
        <Segments
          label="Code format"
          values={["React / Next.js", "HTML / JavaScript"]}
          value={format}
          onChange={choose}
        />
        <a href="#installation">
          Setup guide <Icon name="lucide:arrow-up-right" size={14} />
        </a>
      </div>
      <Code key={format} lang={browser ? "html" : "jsx"}>
        {browser
          ? `<link rel="stylesheet" href="${kit}forma.css">
<div id="icon-demo"></div>
<script type="module">
  import { h, createRoot, Icon } from "${kit}forma.js";
  createRoot(document.getElementById("icon-demo")).render(
    h(Icon, { name: "${name}", size: ${size} })
  );
</script>`
          : `import { Icon } from "@anish-thapa4/forma";

export default function Example() {
  return <Icon name="${name}" size={${size}} />;
}`}
      </Code>
      <h2>Size and accessibility</h2>
      <p>
        Icons inherit the surrounding text color. Use 16 or 20 pixels inside
        controls and larger sizes for standalone graphics. The size selector
        updates the preview and code above. Use <code>filled</code> on closed
        shapes such as stars and hearts to indicate a selection.
      </p>
      <p>
        Decorative icons are hidden from screen readers. Supply{" "}
        <code>label</code> when an icon conveys meaning on its own. For an
        icon-only button, label the button with its action.
      </p>
      <Code>{`<Button variant="icon" aria-label="Save bookmark">
  <Icon name="lucide:bookmark" size={18} />
</Button>`}</Code>
      <p>
        To extend the set, add a Lucide ID in{" "}
        <code>src/kit/components/Icon/groups.js</code>, run{" "}
        <code>npm run icons</code> and rebuild the kit or package. The hosted
        examples require the updated build.
      </p>
    </>
  );
}
