# Universal Interface Standards

Status: working proposal, pending approval  
Companion: `01-design-system.md`

## Principle

Share the appearance and behavior of comparable controls, not every screen layout. Application-specific functionality takes priority over forcing an identical shell.

## Common components

| Component | Proposed standard |
|---|---|
| Masthead | App icon and wordmark; Help and Settings; contextual actions only when useful |
| Section navigation | Ludos-style pill navigation for applications with equivalent top-level sections |
| Document navigation | Sidebar or drawer for writing/file-oriented applications |
| Primary button | Inverted-ink pill, approximately 38px visual height |
| Secondary button | Surface fill, line border, foreground text |
| Icon button | Circular or preset-adjusted, approximately 36px visual size; larger touch target |
| Toggle | NotesOnGo switch with a white thumb inset 2px, a neutral track when off and accent when on. Default track 44 × 24px, small 36 × 20px, large 60 × 32px |
| Checkbox and radio | Native keyboard behavior, accent fill and white check or dot with a shadow |
| Dropdown | Compact menu by default. Picker sheet opens a dialog on desktop and a bottom sheet on mobile |
| Button tooltip | All buttons show a hint on mouse hover or keyboard focus. Position 8px away, flip near an edge and dismiss on Escape, blur, click or scroll |
| Text input | NotesOnGo-style rounded, bordered field, 8x12px padding |
| Card | Surface, border, card radius, 16px padding |
| Panel | Surface, border, panel radius, standard shadow |
| Dialog | Consistent header, close control, focus handling and viewport bounds |
| Status feedback | Concise, accessible toast or inline feedback, with persistent errors when action is required |

Dialogs: proposed regular/wide widths 384px and 640px; max width `calc(100vw - 2rem)` and max height `calc(100dvh - 2rem)`. Native dialog is a candidate implementation, not a requirement if another accessible implementation is better suited. Focus return, keyboard dismissal and scrolling must work. Sticky masthead and collapsing pill navigation are optional by layout; verify they do not reduce writing space or obscure content.

## Settings and Help

Settings follows the same section order: General (app-specific), Design (mode, preset, accent), Fonts (heading and body; optional content fonts), Data (backup/import/export). Common settings should use equivalent labels and controls. App-specific settings are permitted; do not show irrelevant options just to fill tabs. Density may be application-specific; reduced motion is common.

Help has a consistent location and appearance. It includes app-specific usage, data/storage information, and About/version/source information where available. The wordmark may link to About; avoid duplicating conflicting About content. Source links must be verified.

## Application boundaries

| Application | Keep unique | Adopt shared |
|---|---|---|
| Ludos | Sports tables, followed clubs, competition navigation, standings/status colors, rules and abbreviations | Palette, component tokens, appearance preferences, common Help/Settings/Data patterns |
| NotesOnGo | Centered editor, document sidebar, toolbar, note content fonts, saving and note import/export | UI fonts, tokens, input/button/dialog styling, common appearance and Help/Settings/Data patterns |
| DriveOnGo | Tool directory, search, favorites and optional recents | Entire common appearance layer and appropriate shared shell components |

### DriveOnGo initial scope

A home/directory for the applications, not another NotesOnGo and not a general file-storage service. Begin with Ludos and NotesOnGo as registry entries. Each card has an icon, name, short description and launch link. Search and favorites are reasonable proposed enhancements; recents, user-added tools, note pinning and cross-app handoffs are optional, not core requirements. Keep registry data separate from appearance preferences. Confirm navigation choices and same-tab/new-tab behavior before implementation.

## Acceptance checks

- Applications look related across mode, preset, accent, type and common controls.
- Existing sports and writing workflows remain intact.
- Navigation follows the content model, including on mobile.
- Shared Help, Settings and Data are recognizable without unnecessary duplicate controls.
- No new app is required to mimic another app's entire layout.
