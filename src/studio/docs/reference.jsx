import React, { useState } from "react";
import { Badge, Notice, Accordion, Progress, Pagination, Button } from "../../kit/ui.jsx";

const items = [
  {
    title: "Where are notes stored?",
    content: "Notes stay in this browser on this device.",
  },
  { title: "Can I take a copy?", content: "Use Export plain text in Folio." },
];
export const extra = {
  Badge: [
    "Label a short status beside the item it describes. Keep the meaning in the text so it works without color.",
    "<Badge>Published</Badge>",
  ],
  Notice: [
    "Keep important feedback visible until the reader dismisses it. Omit onDismiss for a persistent notice.",
    'const [visible, setVisible] = useState(true);\n\n{visible && (\n  <Notice title="Offline" onDismiss={() => setVisible(false)}>\n    Changes are stored locally.\n  </Notice>\n)}',
  ],
  Accordion: [
    "Group related answers under short, unique titles. Activate a heading to expand its content.",
    "<Accordion items={" + JSON.stringify(items, null, 2) + "} />",
  ],
  Progress: [
    "Show completion for a task with a known total. Set max to the total number of steps.",
    '<Progress label="Importing notes" value={3} max={5} />',
  ],
  Pagination: [
    "Use one-based page numbers. Render the matching slice of your data whenever onChange fires.",
    "const [page, setPage] = useState(1);\n\n<Pagination page={page} total={5} onChange={setPage} />",
  ],
};
export function Live({ name }) {
  const [show, set] = useState(true),
    [n, change] = useState(3),
    [page, go] = useState(1);
  switch (name) {
    case "Badge":
      return (
        <div className="row">
          Release notes <Badge>Published</Badge>
        </div>
      );
    case "Notice":
      return show ? (
        <Notice title="Offline" onDismiss={() => set(false)}>
          Changes are stored locally.
        </Notice>
      ) : (
        <Button onClick={() => set(true)}>Show notice</Button>
      );
    case "Accordion":
      return <Accordion items={items} />;
    case "Progress":
      return (
        <>
          <Progress label="Importing notes" value={n} max={5} />
          <Button onClick={() => change(n === 5 ? 0 : n + 1)}>
            {n === 5 ? "Reset" : "Advance"}
          </Button>
        </>
      );
    case "Pagination":
      return <Pagination page={page} total={5} onChange={go} />;
  }
}
