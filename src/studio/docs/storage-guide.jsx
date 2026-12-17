import React, { useEffect, useState } from "react";
import { Segments, Badge } from "../../kit/ui.jsx";
import { densityExamples } from "../storage.js";

const readDensity = (storage) =>
  storage.read("density") === "Compact" ? "Compact" : "Comfortable";

export function StorageGuide({ Code, kit }) {
  const [site, setSite] = useState("Portfolio");
  const storage = densityExamples[site];
  const [density, setDensity] = useState(() => readDensity(storage));
  const [status, setStatus] = useState("");
  useEffect(
    () =>
      storage.subscribe(() => {
        setDensity(readDensity(storage));
        setStatus("Updated from another tab");
      }),
    [storage],
  );
  return (
    <>
      <p className="intro">
        Use one storage helper across many sites. Give each site a stable ID and
        group related data into sections that can change independently.
      </p>
      <h2>Try two sites</h2>
      <p>
        Change Portfolio’s spacing, then switch to Journal. Each sample
        remembers its own value across reloads. Watch the storage key change as
        you switch.
      </p>
      <div className="demo storage-example">
        <div className="row between wrap">
          <b>Site</b>
          <Segments
            label="Example site"
            values={Object.keys(densityExamples)}
            value={site}
            onChange={(next) => {
              setSite(next);
              setDensity(readDensity(densityExamples[next]));
              setStatus("");
            }}
          />
        </div>
        <div className="row between wrap">
          <b>Spacing</b>
          <Segments
            label="List density"
            values={["Comfortable", "Compact"]}
            value={density}
            onChange={(next) => {
              setDensity(next);
              setStatus(
                storage.save("density", next)
                  ? "Saved in this browser"
                  : "Kept in this tab only",
              );
            }}
          />
        </div>
        <small role="status">{status}</small>
        <ul data-density={density}>
          {["Design review", "Release notes", "Weekly plan"].map((text, i) => (
            <li className="row between" key={text}>
              {text}
              {i === 0 ? (
                <Badge>Pinned</Badge>
              ) : (
                <small>{i === 1 ? "Yesterday" : "Monday"}</small>
              )}
            </li>
          ))}
        </ul>
        <code>{storage.key} → density</code>
      </div>
      <h2>1. Choose a site and section</h2>
      <p>
        Forma builds keys as <code>forma:site:v1:section</code>. Set the site ID
        once in your app’s settings module. The default section is{" "}
        <code>preferences</code>. Add sections as you need them.
      </p>
      <Code lang="ts">{`import { createSiteStorage } from "@anish-thapa4/forma";

const site = "my-site";
export const settings = createSiteStorage<{ compact: boolean }>(site);
export const drafts = createSiteStorage<{ text: string }>(site, {
  section: "drafts"
});
export const cache = createSiteStorage<{ results: string[] }>(site, {
  section: "cache",
  cache: ["results"]
});`}</Code>
      <p>
        For HTML / JavaScript, import the same helper from the hosted kit once
        the new build is deployed. Each call returns the same API as the React
        package.
      </p>
      <Code lang="js">{`import { createSiteStorage } from "${kit}forma.js";

const settings = createSiteStorage("my-site");
const compact = settings.read("compact", false);
const saved = settings.save("compact", !compact);`}</Code>
      <h2>2. Read and save a setting</h2>
      <p>
        Save the TypeScript module as <code>settings.ts</code>. In React, read
        after mounting to keep the server and first browser render consistent.
        Subscribe to changes from other tabs and return the cleanup function.
      </p>
      <Code lang="tsx">{`"use client";

import { useEffect, useState } from "react";
import { Toggle } from "@anish-thapa4/forma";
import { settings } from "./settings";

export default function DensitySetting() {
  const [compact, setCompact] = useState(false);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    const refresh = () => setCompact(settings.read("compact", false));
    refresh();
    return settings.subscribe(refresh);
  }, []);

  return (
    <div>
      Compact view
      <Toggle label="Compact view" value={compact}
        onChange={value => {
          setCompact(value);
          setSaved(settings.save("compact", value));
        }} />
      {!saved && <p role="status">Kept in this tab only</p>}
    </div>
  );
}`}</Code>
      <h2>3. Handle limited space</h2>
      <p>
        Use JSON values. If a write exceeds the quota, Forma drops the cache
        fields you listed and retries. A false result means the field was not
        saved to disk. Keep the current view usable and tell the user before
        they reload.
      </p>
      <h2>4. Organize a growing collection of sites</h2>
      <dl className="storage-fields">
        {[
          [
            "Site",
            "Choose a short, stable ID per app. Two projects on the same hostname and port can share an origin even when their paths differ.",
          ],
          [
            "Section",
            "Separate settings, drafts and disposable caches. A write replaces one field in its section.",
          ],
          [
            "Version",
            "Start at version 1. For a breaking change, read the old version, convert the data and save to the new version before removing old data.",
          ],
          [
            "Scope",
            "The default local scope survives a reload. Choose session for settings that belong to one browser tab.",
          ],
        ].map(([field, text]) => (
          <div key={field}>
            <dt>
              <code>{field}</code>
            </dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <Code lang="js">{`const wizard = createSiteStorage("my-site", {
  section: "onboarding",
  version: 2,
  scope: "session"
});
wizard.save("step", 2);
console.log(wizard.key); // forma:my-site:v2:onboarding`}</Code>
      <p>
        Inspect the keys in your browser’s Local Storage and Session Storage
        panels. Namespaces keep keys distinct. They do not restrict access by
        other scripts on the same origin or sync data across domains or devices.
      </p>
    </>
  );
}
