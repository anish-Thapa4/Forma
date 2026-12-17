"use client";
import "@anish-thapa4/forma/styles.css";
import {
  createStorage,
  createSiteStorage,
  Icon,
  SearchField,
  Toggle,
  Loading,
  Footer,
  Breadcrumbs,
  EmptyState,
  Skeleton,
  Navigation,
  Dropdown,
  Button,
  apply,
  defaults,
} from "@anish-thapa4/forma";
import { useState } from "react";
export function Consumer() {
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState<"Home" | "Notes">("Notes");
  return (
    <>
      <Icon name="lucide:star" filled />
      <Icon name="lucide:house" size={24} label="Home" />
      <SearchField label="Search" value="" onChange={(value) => value.trim()} />
      <Navigation
        label="Pages"
        values={["Home", "Notes"]}
        value={page}
        onChange={setPage}
      />
      <Dropdown
        label="Folder"
        values={["Home", "Notes"]}
        value={page}
        onChange={setPage}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { label: "Library", onClick: () => setPage("Notes") },
        ]}
        current={page}
      />
      <Toggle label="Sync" value={busy} onChange={setBusy} />
      {busy ? (
        <>
          <Loading label="Syncing" />
          <Skeleton />
        </>
      ) : (
        <EmptyState
          title="No notes"
          action={<Button onClick={() => apply(defaults)}>Reset theme</Button>}
        />
      )}
      <Footer>My workspace</Footer>
    </>
  );
}
// @ts-expect-error Toggle state is boolean
const invalid = <Toggle label="Sync" value="yes" onChange={() => {}} />;

const store = createStorage<{ compact: boolean; recents: string[] }>("test", {
  cache: ["recents"],
});
const compact: boolean = store.read("compact", false);
store.save("compact", compact);
// @ts-expect-error Only the declared fields can be saved.
store.save("other", true);

const settings = createSiteStorage<{ compact: boolean }>("portal", {
  section: "preferences",
  version: 2,
});
settings.save("compact", true);
// @ts-expect-error Boolean preferences do not accept strings
settings.save("compact", "yes");

// @ts-expect-error The offline gallery only offers bundled icons
const missingIcon = <Icon name="unknown:missing" />;
