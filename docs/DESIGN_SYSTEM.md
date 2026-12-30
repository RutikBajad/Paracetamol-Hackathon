---
name: "ClinixAI Clinical Intelligence"
description: "Futuristic dark-navy hospital management design system pairing electric teal telemetry, violet AI copilot accents, and high-contrast clinical typography."
---

## Overview

ClinixAI — Clinical Intelligence & Connected Care is a desktop-first hospital operations and clinical intelligence platform. The design system balances high-density clinical legibility with a calm, futuristic command-center aesthetic: deep navy surfaces eliminate glare during 24/7 clinical shifts, blue-grey elevated cards establish clear spatial hierarchy, electric teal anchors primary navigation and live telemetry, and violet is reserved exclusively for AI Clinical Copilot insights.

- **Target Audience:** Hospital Chief Medical Officers, charge nurses, bed-management coordinators, and attending physicians.
- **Design Style:** Futuristic Corporate / Clinical Telemetry — restrained dark-mode depth, subtle surface gradients, crisp 1px structural borders, and disciplined semantic status signaling without neon clutter.

## Colors

The palette preserves ClinixAI's exact brand and status colors while providing contrast-compliant tonal containers and foreground pairs for dark-mode clinical interfaces.

- **Navy Canvas (`#101827`) & Blue-Grey Card (`#19283B`):** Foundational dark surfaces that prevent halation and separate primary workspaces from elevated telemetry cards.
- **Electric Teal (`#16D9CB`):** Primary interactive accent for active navigation, live capacity indicators, and primary clinical actions.
- **AI Violet (`#806BFF`):** Reserved exclusively for the AI Clinical Copilot panel, neural network visuals, and predictive clinical recommendations.
- **Warning Orange (`#FFAB55`) & Critical Coral Red (`#FF647C`):** Strictly semantic status colors for elevated patient risk, capacity thresholds, and critical clinical alerts.

```yaml
colors:
  navy-canvas: "#101827"
  blue-grey-card: "#19283B"
  electric-teal: "#16D9CB"
  ai-violet: "#806BFF"
  warning-orange: "#FFAB55"
  critical-red: "#FF647C"
  surface: "#101827"
  on-surface: "#EAF1FF"
  surface-container-lowest: "#0D1522"
  surface-container-low: "#141C2B"
  surface-container: "#19283B"
  surface-container-high: "#223145"
  surface-container-highest: "#293041"
  on-surface-variant: "#9DACC4"
  outline: "#515F75"
  outline-variant: "#2C3B4F"
  primary: "#16D9CB"
  on-primary: "#00201D"
  primary-container: "#003733"
  on-primary-container: "#B2FFF5"
  secondary: "#806BFF"
  on-secondary: "#180061"
  secondary-container: "#2C009D"
  on-secondary-container: "#E5DEFF"
  warning: "#FFAB55"
  on-warning: "#2D1600"
  warning-container: "#4A2800"
  on-warning-container: "#FFDCBF"
  error: "#FF647C"
  on-error: "#40000F"
  error-container: "#67001E"
  on-error-container: "#FFDADC"
  success: "#2EE59D"
  on-success: "#002918"
  success-container: "#0B3B2A"
  on-success-container: "#A7F3D0"
```

## Typography

ClinixAI pairs **Manrope** for display metrics and section headlines with **Inter** for dense clinical tables, patient records, and navigation labels. All numeric metrics, timestamps, bed counts, and percentages use `tabular-nums` for vertical alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.35px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
```

## Layout & Spacing

The application uses a persistent desktop shell: a 248px left navigation sidebar, a 64px top command bar, and a fluid 12-column main dashboard grid with 20px (`gutter-lg`) gutters and 24px (`page-margin`) outer padding. All spacing follows a 4px base grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through tonal surface stepping (`#101827` canvas → `#19283B` cards → `#223145` interactive/nested wells) paired with subtle 1px `outline-variant` (`#2C3B4F`) hairline borders and restrained top-edge inner highlights. Subtle cyan (`#16D9CB`) and violet (`#806BFF`) ambient glows are strictly confined to the 3D hospital showcase and AI Clinical Copilot focal cards—never applied to standard data tables or navigation items.

## Shapes

Cards and structural containers use crisp, modern corner radii (`16px` for dashboard cards, `12px` for inner wells and panels, `8px` for inputs and buttons, `9999px` for status pills and user avatars).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are clinical, crisp, and restrained—hover states and filter switches settle in `150ms` with `ease-out`, while panel reveals and tab transitions use `220ms` deceleration. No continuous decorative pulsing or distracting animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Precise, calm, and clinically authoritative. Actionable telemetry over marketing fluff.
- **Capitalisation:** Title Case for navigation items and card headers; Sentence case for clinical alerts, AI Copilot summaries, and table descriptions.
- **Numbers & Dates:** Use 24-hour or explicit AM/PM clinical timestamps (`08:30 AM`), exact patient IDs (`PT-48291`), and `tabular-nums` on all counts and percentages.

## Components

The application implements its components in React. Shared layout and reusable
visualization fallbacks live in `../src/components/`; domain-specific
components are colocated with their pages under `../src/features/`. The
standalone HTML and screenshot exports are retained under
`../design-reference/` as historical design references, not component
implementations.

- **Application shell** → `../src/components/layout/`
- **Shared UI** → `../src/components/shared/`
- **Dashboard** → `../src/features/dashboard/`
- **Patient records** → `../src/features/patients/`
- **Smart Hospital** → `../src/features/smart-hospital/`
- **Clinical Copilot, Timeline, Alerts, Audit** → corresponding directories in
  `../src/features/`
