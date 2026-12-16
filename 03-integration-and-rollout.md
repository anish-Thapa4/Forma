# Integration and Rollout

Status: working proposal, pending approval  
Companions: `01-design-system.md`, `02-interface-standards.md`

## Source evidence and limitations

Reported by Corvus, not independently inspected for this document:

| App | Repository | Live |
|---|---|---|
| Ludos | https://github.com/anish-thapa4/Ludos | https://anish-thapa4.github.io/Ludos/ |
| NotesOnGo | https://github.com/SamitPrajapati27/NotesOnGo | https://notes-on-go.vercel.app/notes/971b26bcd08d |

Both reportedly use React 19 and CSS-first Tailwind v4, with Vite for Ludos and Next.js for NotesOnGo. Verify branches, versions, existing token definitions, storage keys, and source links before modifying code. Corvus reported that the live NotesOnGo text fetch showed only loading and that exact Frosted gradients and physical-device rendering were not verified. Preserve the original source-inspection report as evidence.

## Preference model

Separate portable appearance, app-specific settings and app data. Proposed common preferences format (example, not a migration implementation):

```json
{
  "version": 1,
  "appearance": {
    "mode": "system",
    "design": "Classic",
    "accent": "purple",
    "headingFont": "Bricolage Grotesque",
    "bodyFont": "Instrument Sans",
    "still": false
  },
  "app": {}
}
```

- Proposed preference keys: `ludos:preferences:v1`, `notesongo:preferences:v1`, `driveongo:preferences:v1`.
- Portable appearance exports contain only the `appearance` object and version/type information. App-specific settings and data are included only in clearly labeled app backups. Density can remain app-specific if it affects domain workflows differently.
- Persist chosen mode separately from effective mode. For example, `data-mode="system"` records the choice and `data-effective-mode="dark"` selects the palette. Update the resolved value on OS changes only when System is selected. Initialize theme before first paint; ensure client/server rendering remains consistent.
- Browser localStorage is origin-scoped (scheme, host, port); a shared parent domain alone does not provide synchronization. Preferences remain local unless a real sync mechanism is designed. Export/import is portability, not synchronization.
- Validate enumerated values, recover safely from malformed storage, and make migrations idempotent. Preserve old data until the new version has been verified.

## Data interoperability

Separate portable appearance transfer, app-native backups, and optional cross-app content transfer. Do not conflate these formats.

NotesOnGo retains its existing note storage and import/export behavior. Ludos may gain backup for preferences and followed clubs; DriveOnGo may back up its registry. Define size limits for each data type rather than applying note-specific limits blindly. Preview imports, validate version and structure, and require explicit confirmation before replacing data. Test migration and failed import recovery.

An optional future `driveongo.item` JSON envelope can carry `version`, `source`, `kind`, `title`, portable `markdown`, and app-specific `payload`. This requires explicit importer implementation: existing Markdown import alone does not establish JSON-envelope compatibility. Importers should dispatch supported kinds, validate payloads, and offer a Markdown fallback where meaningful. Do not require every tool to consume arbitrary text or pin notes before a use case exists. Validate external tool URLs and treat imported text as untrusted content.

## Rollout

| Stage | Work | Exit condition |
|---|---|---|
| 0. Approve | Review common identity, optional features, and app boundaries | Decisions recorded; unresolved source details identified |
| 1. Tokens | Confirm existing source; implement common CSS variables and preference migrations | No unintended layout changes; existing data remains available |
| 2. Components | Align common controls, Settings, Help and appropriate shell pieces | Existing workflows pass regression checks |
| 3. Data | Add missing backups and portable appearance import/export | Round trips, invalid imports, and migration tested |
| 4. Verification | Test modes/presets, desktop/mobile layouts, contrast, keyboard and motion | Shared design implementation versioned and accepted |
| 5. DriveOnGo | Build the tool directory using the verified common system | Ludos and NotesOnGo launch correctly; shared design passes checks |

Suggested test viewports: 390x844, 768x1024, 1440x900. Use Safari and Chrome desktop, Safari on iPhone, keyboard navigation, first-paint dark mode, sidebar/editor resizing, dialog fit, OS appearance changes, persistence, and imports. Test actual devices when available; simulated viewport checks are not equivalent.

## Decisions still open

1. Default accent: purple or Mono; verify contrast-safe variants.
2. Whether all five existing presets are necessary for every app at initial release.
3. NotesOnGo masthead layout and whether to retain its current sidebar shortcuts.
4. DriveOnGo sections, favorites, recents, registry editing and launch behavior.
5. Shared CSS distribution method and versioning; whether to package it later.
6. Whether cross-app content envelopes offer sufficient value to build at all.

No application code has been changed. These documents define proposed standards, not verified implementation behavior or a final approved architecture.
