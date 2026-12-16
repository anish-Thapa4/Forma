# Forma 0.1.0

Run `npm ci` and `npm run dev` for Studio. Run `npm test` for a production build and Playwright checks using installed Google Chrome.

## Hosted HTML

Select GitHub Actions in repository Settings → Pages and run Publish Forma. Pushes to main rebuild Studio and the browser kit. Open #installation on the published site for ready-to-copy URLs. The entire dist directory is needed, including kit/assets for fonts. Run npm run build and npm run preview to test locally.

Use kit/forma.css for styles and kit/forma.js for interactive components. The stylesheet applies globally. The browser module bundles React and mounts independent roots. Sites using these paths follow the latest deployment. Use a versioned deployment path if you need pinned releases.

## Local React source

Keep forma.css, motion.css, motion.js, appearance.js, action.jsx, dropdown.jsx and ui.jsx together. Import forma.css once through Tailwind v4 with the six Fontsource packages listed in package.json. It includes Tailwind preflight and global typography. Configure source scanning for your app in its CSS entry point if using utility classes. Studio-specific styles stay in studio.css and layouts.css.

```jsx
import './forma.css'
import { AppShell, Button } from './ui'
import { apply, load } from './appearance'

apply(load('example:appearance:v1'))
export default function Example() {
  return <AppShell layout="dashboard"><Button variant="primary">Continue</Button></AppShell>
}
```

Call apply in the browser before rendering. Reapply on system color scheme changes. Studio demonstrates this and validates portable appearance files with parse and pack. Store application data separately. Workspace accepts sidebar navigation and an article. Directory arranges children in a responsive grid.

## Navigation and controls

Pass `sticky` to the top-level `Navigation` and place it immediately after a `.forma-masthead` with the brand and a `.forma-tools` group. The center pill follows the Ludos navigation in local revision `2aa2561`. It collapses after 90px of downward scrolling. Scrolling up or activating the compact control expands it. Nested navigation stays in place.

The toggle dimensions, tooltip positioning and text field interactions follow the local NotesOnGo revision `7c97bf2`. `Toggle` supports `size="sm"`, `"md"` (default) and `"lg"`. Use `Button` for standard actions and `Action` from action.jsx for custom controls. Both show a tooltip on mouse hover and keyboard focus. Set `tooltip` for a descriptive hint or let it use the accessible label or button text. Supply `aria-label` for icon-only buttons. Buttons default to `type="button"`. Use `type="submit"` for forms.

### Selection controls

`Checkbox` and `Radio` from ui.jsx use native inputs. Wrap each in a label and give related radios the same name. The active fill follows the accent, including Mono. Forced colors use the native appearance.

`Dropdown` from dropdown.jsx accepts a label, string values, the current value and an onChange handler. The default `Compact menu` opens beside the control. Pass `variant="Picker sheet"` for a dialog on desktop or a sheet on mobile. Provide optional per-value descriptions for the sheet. Both support arrows, Home, End, initial letter, Enter and Escape.

### Studio layouts

Open the gear to change appearance across all three previews. Docs combines setup instructions, tokens, component examples and interactive motion demos.

All three previews use PreviewHeader, shared controls and the current Forma appearance.

- **Dashboard · Arena** generates three fictional leagues with 15 clubs each. A seeded round robin produces the standings and stats. Open a team in Standing to follow it in My Club or write club notes in Folio.
- **Workspace · Folio** uses Slate with an integrated title and formatting toolbar, a searchable library, local autosave and plain-text import and export. When Auto Save is off, save before closing or reloading Studio.
- **Directory · DriveOnGo** opens Arena and Folio inside Studio. Search, favorites and recent apps work locally.

Studio keeps notes under `forma:matchbook:v1`, the selected club under `forma:arena:club`, favorites and history under `forma:drive:favorites` and `forma:drive:recent`, and dropdown style under `forma:picker`. Appearance export contains only portable appearance settings. Reset appearance also restores the compact menu and leaves preview data intact.

## Shared motion

Forma uses the Ludos motion system across all presets. `forma.css` already includes `motion.css`. The shared React components handle navigation, segmented controls, buttons, toggles, page entry and dialog transitions. Use `Navigation` with the same values, value, onChange and label props as `Segments`. Keep the navigation mounted across page changes so the highlight can travel between buttons.

### Motion only, including NotesOnGo

Copy `motion.css` and `motion.js` together. Import the CSS once in the app stylesheet or root layout. The JavaScript module uses React 19 and initializes browser APIs only on the client. It does not require Tailwind, Lucide or Forma fonts. Set `--active` and `--on-active` for the selected pill, and mirror the app's Reduce motion setting on the document root as `data-still="true"`. System reduced motion takes precedence.

For example, a settings switcher in a React client component can use the motion layer directly.

```jsx
"use client";
import { useIndicator, revealOnEntry } from "./motion.js";

export function SettingsTabs({ sections, active, choose }) {
  const track = useIndicator(active);
  return (
    <div ref={track} className="forma-track" role="group" aria-label="Settings">
      {sections.map(name => (
        <button key={name} type="button" aria-pressed={name === active}
          onClick={() => choose(name)}>
          {active === name && <span className="forma-indicator" aria-hidden="true" />}
          {name}
        </button>
      ))}
    </div>
  );
}

export function NoteRow({ title, select }) {
  return <button type="button" ref={revealOnEntry} className="forma-press"
    onClick={select}>{title}</button>;
}
```

Use stable note IDs for list keys. Apply `forma-page` to the entering workspace and `forma-focus` to short headings. Keep the editor mounted during typing, autosave and selection changes. Use `forma-pop` on newly selected icons, `forma-fade` on notifications and `forma-fold` with `data-open` and one inner div for collapsible regions. For programmatic scrolling use `scrollBehavior()` from motion.js.

## Scope

Classic, Terrace and Gazette palettes, Frosted gradient stops and Brutalism borders and shadow derive from the local Ludos global.css snapshot. Forma adapts component geometry and appearance controls. Purple is the initial accent. The three numbered proposals retain the original design decisions and rollout questions.

The playground uses sample content. It does not sync with or migrate any application. Before adoption, check actual app workflows, SSR initialization, color contrast, keyboard behavior and Safari on devices.
