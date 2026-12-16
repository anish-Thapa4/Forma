import { Progress, Notice } from "../../kit/ui.jsx";
import React, { useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Undo2,
  Redo2,
  PanelLeft,
  Save,
  Download,
  Upload,
  Copy,
  FileText,
  Plus,
  Search,
  List,
  NotebookPen,
} from "lucide-react";
import { Slate, Editable, withReact, ReactEditor, useSlate } from "slate-react";
import { createEditor, Editor, Element, Node, Transforms } from "slate";
import { withHistory } from "slate-history";
import { PreviewHeader } from "./preview.jsx";
import { Action } from "../../kit/action.jsx";
import { Toggle } from "../../kit/ui.jsx";
import { Dropdown } from "../../kit/dropdown.jsx";

function blocks(text) {
  return text
    .split("\n")
    .map((line) => ({ type: "Paragraph", children: [{ text: line }] }));
}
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
starter[0].body = starter[0].content.map(Node.string).join("\n");
export function readNotes() {
  try {
    const notes = JSON.parse(localStorage.getItem("forma:matchbook:v1"));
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
  } catch {}
  return starter;
}
function Tool({ label, icon: Icon, action, pressed }) {
  return (
    <Action
      className="note-tool"
      aria-label={label}
      aria-pressed={pressed}
      onClick={action}
    >
      <Icon size={17} />
    </Action>
  );
}
function mark(editor, name) {
  if (Editor.marks(editor)?.[name]) Editor.removeMark(editor, name);
  else Editor.addMark(editor, name, true);
  ReactEditor.focus(editor);
}
function Toolbar({ picker, note, edit }) {
  const editor = useSlate();
  const node =
    editor.selection &&
    Editor.above(editor, { match: (n) => Element.isElement(n) })?.[0];
  function block(type) {
    Transforms.setNodes(
      editor,
      { type },
      { match: (n) => Element.isElement(n) },
    );
    ReactEditor.focus(editor);
  }
  return (
    <div
      className="note-toolbar"
      role="toolbar"
      aria-label="Text formatting"
      onMouseDown={(e) => {
        if (!e.target.closest("button")) return;
        e.preventDefault();
        // Selection events can lag behind a fast toolbar click.
        const selection = window.getSelection();
        if (
          selection?.rangeCount &&
          ReactEditor.hasDOMNode(editor, selection.anchorNode)
        ) {
          const range = ReactEditor.toSlateRange(editor, selection, {
            exactMatch: false,
            suppressThrow: true,
          });
          if (range) Transforms.select(editor, range);
        }
        if (!editor.selection)
          Transforms.select(editor, Editor.start(editor, []));
      }}
    >
      {[
        [Bold, "Bold"],
        [Italic, "Italic"],
        [Underline, "Underline"],
      ].map(([Icon, name]) => (
        <Tool
          key={name}
          label={name}
          icon={Icon}
          action={() => mark(editor, name.toLowerCase())}
          pressed={!!Editor.marks(editor)?.[name.toLowerCase()]}
        />
      ))}
      <Dropdown
        variant={picker}
        label="Text style"
        values={["Paragraph", "Heading 1", "Heading 2", "Bullet"]}
        value={node?.type || "Paragraph"}
        onChange={block}
      />
      <Dropdown
        variant={picker}
        label="Note font"
        values={["Default", "Serif", "Mono"]}
        value={note.font || "Default"}
        onChange={(font) => edit({ font })}
      />
      <Tool
        label="Bulleted list"
        icon={List}
        pressed={node?.type === "Bullet"}
        action={() => block(node?.type === "Bullet" ? "Paragraph" : "Bullet")}
      />
      <Tool label="Undo" icon={Undo2} action={() => editor.undo()} />
      <Tool label="Redo" icon={Redo2} action={() => editor.redo()} />
    </div>
  );
}
function EditorPane({ note, edit, picker }) {
  const [editor] = useState(() => withHistory(withReact(createEditor())));
  return (
    <Slate
      editor={editor}
      initialValue={note.content || blocks(note.body)}
      onValueChange={(content) =>
        edit({ content, body: content.map(Node.string).join("\n") })
      }
    >
      <Toolbar {...{ picker, note, edit }} />
      <div className="paper">
        <Editable
          aria-label="Note body"
          placeholder="Start typing…"
          data-font={note.font}
          spellCheck
          renderElement={({ attributes, children, element }) => (
            <div {...attributes} data-block={element.type}>
              {children}
            </div>
          )}
          renderLeaf={({ attributes, children, leaf }) => (
            <span
              {...attributes}
              style={{
                fontWeight: leaf.bold ? 700 : undefined,
                fontStyle: leaf.italic ? "italic" : undefined,
                textDecoration: leaf.underline ? "underline" : undefined,
              }}
            >
              {children}
            </span>
          )}
          onKeyDown={(e) => {
            if (e.ctrlKey || e.metaKey) {
              if (e.key.toLowerCase() === "a") {
                e.preventDefault();
                Transforms.select(editor, Editor.range(editor, []));
                return;
              }
              const type = { b: "bold", i: "italic", u: "underline" }[
                e.key.toLowerCase()
              ];
              if (type) {
                e.preventDefault();
                mark(editor, type);
              }
            }
          }}
        />
        <small className="words">
          {note.body.match(/\S+/g)?.length || 0} words
        </small>
      </div>
    </Slate>
  );
}

