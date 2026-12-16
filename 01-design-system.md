# Universal Design System

Status: working proposal, pending approval  
Scope: Ludos, NotesOnGo, DriveOnGo, and future applications  
Basis: Corvus's source-inspection report supplied on 16 December 2026; not independently verified.

## Purpose

Create a recognizable appearance across applications while preserving each application's individual purpose, content, and workflows. These rules govern the visual layer, not the application architecture.

## Foundation

- Classic (Ludos) is the proposed default visual preset.
- Instrument Sans Variable is the default UI body font; Bricolage Grotesque Variable is the default heading font.
- Ludos supplies the primary palette, preset model, typography, and navigation styling. NotesOnGo supplies the accent model, text input styling, and several interaction patterns.
- Use semantic CSS custom properties; components should not hardcode palette colors except for domain-specific data visualization.

### Classic palette

| Token | Light | Dark |
|---|---|---|
| `--bg` | #f4f4f5 | #09090b |
| `--surface` | #ffffff | #18181b |
| `--soft` | #ededee | #27272a |
| `--ink` | #18181b | #fafafa |
| `--muted` | #52525b | #a1a1aa |
| `--line` | #e4e4e7 | #303034 |
| `--active` | #27272a | #e4e4e7 |
| `--on-active` | #ffffff | #18181b |
| `--accent` | #c4b5fd | #c4b5fd |

Classic shadow: `0 1px 2px #00000006, 0 9px 22px #0000000c`.
Accent-derived foreground, focus, selection, and semantic status colors must be defined and tested for their actual surfaces. Decorative borders and functional control boundaries may need different tokens.

### Appearance axes

| Axis | Options | Proposed default |
|---|---|---|
| Mode | System, Light, Dark | System |
| Preset | Classic, Frosted, Brutalism, Terrace, Gazette | Classic |
| Accent | Blue, Green, Purple, Red, Orange, Mono | Purple |
| UI fonts | Instrument Sans, Bricolage Grotesque, Manrope, Source Serif 4, DM Sans, Inter | Defaults above |

Changing one axis must not reset another. Accent source values: blue `#3b82f6`, green `#22c55e`, purple `#c4b5fd`, red `#ef4444`, orange `#f97316`; Mono derives from the current foreground. These are raw swatches, not guaranteed accessible foreground or focus colors. Use a contrast-safe derived accent for functional roles; test both foreground and background for pressed controls and selection.

A preset controls surfaces, text, radius, borders and shadows. Each needs a complete light and dark variant. Reuse existing Ludos preset definitions after confirming source values. Do not invent missing Frosted gradient stops. Keep sports qualification and form colors independent of the design preset.

### Typography and dimensions

| Role | Size / line height |
|---|---|
| Wordmark | 25px, bold |
| H1 | 24 / 32px |
| H2 | 20 / 26px |
| H3 | 16 / 22px |
| Dense UI body | 14px / 1.4 |
| Long-form body | 16px / 1.6 |
| Small | 13 / 18px |
| Metadata | 12 / 16px |

Headings use weight 700 and -0.035em tracking as the proposed starting point. Spacing follows a 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48. Page gutters: 16px mobile, 24px desktop. Default panel/card/control/input radius: 24/16/12/8px; pill radius 999px. Presets may override these. Dashboard maximum width: 1100px; reading/writing maximum width: 800px, unless the application needs a deliberate exception.

### Motion and accessibility

- Use the shared Ludos motion in every Forma application, including NotesOnGo. The source of truth is `motion.css` and `motion.js`.
- Buttons press in 80ms and spring back in 260ms. Selection highlights travel in 280ms. Reveal short items over 330ms in 24ms steps, capped at 192ms of delay.
- Pages enter in 260ms on small screens or 320ms from 800px wide. Dialogs rise in 340ms on small screens or settle in 280ms on desktop. Exits take 200ms.
- Apply motion to navigation and newly visible controls. Preserve focus, editor state and scroll position when content updates.
- Honor reduced motion and a user-controlled still preference.
- Proposed touch target: 44px where practical; compact desktop visual controls can remain smaller.
- Verify keyboard navigation, visible focus, text contrast, pressed/disabled states, and mobile zoom/reflow in every shipped preset and mode.

## Governance

Maintain one versioned token specification and authoritative CSS implementation. Initially distribute the same versioned CSS to each repo if a package adds unnecessary complexity. Track the version in each app and avoid independent edits. Consider a shared package or automated sync when maintenance warrants it.

Do not treat this proposal as approved production CSS. Exact non-Classic preset values, accessible accent variants, semantic status roles, and token implementation still need source verification and testing.
