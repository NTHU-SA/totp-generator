---
name: NTHU Student Association TOTP Generator
description: A restrained browser workspace for generating and copying time-based one-time passwords.
colors:
  primary: "#6E619C"
  primary-hover: "#5D4F8B"
  primary-active: "#4D4076"
  background: "#FFFFFF"
  surface-sunken: "#F3F3F7"
  surface-active: "#DCDBE6"
  border: "#2D26501F"
  text-primary: "#303031"
  text-secondary: "#4D4D4E"
  text-tertiary: "#6C6C6D"
  success: "#16884F"
  warning: "#8D7102"
  footer-bg: "#303031"
typography:
  headline:
    fontFamily: "Inter, Noto Sans TC, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.35
  title:
    fontFamily: "Inter, Noto Sans TC, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Inter, Noto Sans TC, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, Noto Sans TC, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "40px"
  4xl: "48px"
  5xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "#FFFFFF"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 14px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 12px"
  panel:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: NTHU Student Association TOTP Generator

## Overview

**Creative North Star: "The Neutral Workbench"**

The interface is an operating surface, not a promotional page. White space, neutral text, and one-pixel borders establish order so the current code is the first thing a user can scan and copy. Purple is the single UI accent and appears only for the primary action, focus, progress, and selected or identified states.

The system stays recognizable across dense tools and public forms by using the same NTHUSA header, restrained surfaces, clear labels, and complete dark footer. The current task remains direct: see the code, copy it, and reveal configuration only when needed.

**Key Characteristics:**

- Flat white surfaces separated by fine `border` tokens.
- A task-first hierarchy with no decorative hero content.
- One purple accent and semantic text for feedback states.
- Inter for English and numeric data, Noto Sans TC for Chinese text.
- Responsive controls that become touch-sized at narrow breakpoints.

## Colors

Use neutral colors for most of the screen. Purple `primary` is the only UI accent; status colors support meaning and always appear with text.

**The One Accent Rule.** Primary purple may identify the main action, focus, progress, and selection. Do not use it as a large decorative field.

### Primary

- **Workbench Purple** (`#6E619C`): main action, focus, selected identity, and progress.
- **Deep Purple** (`#5D4F8B` / `#4D4076`): hover and active states.

### Neutral

- **Paper White** (`#FFFFFF`): page, panels, and controls.
- **Lavender Fog** (`#F3F3F7`): notices and sunken areas.
- **Quiet Selection** (`#DCDBE6`): selected or identity backgrounds.
- **Charcoal Ink** (`#303031`): headings, verification code, and footer.
- **Neutral Text Scale** (`#4D4D4E`, `#6C6C6D`): body copy and supporting information.

## Typography

Use Inter first for Latin text and numeric data, followed by Noto Sans TC for Chinese text and the system fallback stack.

### Hierarchy

- **Headline** (500, 28px, 1.35): task headings; reduce to 24px below 768px.
- **Title** (500, 17px, 1.4): application and settings group headings.
- **Body** (400, 15px, 1.6): explanations, notices, and footer copy.
- **Label** (500, 14px, 1.4): controls and field labels.
- **Code / Data**: Inter tabular numerals with slashed zero for the current TOTP.

**The Legibility Rule.** Keep full Chinese sentences at 14px or larger. Do not use all-caps tracking or low-contrast placeholder text to communicate required information.

## Layout

Use a centered 1200px page shell. The primary workspace is constrained to 840px so the one-time code stays immediately scannable. Page gutters are 40px above 992px, 24px through tablet widths, and 16px at 520px and below.

Use a 4px spacing grid with common values from 4px to 64px. On mobile, the task action and copy action become full-width 44px targets, settings collapse to one column, and footer groups stack in reading order.

## Elevation & Depth

The system is flat at rest. Containers use a one-pixel border and, where grouping needs emphasis, tonal layering with `surface-sunken`. Shadows are reserved for future floating menus and dialogs rather than ordinary panels.

## Shapes

- **4px** for compact status badges.
- **6px** for buttons, fields, selected markers, and application identity tiles.
- **8px** for panels, notices, and the primary task surface.
- **Full radius** for status dots and progress tracks.

## Components

### Buttons

- **Primary:** purple background, white text, 6px radius, 36px desktop height, and 14px medium label type. Use 44px for the main mobile action.
- **Secondary:** white background, fine border, neutral text, and identical dimensions.
- **Focus:** 2px purple outline offset by 2px.
- **Feedback:** copied state uses success text color as a solid background and changes both icon and label.

### Generator Panel

- **Structure:** application identity header above a spacious token region.
- **State:** an inline dot and text report available or pending.
- **Progress:** a 4px track shows the active refresh interval without animation beyond color-position change.
- **Priority:** the code and copy action dominate; settings remain outside the panel until requested.

### Settings

- **Form:** visible labels, 36px desktop fields, and 44px mobile fields with 16px input text.
- **Layout:** full-width application and key fields above a three-column parameter row; collapse to one column on phones.
- **Notice:** URL synchronization uses a neutral sunken notice with a visible explanation of sharing risk.

### Header and Footer

- **Header:** official NTHUSA horizontal mark, 1px divider, and product name.
- **Footer:** full-width charcoal surface with introduction, quick links, credit, and copyright in a `2fr 1fr 1fr` grid.

## Do's and Don'ts

### Do:

- **Do** keep the current code, timer, and primary copy action in the first viewport.
- **Do** use fine borders before shadows to separate static surfaces.
- **Do** pair every state color with text or a concrete value.
- **Do** preserve the existing TOTP, clipboard, and URL synchronization behavior.

### Don't:

- **Don't** add a decorative hero, gradient, or glass layer to the operating task.
- **Don't** use purple as a large background outside identity or primary-action contexts.
- **Don't** hide labels in placeholders or communicate status by color alone.
- **Don't** expose or rewrite the underlying secret or verification logic through presentation changes.