export function Folio({
  notes,
  selected,
  choose,
  save,
  auto,
  setAuto,
  dirty,
  toast,
  picker,
  home,
}) {
  const [sidebar, toggle] = useState(false),
    [query, filter] = useState("");
  const file = useRef(null);
  const note = notes.find((n) => n.id === selected) || notes[0];
  const words = note.body.match(/\S+/g)?.length || 0;
  const goal = note.goal ?? 100;
  function edit(change) {
    save(notes.map((n) => (n === note ? { ...note, ...change } : n)));
  }
  function create(title = "", body = "") {
    const id = crypto.randomUUID();
    save([{ id, title, body }, ...notes]);
    choose(id);
    filter("");
    toggle(false);
    requestAnimationFrame(() => document.querySelector(".note-title")?.focus());
  }
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([note.body], { type: "text/plain" }));
    a.download = (note.title || "Note") + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const list = notes.filter((n) =>
    (n.title + " " + n.body).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div
      className="drive notes-preview forma-page"
      data-open={sidebar}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      {sidebar && (
        <section className="library" aria-label="Notes library">
          <div className="row between">
            <h3>Folio</h3>
            <Tool
              label="Close sidebar"
              icon={PanelLeft}
              action={() => toggle(false)}
            />
          </div>
          <div className="search">
            <Search size={15} />
            <input
              className="field"
              type="search"
              placeholder="Search notes"
              aria-label="Search notes"
              value={query}
              onChange={(e) => filter(e.target.value)}
            />
          </div>
          <b>Your notes</b>
          <div className="note-links">
            {list.map((n) => (
              <Action
                key={n.id}
                aria-pressed={n.id === note.id}
                tooltip={"Open " + (n.title || "Untitled note")}
                onClick={() => {
                  choose(n.id);
                  toggle(false);
                }}
              >
                <FileText size={15} />
                <span>{n.title || "Untitled note"}</span>
              </Action>
            ))}
            {!list.length && <small>No matching notes</small>}
          </div>
          <Action className="field new-note" onClick={() => create()}>
            <Plus size={16} /> New note
          </Action>
        </section>
      )}
      <article>
        <PreviewHeader name="Folio" icon={<NotebookPen size={21} />}>
          <Tool
            label="Toggle sidebar"
            icon={PanelLeft}
            action={() => toggle(!sidebar)}
          />
          {home}
        </PreviewHeader>
        <div className="note-actions row between wrap">
          <label className="row">
            Auto Save
            <Toggle
              label="Autosave"
              size="sm"
              value={auto}
              onChange={(v) => {
                setAuto(v);
                if (v) save(notes, true);
              }}
            />
          </label>
          <Tool
            label="Save"
            icon={Save}
            action={() => {
              if (save(notes, true)) toast("Note saved");
            }}
          />
          <Tool label="Export plain text" icon={Upload} action={download} />
          <Tool
            label="Import plain text"
            icon={Download}
            action={() => file.current.click()}
          />
          <input
            hidden
            ref={file}
            type="file"
            accept=".txt,.md"
            onChange={async (e) => {
              const f = e.target.files[0];
              e.target.value = "";
              if (f) create(f.name.replace(/\.(md|txt)$/i, ""), await f.text());
            }}
          />
          <Tool
            label="Copy note"
            icon={Copy}
            action={async () => {
              try {
                await navigator.clipboard.writeText(
                  note.title + "\n\n" + note.body,
                );
                toast("Note copied");
              } catch {
                toast("Clipboard unavailable");
              }
            }}
          />
        </div>
        {dirty && (
          <Notice title="Unsaved changes">
            Save your notes before closing Forma.
          </Notice>
        )}
        <input
          className="field note-title"
          aria-label="Note title"
          placeholder="Untitled note"
          value={note.title}
          onChange={(e) => edit({ title: e.target.value })}
        />
        <EditorPane key={note.id} {...{ note, edit, picker }} />
        <div className="writing-goal">
          {goal > 0 && (
            <Progress
              label={
                words >= goal ? "Goal reached" : words + " / " + goal + " words"
              }
              value={words}
              max={goal}
            />
          )}
          <label>
            Word goal{" "}
            <input
              className="field"
              type="number"
              min="0"
              max="999999"
              placeholder="Off"
              value={goal || ""}
              onChange={(e) =>
                edit({
                  goal: Math.min(
                    999999,
                    Math.max(0, Math.floor(Number(e.target.value))),
                  ),
                })
              }
            />
          </label>
        </div>
      </article>
    </div>
  );
}
