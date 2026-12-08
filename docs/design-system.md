# Design System & Mobile-First UI

> Back to [Documentation Index](./README.md) | [AGENTS.md](../AGENTS.md)

## Visual Language (ChatGPT-Proportioned Theme)

All design tokens live in `apps/web/src/app/globals.css` and are mapped to Tailwind CSS v4 `@theme inline` variables and `shadcn/ui` CSS custom properties.

### Surfaces & Contrast

| Token                   | Light Mode           | Dark Mode               | Usage                               |
| ----------------------- | -------------------- | ----------------------- | ----------------------------------- |
| `--background`          | `#ffffff`            | `#212121`               | Primary viewport canvas             |
| `--sidebar`             | `#f9f9f9`            | `#171717`               | Navigation drawer & desktop sidebar |
| `--card` / `--composer` | `#ffffff`            | `#2f2f2f`               | Composer box, cards, popovers       |
| `--accent`              | `#ececec`            | `#383838`               | Hover & interactive states          |
| `--primary`             | `#0d0d0d`            | `#ffffff`               | Primary pill CTAs & send button     |
| `--border`              | `rgba(13,13,13,0.1)` | `rgba(255,255,255,0.1)` | 1px hairline borders                |

### Radii & Component Dimensions

- **Composer container:** `rounded-[26px]` (`26px`) with `--shadow-composer`.
- **Primary buttons & action chips:** `rounded-full` (`9999px`).
- **Button heights:** `default` = `40px` (`h-10`), `lg` = `44px` (`h-11`), `sm` = `32px` (`h-8`), `icon` = `40px` mobile / `36px` desktop, `icon-sm` = `32px` (send circle).
- **Inputs & Cards:** `rounded-2xl` (`16px`) with `44px` height on mobile and `16px` font size to prevent mobile browser auto-zoom.

## Mobile-First Rules

1. Root layout uses `100dvh` (`h-dvh`) with `viewportFit: "cover"`.
2. Safe-area utilities (`pt-safe`, `pb-safe`) protect headers and sticky composers from device notches and home indicators.
3. Navigation prioritizes the mobile slide-over `Sheet` drawer; desktop (`md:`+) reveals an optional collapsible `260px` sidebar.

## Custom Fonts

1. Place `.woff2` files in `apps/web/public/fonts/`.
2. Configure `next/font/local` inside `apps/web/src/app/fonts.ts` and export `fontVariablesClassName` targeting `--font-app-sans` (and optionally `--font-app-mono`).
3. `globals.css` automatically binds `--font-sans` to `var(--font-app-sans)`.
