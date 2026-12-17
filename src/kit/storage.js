// Encode each segment so names containing separators cannot collide.
export function createSiteStorage(
  site,
  { section = "preferences", version = 1, ...options } = {},
) {
  if (
    ![site, section].every(
      (value) => typeof value === "string" && value.trim(),
    ) ||
    !Number.isSafeInteger(version) ||
    version < 1
  )
    throw new TypeError("Provide a site, section and positive integer version");
  const key = [
    "forma",
    encodeURIComponent(site),
    "v" + version,
    encodeURIComponent(section),
  ].join(":");
  return createStorage(key, options);
}

// Resolve browser storage lazily so module imports are safe during SSR.
export function createStorage(key, { cache = [], scope = "local" } = {}) {
  const backend = () => (scope === "session" ? sessionStorage : localStorage);
  let raw;
  let stored = {};
  const pending = new Map();

  function refresh() {
    const next = backend().getItem(key);
    if (next === raw) return;
    const parsed = next === null ? {} : JSON.parse(next);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      throw new Error("Invalid storage record");
    stored = parsed;
    raw = next;
  }

  function read(field, fallback) {
    if (pending.has(field)) return pending.get(field);
    try {
      refresh();
    } catch {
      // Keep the last valid snapshot if the browser blocks storage.
    }
    return Object.hasOwn(stored, field) ? stored[field] : fallback;
  }

  function save(field, value) {
    if (typeof window === "undefined") return false;
    pending.set(field, value);
    try {
      // Merge only this tab's outstanding writes into the latest record.
      refresh();
      const next = { ...stored, ...Object.fromEntries(pending) };
      let json = JSON.stringify(next);
      try {
        backend().setItem(key, json);
      } catch (error) {
        if (!cache.length || error.name !== "QuotaExceededError") throw error;
        for (const name of cache) delete next[name];
        json = JSON.stringify(next);
        backend().setItem(key, json);
      }
      stored = next;
      raw = json;
      pending.clear();
      return Object.hasOwn(next, field);
    } catch {
      return false;
    }
  }

  function subscribe(listener) {
    if (typeof window === "undefined") return () => {};
    function changed(event) {
      if (
        (event.key === key || event.key === null) &&
        event.storageArea === backend()
      )
        listener();
    }
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }
  return { key, read, save, subscribe };
}
