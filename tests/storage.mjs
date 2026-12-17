import assert from "node:assert/strict";
import { createStorage, createSiteStorage } from "../src/kit/storage.js";
import { defaults, pack } from "../src/kit/appearance.js";
const data = new Map([
  [
    "forma",
    JSON.stringify({
      density: "Compact",
      club: 0,
      favorites: ["Folio"],
      other: true,
    }),
  ],
  ["forma:preferences:v1", pack(defaults)],
  ["forma:picker", "Picker sheet"],
  [
    "forma:matchbook:v1",
    JSON.stringify([{ id: "1", title: "Plan", body: "Hello" }]),
  ],
  ["forma:drive:recent", "bad JSON"],
  ["other-app", "unchanged"],
]);
globalThis.window = new EventTarget();
let blocked = false;
function backend(map) {
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem(key, value) {
      if (blocked) throw new Error("Blocked");
      if (value.length > 1000)
        throw new DOMException("Full", "QuotaExceededError");
      map.set(key, value);
    },
    removeItem: (key) => map.delete(key),
  };
}
globalThis.localStorage = backend(data);
globalThis.sessionStorage = backend(new Map());
const {
  storage,
  noteStore,
  previewSession,
  readPicker,
  readAppearance,
  densityExamples,
} = await import("../src/studio/storage.js");
assert.deepEqual(readAppearance(), defaults);
assert.equal(readPicker(), "Picker sheet");
assert.equal(previewSession.read("club"), 0);
assert.deepEqual(previewSession.read("favorites"), ["Folio"]);
assert.equal(noteStore.read("notes")[0].body, "Hello");
assert.equal(densityExamples.Portfolio.read("density"), "Compact");
assert.equal(densityExamples.Journal.read("density"), undefined);
assert.deepEqual(JSON.parse(data.get("forma")), { other: true });
assert.equal(data.has("forma:matchbook:v1"), false);
assert.equal(data.has(previewSession.key), false);
assert.equal(data.get("other-app"), "unchanged");
assert.equal(data.get("forma:drive:recent"), "bad JSON");
const preferences = createSiteStorage("shop");
assert.equal(preferences.key, "forma:shop:v1:preferences");
preferences.save("theme", "dark");
for (const separate of [
  createSiteStorage("shop", { section: "drafts" }),
  createSiteStorage("shop", { version: 2 }),
  createSiteStorage("shop", { scope: "session" }),
  createSiteStorage("portal"),
])
  assert.equal(separate.read("theme"), undefined);
assert.equal(createSiteStorage("shop").read("theme"), "dark");
assert.throws(() => createSiteStorage(" "), TypeError);
assert.throws(() => createSiteStorage("shop", { version: 0 }), TypeError);
assert.notEqual(
  createSiteStorage("a:v1:b").key,
  createSiteStorage("a", { section: "b:v1:preferences" }).key,
);
const cache = createStorage("demo", { cache: ["list"] });
assert.equal(cache.save("list", "x".repeat(925)), true);
assert.equal(cache.save("settings", "s".repeat(100)), true);
assert.equal(cache.read("list"), undefined);
assert.equal(cache.read("settings").length, 100);
blocked = true;
data.set("forma:drive:recent", '["Arena"]');
const retry = await import("../src/studio/storage.js?blocked");
assert.deepEqual(retry.directoryStore.read("recents"), ["Arena"]);
assert.ok(data.has("forma:drive:recent"));
assert.equal(storage.save("picker", "Compact menu"), false);
assert.equal(storage.read("picker"), "Compact menu");
assert.equal(JSON.parse(data.get(storage.key)).picker, "Picker sheet");
blocked = false;
assert.equal(storage.save("density", "Compact"), true);
assert.equal(JSON.parse(data.get(storage.key)).picker, "Compact menu");
assert.equal(JSON.parse(data.get(noteStore.key)).notes[0].body, "Hello");
console.log("Storage checks passed");
