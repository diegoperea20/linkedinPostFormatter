# LinkedIn Post Format Editor — AI Agent Guide

## Project Overview

A Next.js 16 (App Router) web application that provides a text formatting tool for LinkedIn posts. It converts plain text into Unicode mathematical characters (Bold, Italic, etc.) that render natively on LinkedIn.

## Key Technical Details

### Stack
- **Next.js 16.2.9** with App Router
- **React 19.2.4**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (`@import "tailwindcss"` syntax, NOT v3 `@tailwind` directives)
- **React Compiler** enabled via `next.config.ts`
- **No UI library** — only Next.js, React, Tailwind
- **No API routes**

### Important: Next.js 16 Breaking Changes
This project uses a cutting-edge Next.js version. Before writing code, check `node_modules/next/dist/docs/` for any relevant guides. Be aware that:
- React Compiler is enabled (`reactCompiler: true`)
- Config uses newer patterns (e.g., ES modules in config files)

### Tailwind CSS v4 Differences
- Uses `@import "tailwindcss"` instead of `@tailwind base/components/utilities`
- Uses `@theme inline` for custom theme values
- PostCSS config uses `@tailwindcss/postcss` plugin

## Project Structure

```
src/
├── app/
│   ├── layout.tsx               # Root layout with SEO metadata (lang="es")
│   ├── page.tsx                 # Main page: client component with editor + preview + SEO content
│   └── globals.css              # Tailwind v4 configuration
├── components/
│   ├── TextEditor.tsx           # Client component: textarea + toolbar + copy button
│   ├── FormatToolbar.tsx        # Client component: 7 format buttons (B/I/BI/U/S/•/1.)
│   ├── LinkedInPreview.tsx      # Client component: preview panel with desktop/mobile toggle
│   ├── LinkedInPostCard.tsx     # Client component: simulated LinkedIn post card
│   └── ViewToggle.tsx           # Client component: desktop/mobile view switcher
└── lib/
    └── unicodeFormatter.ts      # Pure functions for Unicode conversion (no React)
```

## Routing

Only one route exists — the root `/`. All components are client components (`"use client"`) since they require interactivity.

## Unicode Formatting System

Since LinkedIn does not support HTML formatting, the tool uses Unicode Mathematical Alphanumeric characters:

| Format | Unicode Range | Technique |
|--------|--------------|-----------|
| Bold | U+1D400–U+1D419 (upper), U+1D41A–U+1D433 (lower), U+1D7CE–U+1D7D7 (digits) | Direct 1:1 mapping |
| Italic | U+1D434–U+1D44D (upper), U+1D44E–U+1D467 (lower) | Direct 1:1 mapping |
| Bold Italic | U+1D468–U+1D481 (upper), U+1D482–U+1D49B (lower) | Direct 1:1 mapping |
| Underline | U+0332 (COMBINING LOW LINE) | Appended after each char |
| Strikethrough | U+0336 (COMBINING LONG STROKE OVERLAY) | Appended after each char |

## Component Data Flow

```
FormatToolbar ──onFormat──> TextEditor
                               │
                          useState(text)
                               │
                    onTextChange(text) ──> LinkedInPreview
                                               │
                                          useState(view)
                                               │
                                          LinkedInPostCard(text, isMobile)
```

## Editor Behavior

- Selection-based formatting: user selects text, clicks format button → selection replaced with Unicode equivalent
- Line-based formatting (bullet/numbered lists): if no selection, applies to current line
- Cursor position is restored after formatting via `setSelectionRange`
- Clipboard copy uses `navigator.clipboard.writeText()` with fallback to `document.execCommand('copy')`

## LinkedIn Post Card Preview

The preview simulates a real LinkedIn post with:
- Circular avatar (gradient initials "FP")
- Name: "Fernando Pessagno" + verified badge
- Headline: "Fundador en aiCarousels..."
- Timestamp: "12h • ...ver más"
- Post content with preserved whitespace
- Engagement stats (64 reactions, 27 comments, 4 shares)
- 4 action buttons (Like, Comment, Share, Send)

Two view modes:
- **Desktop**: max-w-[552px], LinkedIn feed background `#F4F2EE`
- **Mobile**: w-[390px], rounded-2xl, gray background

## SEO

- Page title: "Editor de Formato de Publicaciones de LinkedIn - Negrita, Cursiva y más"
- Description targets Spanish-speaking LinkedIn users
- OpenGraph metadata configured
- Static SEO content below the tool (Why format, How to bold, FAQ, other tools links)
- HTML lang="es"

## Build & Development

```bash
npm run dev      # Development server
npm run build    # Production build (currently succeeds with no errors)
npm run lint     # ESLint (Flat Config format)
```

## Common Tasks

### Adding a new format style
1. Add the conversion function in `src/lib/unicodeFormatter.ts`
2. Add the format type to the `FormatType` union
3. Add the format case to the `applyFormat` function
4. Add a button in `src/components/FormatToolbar.tsx`
5. Handle the format in `TextEditor.handleFormat` if special behavior is needed

### Adding a new tool page
1. Create a new directory under `src/app/` following App Router conventions
2. Use `"use client"` directive for interactive components

## Colors (LinkedIn-inspired)

```css
--linkedin-primary: #0A66C2;
--linkedin-bg: #F4F2EE;
--linkedin-card-bg: #FFFFFF;
--linkedin-text: #191919;
--linkedin-secondary: #666666;
--linkedin-green: #7FC15E;
```

## Notes for AI Agents

- All interactive components use `"use client"` — do NOT remove this directive
- The textarea uses a ref for direct DOM access (selection/cursor management)
- Cursor restoration uses `setTimeout(0)` after state update
- Avoid adding external UI libraries unless explicitly requested
- Keep the Unicode conversion in pure functions (no React dependency)
- Maintain Spanish as the primary language for UI text
