import { createServer } from "node:http";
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
  const p = await b.newPage({ reducedMotion: "no-preference" });
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  p.setDefaultTimeout(3000);
  await p.goto(server.resolvedUrls.local[0]);
  const button = (name) => p.getByRole("button", { name, exact: true });
  const click = async (name) => {
    if (["Docs", "Layouts", "Settings"].includes(name)) {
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

  await click("Layouts");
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
  await p.keyboard.press("ControlOrMeta+k");
  const find = p.getByRole("combobox", { name: "Search documentation" });
  await find.fill("accordion");
  await find.press("Enter");
  await p.getByText("Where are notes stored?", { exact: true }).click();
  await click("Copy code");
  await p.getByText("Code copied", { exact: true }).waitFor();
  await click("Search docs");
  await find.fill("checkbox");
  await find.press("Enter");
  await p.getByRole("heading", { name: "Selection controls" }).waitFor();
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
    "rgb(59, 130, 246)",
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
      "rgb(59, 130, 246)",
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
  assert.equal(await animation(".samples .forma-indicator"), "forma-slide");
  await settings();
  await click("Dark");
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
  await click("Layouts");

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
  await click("Clubs");
  await button("Unfollow").waitFor();
  await click("Stats");
  await p.locator(".league-stats").first().waitFor();
  await click("Standing");

  await click("Workspace");
  const body = p.getByRole("textbox", { name: "Note body" });
  await body.waitFor();
  await click("Toggle sidebar");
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
  await p.getByRole("searchbox", { name: "Search apps" }).fill("xyz");
  await click("Show all apps");
  await click("Favorite Folio");
  await click("Favorites");
  assert.equal(await button("Open Arena").count(), 0);
  await p.getByRole("searchbox", { name: "Search apps" }).fill("Writing");
  await click("Open Folio");
  assert.match(await body.innerText(), /Match notes/);
  await p.reload();
  await click("Layouts");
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
    await click("Layouts");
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
  await click("Layouts");
  for (const [layout, component] of [
    ["Workspace", "Selection controls"],
    ["Directory", "Notice"],
    ["Dashboard", "Pagination"],
  ]) {
    await click(layout);
    await p.locator(".component-map summary").click();
    await p.locator(".component-map a").filter({ hasText: component }).click();
    await p.locator(".guide h1").filter({ hasText: component }).waitFor();
    await p.goBack();
    await p.locator(".layout-preview").waitFor();
  }
  await p.goto(server.resolvedUrls.local[0] + "#installation");
  const hosted = await p.locator(".guide pre code").first().innerText();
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
