import React from "react";
import { installCommand } from "./setup.jsx";
import { Accordion } from "../../kit/ui.jsx";

const questions = [
  {
    title: "Can I install Forma without an npm account?",
    content: (
      <>
        Yes. Run <code>{installCommand}</code> from your project root. npm gets
        the compiled package from GitHub. Import components from{" "}
        <code>@anish-thapa4/forma</code> and load its{" "}
        <a href="#installation">stylesheet</a> once.
      </>
    ),
  },
  {
    title: "How do I switch an existing app to the GitHub release?",
    content: (
      <>
        Run <code>{installCommand}</code> in the app. Check that{" "}
        <code>package.json</code> now points to GitHub, then run{" "}
        <code>npm ci</code> and rebuild. Your imports can stay the same. Once
        the build passes, commit the manifest and lockfile and retire the old
        local package.
      </>
    ),
  },
  {
    title: "Why does npm return a 404 or say lib/index.js is missing?",
    content: (
      <>
        Installing by package name alone searches the npm registry. Installing
        from the default GitHub branch can omit the compiled library. Use the
        full command with the tag, then run{" "}
        <code>npm ls @anish-thapa4/forma</code> to check the installed version.
      </>
    ),
  },
  {
    title: "Do I need React, TypeScript or Tailwind?",
    content: (
      <>
        The package expects React 19 and React DOM 19. JavaScript works
        directly, and TypeScript declarations are included. The compiled CSS
        includes the utilities Forma uses. You only need Tailwind if your own
        app uses it. For plain HTML, see the{" "}
        <a href="#installation">hosted kit</a>.
      </>
    ),
  },
  {
    title: "Why do my controls look unstyled?",
    content: (
      <>
        Import <code>@anish-thapa4/forma/styles.css</code> once before your app
        styles. In Vite, use <code>src/main.jsx</code>. In the Next.js App
        Router, use the root layout. Check for global rules overriding buttons
        and inputs. The <a href="#project-setup">setup tutorial</a> shows both
        project trees.
      </>
    ),
  },
  {
    title: "Where does “use client” go in Next.js?",
    content: (
      <>
        Put the directive before the imports in the component that creates
        state, handles events or calls browser APIs. Pass data from a server
        page into that component. Keep callbacks on the client side.
      </>
    ),
  },
  {
    title: "How do I change the theme or use my own colors?",
    content: (
      <>
        Call{" "}
        <code>{'apply({ ...defaults, design: "Frosted", mode: "dark" })'}</code>{" "}
        on the client after importing <code>apply</code> and{" "}
        <code>defaults</code> from Forma. See <a href="#themes">Themes</a> for
        presets. In <a href="#design-tokens">Design tokens</a>, select the name
        for a live CSS variable or the value for a fixed color or size.
      </>
    ),
  },
  {
    title: "Why does a toggle or slider snap back?",
    content: (
      <>
        These controls get their value from your component. Store it in state
        and pass the setter to <code>onChange</code>. A{" "}
        <a href="#selection-controls">Toggle</a> returns a boolean and a{" "}
        <a href="#slider">Slider</a> returns a number. Neither requires reading{" "}
        <code>event.target</code>.
      </>
    ),
  },
  {
    title: "Does Forma save user preferences for me?",
    content: (
      <>
        Studio stores its own settings. In your app, choose a unique site name
        with <code>createSiteStorage</code>, save the preferences you need and
        restore them on startup. See <a href="#local-storage">Local storage</a>{" "}
        for examples.
      </>
    ),
  },
  {
    title: "Which layout should I start with?",
    content: (
      <>
        Use Dashboard for summaries, Workspace for an editor with a sidebar,
        Directory for a collection of cards, or Reader for long articles. Switch
        between the <a href="#page-layouts">live layouts</a> to compare their
        markup.
      </>
    ),
  },
  {
    title: "Why are animations turned off?",
    content: (
      <>
        Check the device’s reduced motion preference and the app’s Reduce motion
        setting. Either can suppress animations. Keep important state changes
        visible through labels and icons. See{" "}
        <a href="#reduced-motion">Reduced motion</a>.
      </>
    ),
  },
  {
    title: "How do I update or roll back a release?",
    content: (
      <>
        Pick a version from{" "}
        <a href="https://github.com/anish-thapa4/Forma/tags">GitHub tags</a>.
        Change the tag after <code>#</code> in <code>{installCommand}</code>,
        then run it again. Use the previous tag to roll back. Run your build and
        the <a href="#launch-checklist">launch checks</a> before deploying.
      </>
    ),
  },
];

export function DeveloperFAQ() {
  return (
    <section className="developer-faq" aria-labelledby="faq">
      <h2 id="faq" tabIndex={-1}>
        Developer FAQ
      </h2>
      <Accordion items={questions} />
    </section>
  );
}
