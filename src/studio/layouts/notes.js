import { noteStore } from "../storage.js";
const starter = [
  {
    id: "design",
    title: "Forma design review",
    body: "",
    content: [
      { type: "Heading 1", children: [{ text: "One foundation, three apps" }] },
      {
        type: "Paragraph",
        children: [
          { text: "Keep the same " },
          { text: "type, color and motion", bold: true },
          { text: " across the suite. Give each app the space it needs." },
        ],
      },
      { type: "Heading 2", children: [{ text: "Review checklist" }] },
      ...[
        "Check the league table at phone width.",
        "Test writing with the sidebar closed.",
        "Pin the two most-used apps in DriveOnGo.",
      ].map((text) => ({ type: "Bullet", children: [{ text }] })),
      {
        type: "Paragraph",
        children: [{ text: "Next review · Friday at 10 AM", italic: true }],
      },
    ],
  },
  {
    id: "weekly",
    title: "Weekly plan",
    body: "Monday\nReview the new navigation and test keyboard shortcuts.\n\nWednesday\nCompare light and dark themes.\n\nFriday\nShare feedback with the team.",
  },
  {
    id: "ideas",
    title: "Reading list",
    body: "The Design of Everyday Things\nDon Norman\n\nThinking with Type\nEllen Lupton",
  },
];
starter[0].body = starter[0].content
  .map((block) => block.children.map((child) => child.text).join(""))
  .join("\n");
export function readNotes() {
  const notes = noteStore.read("notes");
  if (
    Array.isArray(notes) &&
    notes.length &&
    notes.every(
      (n) =>
        typeof n?.id === "string" &&
        typeof n.title === "string" &&
        typeof n.body === "string",
    )
  )
    return notes;
  return starter;
}
