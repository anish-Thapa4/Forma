import { createSiteStorage } from "../kit/storage.js";
import { defaults, pack, parse } from "../kit/appearance.js";

export const storage = createSiteStorage("studio");
export const noteStore = createSiteStorage("folio", { section: "documents" });
export const directoryStore = createSiteStorage("directory", {
  section: "history",
  cache: ["recents"],
});
export const previewSession = createSiteStorage("studio", {
  section: "preview",
  scope: "session",
});
export const densityExamples = {
  Portfolio: createSiteStorage("portfolio-demo"),
  Journal: createSiteStorage("journal-demo"),
};

// Only the example views use tab-scoped selections.
const destinations = {
  appearance: storage,
  picker: storage,
  density: densityExamples.Portfolio,
  notes: noteStore,
  recents: directoryStore,
  club: previewSession,
  favorites: previewSession,
};
function transfer(field, value) {
  const store = destinations[field];
  return store.read(field) !== undefined || store.save(field, value);
}

// Keep unrelated fields and unreadable data intact during migration.
try {
  const record = JSON.parse(localStorage.getItem("forma"));
  if (record && typeof record === "object" && !Array.isArray(record)) {
    let changed = false;
    for (const field of Object.keys(destinations)) {
      if (Object.hasOwn(record, field) && transfer(field, record[field])) {
        delete record[field];
        changed = true;
      }
    }
    if (changed) {
      if (Object.keys(record).length)
        localStorage.setItem("forma", JSON.stringify(record));
      else localStorage.removeItem("forma");
    }
  }
} catch {
  // Leave the existing record available for recovery.
}

const legacy = {
  "forma:preferences:v1": ["appearance", parse],
  "forma:picker": [
    "picker",
    (style) => (style === "Picker sheet" ? style : "Compact menu"),
  ],
  "forma:matchbook:v1": ["notes", JSON.parse],
  "forma:arena:club": ["club", JSON.parse],
  "forma:drive:favorites": ["favorites", JSON.parse],
  "forma:drive:recent": ["recents", JSON.parse],
};

// Save independently so an invalid or oversized entry cannot erase the originals.
for (const [oldKey, [field, decode]] of Object.entries(legacy)) {
  try {
    const raw = localStorage.getItem(oldKey);
    if (raw === null) continue;
    if (transfer(field, decode(raw))) localStorage.removeItem(oldKey);
  } catch {
    // Leave malformed entries intact. Studio still works without disk access.
  }
}

export function readAppearance() {
  try {
    return parse(pack(storage.read("appearance", defaults)));
  } catch {
    return defaults;
  }
}
export function readPicker() {
  const style = storage.read("picker");
  return ["Compact menu", "Picker sheet"].includes(style) ? style : "Automatic";
}
