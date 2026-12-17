import { readFileSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import * as reactKit from "../lib/index.js";
const entry = readFileSync("lib/index.js", "utf8");
assert.match(entry, /^["']use client["']/);
assert.match(entry, /from\s*["']react["']/);
assert.match(entry, /from\s*["']react-dom["']/);
const types = readFileSync("lib/index.d.ts", "utf8");
const js = readFileSync("dist/kit/forma.js", "utf8");
for (const name of Object.keys(reactKit)) {
  assert.ok(
    types.includes(" " + name + "(") ||
      types.includes(" " + name + "<") ||
      types.includes(" " + name + ":"),
    "Missing declaration for " + name,
  );
  assert.ok(js.includes(name), "Browser kit missing " + name);
}
assert.equal(
  readFileSync("lib/styles.css", "utf8"),
  readFileSync("dist/kit/forma.css", "utf8"),
  "The browser and React kits should ship identical styles",
);
for (const file of [
  "dist/kit/forma.css",
  "dist/kit/forma.js",
  "lib/index.js",
  "lib/index.d.ts",
  "lib/styles.css",
]) {
  assert.ok(statSync(file).size > 0);
  console.log("Verified " + file);
}
