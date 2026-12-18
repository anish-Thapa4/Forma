import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { iconGroups } from "../src/kit/components/Icon/groups.js";
import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { parse, pack, defaults } from "../src/kit/appearance.js";
assert.deepEqual(parse(pack(defaults)), defaults);
assert.throws(() => parse(pack({ ...defaults, mode: "invalid" })));
const server = await preview({ preview: { host: "127.0.0.1" } });
let b;
try {
  b = await chromium.launch({ channel: "chrome" });
  const context = await b.newContext({ reducedMotion: "no-preference" });
  const p = await context.newPage();
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  p.setDefaultTimeout(3000);
  await p.goto(server.resolvedUrls.local[0]);
  const button = (name) => p.getByRole("button", { name, exact: true });
  const click = async (name) => {
    if (["Docs", "Example", "Settings"].includes(name)) {
      await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await p.waitForFunction(() => window.scrollY === 0);
    }
    await button(name).click();
  };
  const animation = (selector) =>
    p.locator(selector).evaluate((el) => getComputedStyle(el).animationName);
  const toggleMotion = () =>
    p.getByRole("switch", { name: "Reduce motion" }).click();
  const dropdown = (label) =>
    p.getByRole("button", { name: new RegExp("^" + label + ", ") });
  async function pick(label, value) {
    await dropdown(label).click();
    await p.getByRole("option", { name: value, exact: true }).click();
    await p.getByRole("listbox").waitFor({ state: "detached" });
  }
  const pill = "nav[data-sticky] .forma-indicator";

  await click("Example");
  assert.equal(await animation(pill), "forma-slide");
  assert.equal(await animation("main > .forma-page"), "forma-page");
  assert.ok(
    await p.locator(pill).evaluate((el) => {
      const old = el.closest("nav").firstElementChild;
      const next = el.parentElement;
      return (
        parseFloat(el.style.getPropertyValue("--forma-x")) ===
          old.offsetLeft - next.offsetLeft &&
        Math.abs(
          parseFloat(el.style.getPropertyValue("--forma-ratio")) -
            old.offsetWidth / next.offsetWidth,
        ) < 0.001
      );
    }),
  );
  const topic = async (name) => {
    await p
      .getByRole("navigation", { name: "Documentation" })
      .getByRole("link", { name, exact: true })
      .click();
    await p.getByRole("heading", { name, exact: true, level: 1 }).waitFor();
  };
  await click("Docs");
  await p.keyboard.press("ControlOrMeta+k");
  const faqSearch = p.getByRole("combobox", { name: "Search documentation" });
  await faqSearch.fill("faq");
  await faqSearch.press("Enter");
  const faq = p.getByRole("region", { name: "Developer FAQ" });
  await faq.waitFor();
  assert.equal(new URL(p.url()).hash, "#faq");
  const installQuestion = faq.getByRole("button", {
    name: /Can I install Forma/,
  });
  await installQuestion.press("Enter");
  assert.equal(await installQuestion.getAttribute("aria-expanded"), "true");
  await faq.getByRole("button", { name: /Why does npm/ }).click();
  assert.equal(await installQuestion.getAttribute("aria-expanded"), "false");
  await faq.getByText("npm ls @anish-thapa4/forma", { exact: true }).waitFor();
  await p.setViewportSize({ width: 320, height: 800 });
  for (const item of await faq.getByRole("button").all()) {
    await item.click();
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      320,
    );
  }
  await p.setViewportSize({ width: 1280, height: 720 });
  await topic("Project setup");
  const tree = p.locator(".guide pre").first();
  assert.match(await tree.innerText(), /main.jsx/);
  await click("Next.js");
  assert.match(await tree.innerText(), /layout.jsx/);
  await click("Add note");
  await p.getByText("Notes saved · 1").waitFor();
  await topic("Page layouts");
  await click("Published");
  assert.equal(
    await p.locator(".layout-sample progress").getAttribute("value"),
    "7",
  );
  await click("Workspace");
  await click("Evening walk");
  await p.getByText("Take the ridge.", { exact: true }).waitFor();
  await click("Directory");
  assert.equal(await p.locator(".layout-sample .directory .card").count(), 3);
  await click("Reader");
  await click("Dusk");
  await p.getByRole("heading", { name: "Dusk" }).waitFor();
  assert.match(await p.locator(".guide pre").innerText(), /layout="reader"/);
  // Switching back to a previous layout must replace the current preview.
  for (const name of [
    "Dashboard",
    "Workspace",
    "Directory",
    "Reader",
    "Dashboard",
  ]) {
    await click(name);
    const sample = p.locator(".layout-sample");
    assert.equal(await sample.count(), 1);
    assert.equal(await sample.locator(".shell").count(), 1);
    assert.equal(
      await sample.locator(".shell > ." + name.toLowerCase()).count(),
      1,
    );
    const example = p.locator(".guide pre");
    assert.equal(await example.count(), 1);
    assert.ok(
      (await example.innerText()).includes(
        'layout="' + name.toLowerCase() + '"',
      ),
    );
  }
  await topic("Launch checklist");
  await p.getByText("The controls look unstyled", { exact: true }).click();
  assert.equal(await p.locator(".setup-guide details[open]").count(), 1);
  await p.keyboard.press("ControlOrMeta+k");
  const find = p.getByRole("combobox", { name: "Search documentation" });
  await find.fill("motion");
  await find.press("Escape");
  await p.locator(".search-dialog").waitFor({ state: "detached" });
  await p.keyboard.press("ControlOrMeta+k");
  await find.fill("accordion");
  await find.press("Enter");
  await p.getByText("Where are notes stored?", { exact: true }).click();
  await click("Copy code");
  await p.getByText("Code copied", { exact: true }).waitFor();
  await click("Search docs");
  await find.fill("checkbox");
  await find.press("Enter");
  await p.getByRole("heading", { name: "Selection controls" }).waitFor();
  const background = (selector) =>
    p
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
  assert.equal(await background(".demo .toggle-thumb"), "rgb(255, 255, 255)");
  await topic("Slider");
  assert.equal(await background(".forma-slider-thumb"), "rgb(255, 255, 255)");
  const volume = p.getByRole("slider", { name: "Volume" });
  await volume.press("ArrowRight");
  assert.equal(await volume.inputValue(), "70");
  assert.equal(await volume.getAttribute("aria-valuetext"), "70%");
  await click("HTML / JavaScript");
  assert.match(await p.locator(".guide pre").innerText(), /h\(Slider,/);
  await topic("Navigation");
  await click("Stats");
  await p.getByText("10 wins · 2 draws · 2 losses").waitFor();
  const navbar = p.getByRole("region", { name: "Navbar preview" });
  await navbar.evaluate((el) => (el.scrollTop = 180));
  await navbar.getByRole("button", { name: "Expand navigation" }).click();
  await navbar
    .locator(".forma-settle")
    .evaluate((el) =>
      Promise.allSettled(el.getAnimations().map((a) => a.finished)),
    );
  await navbar.getByRole("button", { name: "Table" }).click();
  await p.getByText("1. Oakridge FC · 32 points").waitFor();
  await topic("Themes");
  await p.getByRole("button", { name: /^Terrace/ }).click();
  await p.waitForSelector("html[data-design=Terrace]");
  await p.getByRole("button", { name: /^Classic/ }).click();
  await topic("Design tokens");
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.testCopy = text;
        },
      },
    });
  });
  await click("Copy var(--accent)");
  assert.equal(await p.evaluate(() => window.testCopy), "var(--accent)");
  await click("Copy --accent value #c4b5fd");
  assert.equal(await p.evaluate(() => window.testCopy), "#c4b5fd");
  await p.evaluate(() => {
    delete navigator.clipboard;
    delete window.testCopy;
  });
  for (const value of (
    await p.locator(".token-value code").allTextContents()
  ).slice(0, 11)) {
    assert.match(value, /^#[0-9a-f]{6}$/i);
  }
  await topic("ProgressRing");
  assert.equal(await animation(".forma-progress-ring"), "none");
  await p.getByRole("slider").press("End");
  assert.equal(
    await p.getByRole("progressbar").getAttribute("aria-valuenow"),
    "100",
  );
  await topic("RoadmapChecklist");
  await p.getByRole("checkbox", { name: "Take field notes" }).check();
  await p.getByText("Field guide · 2 / 3").waitFor();
  await topic("TimelineScrubber");
  await p.getByRole("slider").press("End");
  await p.getByText("Publish the guide", { exact: true }).waitFor();
  await topic("InlineTerm");
  await click("twilight");
  await p.getByRole("dialog", { name: "twilight" }).waitFor();
  await p.keyboard.press("Escape");
  await topic("Quiz");
  await p.getByRole("radio", { name: "Dawn" }).check();
  await p.getByText("Correct. Dawn precedes sunrise.").waitFor();
  await p.getByRole("heading", { name: "Arguments" }).waitFor();
  await topic("Footer");
  await p.locator(".forma-footer a").last().click();
  await p.locator(".guide h1").filter({ hasText: "Installation" }).waitFor();
  await topic("Loading");
  assert.equal(
    await animation(".forma-loading:first-child > span"),
    "forma-spin",
  );
  await click("HTML / JavaScript");
  assert.match(await p.locator(".guide pre").innerText(), /h\(Loading,/);
  await click("React / Next.js");
  assert.match(await p.locator(".guide pre").innerText(), /@anish-thapa4/);
  await click("Search docs");
  await find.fill("lucide:trophy");
  await find.press("Enter");
  await p.getByRole("heading", { level: 1, name: "Icons" }).waitFor();
  assert.equal(
    await p.locator(".icon-grid svg.forma-icon").count(),
    Object.values(iconGroups).flat().length,
  );
  await pick("Category", "Workspace");
  await p.getByRole("searchbox", { name: "Search icons" }).fill("folder");
  await click("Select folder");
  await click("32");
  assert.equal(await p.locator(".icon-swatch svg").getAttribute("width"), "32");
  await click("HTML / JavaScript");
  assert.match(
    await p.locator(".guide pre").first().innerText(),
    /lucide:folder/,
  );
  await topic("Search");
  const files = p.getByRole("searchbox", { name: "Search files" });
  await files.fill("asset");
  await click("Clear search files");
  assert.equal(await files.inputValue(), "");
  assert.ok(await files.evaluate((node) => node === document.activeElement));
  await topic("Skeleton");
  assert.equal(await p.locator(".forma-skeleton span").count(), 3);
  await topic("Empty state");
  await click("Clear filters");
  await click("Apply filters");
  await topic("Pagination");
  await click("Next");
  await p.getByText("2 / 5").waitFor();
  await click("Docs");
  const settings = async () => click("Settings");
  const done = async () => {
    await p
      .locator(".settings")
      .getByRole("button", { name: "Close", exact: true })
      .click();
    await p.locator(".settings").waitFor({ state: "detached" });
  };
  await settings();
  await click("View guide");
  await p.getByRole("heading", { name: "Local storage", level: 1 }).waitFor();
  await click("Compact");
  await click("Journal");
  await p.locator('.storage-example ul[data-density="Comfortable"]').waitFor();
  await click("Portfolio");
  await p.locator('.storage-example ul[data-density="Compact"]').waitFor();
  await p.reload();
  await p.locator('.storage-example ul[data-density="Compact"]').waitFor();
  const peer = await p.context().newPage();
  await peer.goto(server.resolvedUrls.local[0] + "#local-storage");
  await peer.getByRole("button", { name: "Comfortable", exact: true }).click();
  await p.locator('.storage-example ul[data-density="Comfortable"]').waitFor();
  await peer.close();
  await topic("Transitions");
  await click("Wipe");
  assert.equal(await animation(".motion-panel"), "forma-wipe");
  await click("Next step");
  await p.locator(".motion-panel").getByText("In progress").waitFor();
  await topic("Action feedback");
  assert.equal(await animation(".motion-canvas .motion-tile"), "forma-confirm");
  await click("Ring");
  assert.equal(await animation(".motion-canvas .motion-tile"), "forma-ring");
  const bell = p.locator(".motion-canvas .motion-tile svg");
  assert.equal(
    await bell.evaluate((el) => el.getBoundingClientRect().width),
    18,
  );
  await click("Replay animation");
  assert.equal(await animation(".motion-canvas .motion-tile"), "forma-ring");
  await click("Shake");
  assert.equal(await animation(".motion-canvas .motion-tile"), "forma-shake");
  await topic("Entrances");
  await click("Pop");
  await button("Replay animation").first().click();
  assert.equal(await animation(".stage .forma-pop"), "forma-pop");
  await topic("Buttons");
  const tooltip = p.getByRole("tooltip");
  await button("Favorite").hover();
  await tooltip.waitFor();
  assert.equal(await tooltip.innerText(), "Add to favorites");
  assert.equal(
    await button("Favorite").getAttribute("aria-describedby"),
    await tooltip.getAttribute("id"),
  );
  await p.keyboard.press("Escape");
  await tooltip.waitFor({ state: "detached" });
  await click("Favorite");
  await topic("Selection controls");
  await p
    .getByRole("switch", { name: "Notifications" })
    .scrollIntoViewIfNeeded();
  await p.getByRole("switch", { name: "Notifications" }).focus();
  await p.keyboard.press("Tab");
  await p.keyboard.press("Shift+Tab");
  await tooltip.waitFor();
  assert.equal(await tooltip.innerText(), "Turn off notifications");
  await p.keyboard.press("Space");
  const notifications = p.getByRole("switch", { name: "Notifications" });
  assert.equal(await notifications.getAttribute("aria-checked"), "false");
  assert.deepEqual(
    await notifications
      .locator(".toggle-track")
      .evaluate((el) => [
        el.offsetWidth,
        el.offsetHeight,
        el.firstChild.offsetWidth,
      ]),
    [44, 24, 20],
  );
  await settings();
  await click("blue");
  await done();
  await topic("Card");
  assert.equal(
    await p
      .locator(".placeholder-image rect")
      .evaluate((el) => getComputedStyle(el).fill),
    "rgb(37, 99, 235)",
  );
  await topic("Selection controls");
  const checkbox = p.getByRole("checkbox", { name: "Remember me" });
  await checkbox.uncheck();
  await checkbox.check();
  const radio = p.getByRole("radio", { name: "Push alerts" });
  await radio.check();
  for (const el of [checkbox, radio]) {
    await el.evaluate((node) =>
      Promise.allSettled(node.getAnimations().map((a) => a.finished)),
    );
    assert.equal(
      await el.evaluate((node) => getComputedStyle(node, "::before").color),
      "rgb(255, 255, 255)",
    );
    assert.equal(
      await el.evaluate((node) => getComputedStyle(node).backgroundColor),
      "rgb(37, 99, 235)",
    );
  }
  await settings();
  await dropdown("Preset").click();
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForSelector("html[data-design=Frosted]");
  await dropdown("Preset").click();
  await p.keyboard.press("Escape");
  await p.getByRole("listbox").waitFor({ state: "detached" });
  await p.getByRole("radio", { name: "Picker sheet" }).check();
  await dropdown("Preset").click();
  await p.locator("dialog.forma-picker").waitFor();
  await p.keyboard.press("Home");
  await p.keyboard.press("Enter");
  await p.waitForSelector("html[data-design=Classic]");
  await p.locator("dialog.forma-picker").waitFor({ state: "detached" });
  await p.getByRole("radio", { name: "Compact menu" }).check();
  await done();
  await topic("Segmented control");
  await click("Monthly");
  assert.equal(
    await animation(".samples .demo .forma-indicator"),
    "forma-slide",
  );
  await settings();
  const logoColor = () =>
    p.locator(".brand-mark").evaluate(async (el) => {
      await Promise.allSettled(
        el.parentElement.getAnimations().map((a) => a.finished),
      );
      const style = getComputedStyle(el);
      return (
        style.maskImage.includes("forma-mark.svg") && style.backgroundColor
      );
    });
  await click("Light");
  assert.equal(await logoColor(), "rgb(24, 24, 27)");
  await click("Dark");
  assert.equal(await logoColor(), "rgb(250, 250, 250)");
  await done();
  await p.reload();
  await p.waitForSelector("html[data-effective-mode=dark]");
  await topic("Feedback");
  await click("Open dialog");
  assert.equal(await animation("dialog"), "forma-settle");
  await button("Close").hover();
  await p.locator('dialog [role="tooltip"]').waitFor();
  assert.equal(await tooltip.innerText(), "Close");
  await p.keyboard.press("Escape");
  await p.waitForSelector("dialog", { state: "detached" });
  assert.equal(
    await p.evaluate(() => document.activeElement.textContent),
    "Open dialog",
  );
  await settings();
  await toggleMotion();
  await done();
  await p.reload();
  await p.waitForSelector("html[data-still=true]");
  for (const preference of ["no-preference", "reduce"]) {
    if (preference === "reduce") {
      await p.emulateMedia({ reducedMotion: preference });
      await settings();
      await toggleMotion();
      await done();
      await p.waitForSelector("html[data-still=false]");
    }
    await click("Docs");
    await topic("Loading");
    assert.equal(await animation(".forma-loading:first-child > span"), "none");
    await topic("Transitions");
    assert.equal(await animation(".motion-panel"), "none");
    await topic("Action feedback");
    assert.equal(await animation(".motion-canvas .motion-tile"), "none");
    await topic("Design tokens");
    assert.equal(await animation(pill), "none");
    assert.equal(await animation("main > .forma-page"), "none");
    assert.equal(
      await p
        .locator(".token")
        .first()
        .evaluate((el) => getComputedStyle(el).opacity),
      "1",
    );
    await click("Docs");
    await topic("Feedback");
    await click("Open dialog");
    assert.equal(await animation("dialog"), "none");
    await click("Close");
    await p.waitForSelector("dialog", { state: "detached" });
  }
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await click("Example");

  await p.getByRole("navigation", { name: "Arena pages" }).waitFor();
  async function checkFilters() {
    const bounds = await p.locator(".arena-filter").evaluate((el) => {
      const rect = (selector) =>
        el.querySelector(selector).getBoundingClientRect();
      const picker = rect(".picker-trigger"),
        search = rect(".forma-search"),
        icon = rect(".forma-search svg");
      return [
        picker.top - search.top,
        picker.height - search.height,
        icon.top + icon.height / 2 - search.top - search.height / 2,
      ];
    });
    assert.ok(
      bounds.every((n) => Math.abs(n) < 1),
      JSON.stringify(bounds),
    );
  }
  await checkFilters();
  await click("Next");
  assert.equal(await animation(".ranking"), "forma-forward");
  await click("Previous");
  assert.equal(await animation(".ranking"), "forma-back");
  await settings();
  await p.getByRole("radio", { name: "Picker sheet" }).check();
  await done();
  await checkFilters();
  await settings();
  await p.getByRole("radio", { name: "Compact menu" }).check();
  await done();
  await click("Clubs");
  await click("Browse teams");
  await p.getByRole("searchbox", { name: "Search clubs" }).fill("xyz");
  assert.equal(await p.locator(".ranking").count(), 0);
  await click("Clear search");
  for (const name of ["Summit League", "Grove League", "Harbor League"]) {
    await pick("League", name);
    const teams = new Set();
    for (let i = 1; i <= 3; i++) {
      assert.equal(await p.locator(".club").count(), 5);
      for (const name of await p
        .locator(".club button")
        .evaluateAll((nodes) => nodes.map((n) => n.ariaLabel)))
        teams.add(name);
      if (i < 3) await click("Next");
    }
    assert.equal(teams.size, 15);
  }
  await p.locator(".club button").first().click();
  await click("Follow club");
  assert.equal(
    await animation(".club-name .forma-icon-filled"),
    "forma-confirm",
  );
  await click("Clubs");
  await button("Unfollow").waitFor();
  await click("Stats");
  await p
    .locator('.league-stats[data-forma-entry="visible"]')
    .first()
    .waitFor();
  await click("Standing");

  let releaseEditor;
  const editorReady = new Promise((resolve) => {
    releaseEditor = resolve;
  });
  await p.route("**/folio-*.js", async (route) => {
    await editorReady;
    await route.continue();
  });
  await click("Workspace");
  try {
    await p.getByText("Opening Folio").waitFor();
    await p.locator(".folio-loading .forma-skeleton").waitFor();
  } finally {
    releaseEditor();
  }
  const body = p.getByRole("textbox", { name: "Note body" });
  await body.waitFor();
  await click("Search notes");
  assert.equal(await animation(".library"), "forma-back");
  const noteSearch = p.getByRole("searchbox", { name: "Search notes" });
  assert.ok(
    await noteSearch.evaluate((input) => input === document.activeElement),
  );
  await noteSearch.fill("no-result-xyz");
  await noteSearch.press("Escape");
  assert.equal(await noteSearch.inputValue(), "");
  await noteSearch.press("Escape");
  await click("Library");
  await p
    .getByRole("searchbox", { name: "Search notes" })
    .fill("no-result-xyz");
  await click("Clear search");
  await click("New note");
  await p.getByRole("textbox", { name: "Note title" }).fill("Test notebook");
  await body.click();
  await p.keyboard.type("Match notes");
  await p.keyboard.press("ControlOrMeta+a");
  await click("Bold");
  await pick("Note font", "Serif");
  await p.getByLabel("Word goal").fill("4");
  await p.locator(".writing-goal").getByText("50%").waitFor();
  await click("Open DriveOnGo");
  await click("Clear recents");
  assert.equal(await p.locator(".recents").count(), 0);
  await click("Undo");
  await p.locator(".recents").waitFor();
  await click("Favorites");
  await p.getByText("No favorites yet").waitFor();
  await click("Show all apps");
  await p.getByRole("searchbox", { name: "Search apps" }).fill("xyz");
  await click("Show all apps");
  await click("Favorite Folio");
  const favorite = button("Favorite Folio").locator(".forma-icon-filled");
  assert.ok(
    await favorite.evaluate(
      (svg) =>
        getComputedStyle(svg.querySelector("path")).fill ===
        getComputedStyle(svg).color,
    ),
  );
  assert.equal(
    await animation(".app-card .forma-icon-filled"),
    "forma-confirm",
  );
  await click("Favorites");
  assert.equal(await button("Open Arena").count(), 0);
  await p.getByRole("searchbox", { name: "Search apps" }).fill("Writing");
  await click("Open Folio");
  assert.match(await body.innerText(), /Match notes/);
  await p.reload();
  await click("Example");
  await click("Workspace");
  assert.match(await body.innerText(), /Match notes/);
  assert.equal(
    await body
      .locator("[data-slate-string]")
      .first()
      .evaluate((n) => getComputedStyle(n).fontWeight),
    "700",
  );
  await click("Directory");
  await click("Open Arena");
  await click("Clubs");
  await click("Club notes");
  assert.match(await body.innerText(), /Match notes/);
  await click("Docs");
  for (const width of [1440, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 900 });
    await settings();
    if (width === 390) {
      await p.getByRole("radio", { name: "Picker sheet" }).check();
      await dropdown("Preset").click();
      assert.equal(await animation("dialog.forma-picker"), "forma-sheet");
      await p.getByRole("option", { name: "Classic" }).click();
      await p.locator("dialog.forma-picker").waitFor({ state: "detached" });
      await p.getByRole("radio", { name: "Compact menu" }).check();
    }
    for (const mode of ["Light", "Dark"]) {
      await click(mode);
      for (const design of [
        "Classic",
        "Frosted",
        "Brutalism",
        "Terrace",
        "Gazette",
      ]) {
        await pick("Preset", design);
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
          design + " " + width,
        );
      }
    }

    await done();
    await click("Example");
    for (const layout of ["Workspace", "Directory", "Dashboard"]) {
      await click(layout);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
        layout + " " + width,
      );
    }
    await click("Docs");
  }
  await click("Example");
  await click("Reader");
  await click("Increase text size");
  await p.getByText("20 px").waitFor();
  await click("Next");
  await p.getByRole("heading", { name: "The midday street" }).waitFor();
  await click("Previous");
  await p.getByRole("heading", { name: "Before sunrise" }).waitFor();
  for (const [layout, component] of [
    ["Workspace", "Transitions"],
    ["Directory", "Staggered reveal"],
    ["Dashboard", "Icons"],
    ["Workspace", "Breadcrumbs"],
    ["Workspace", "Loading"],
    ["Workspace", "Skeleton"],
    ["Directory", "Footer"],
    ["Directory", "Empty state"],
    ["Dashboard", "Navigation"],
  ]) {
    await click(layout);
    await p.locator(".component-map summary").click();
    const links = p.locator(".component-map a");
    const items = await links.allTextContents();
    for (const name of [
      "Icons",
      "Search",
      "Entrances",
      "Interactions",
      "Action feedback",
    ])
      assert.ok(items.includes(name), layout + " needs " + name);
    await p
      .locator(".component-map")
      .getByRole("link", { name: component, exact: true })
      .click();
    await p.locator(".guide h1").filter({ hasText: component }).waitFor();
    await p.goBack();
    await p.locator(".layout-preview").waitFor();
  }
  const stored = await p.evaluate(() =>
    Object.fromEntries(
      Object.keys(localStorage).map((key) => [
        key,
        JSON.parse(localStorage.getItem(key)),
      ]),
    ),
  );
  for (const [key, field] of [
    ["studio:v1:preferences", "appearance"],
    ["studio:v1:preferences", "picker"],
    ["folio:v1:documents", "notes"],
    ["directory:v1:history", "recents"],
    ["portfolio-demo:v1:preferences", "density"],
  ]) {
    assert.ok(Object.hasOwn(stored["forma:" + key], field), field);
  }
  for (const value of Object.values(stored)) {
    assert.ok(
      !Object.hasOwn(value, "club") && !Object.hasOwn(value, "favorites"),
    );
  }
  await p.goto(server.resolvedUrls.local[0] + "#installation");
  const snippets = p.locator(".guide pre code");
  const { version } = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(
    await snippets.first().innerText(),
    "npm install github:anish-thapa4/Forma#v" + version,
  );
  const hosted = await snippets
    .filter({ hasText: "<script type=" })
    .innerText();
  const kit = "https://anish-thapa4.github.io/Forma/kit/";
  for (const file of ["forma.css", "forma.js"])
    assert.ok(hosted.includes(kit + file));
  const snippet = hosted.replaceAll(kit, server.resolvedUrls.local[0] + "kit/");
  const demo = createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.end("<!doctype html>" + snippet);
  });
  await new Promise((resolve) => demo.listen(0, "127.0.0.1", resolve));
  try {
    await p.goto("http://127.0.0.1:" + demo.address().port + "/");
  } finally {
    demo.close();
  }
  await button("Get started").waitFor();
  assert.equal(
    await button("Get started").evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--accent").trim(),
    ),
    "#c4b5fd",
  );
  await click("Get started");
  await p.getByText("Welcome to Forma!").waitFor();
  assert.deepEqual(errors, []);
  console.log("Passed");
} finally {
  await b?.close();
  server.httpServer.close();
}
