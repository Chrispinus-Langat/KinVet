# Kin & Care Veterinary — Architecture & Design

## Design movement
- 0.04 — Swiss wellness editorial: crisp grids, clinical clarity, quiet confidence.
- 0.08 — Neo-brutalist pet care: high contrast, bold blocks, playful utility.
- 0.88 — Warm editorial hospitality: a premium clinic experience expressed through soft mineral tones, oversized type, tactile cards, and human photography.

## Chosen direction: warm editorial hospitality

### Design Movement
A boutique hospitality editorial translated into veterinary care: calm, intelligent, tactile, and a little unexpected. The page should feel like a place people trust before they ever walk through the door.

### Core Principles
1. Reassure before selling: pair every conversion moment with evidence, specificity, and warmth.
2. Use contrast with restraint: deep ink typography, mineral surfaces, and one ownable coral accent.
3. Let content breathe: asymmetry, oversized section numbers, and editorial pacing over uniform card grids.
4. Make care feel personal: names, credentials, simple language, and small human details.

### Color Philosophy
Porcelain and oat surfaces create a soft, low-stress environment; ink and deep moss ground the experience with medical confidence; coral is reserved for action and signature moments so booking feels energetic without becoming alarming.

### Layout Paradigm
A narrow editorial rail with wide breathing room, offset content blocks, sticky booking affordances, and alternating full-bleed / contained sections. Desktop layouts use asymmetry; mobile collapses into a single calm reading rhythm.

### Signature Elements
- Coral “care pulse” dot and micro-labels that signal availability or reassurance.
- Oversized serif numerals and italic accents for sections and pull quotes.
- Soft mineral cards with 20px radii, hairline borders, and subtle hover lift.

### Interaction Philosophy
Interactions should feel like a gentle handoff: clear next action, little friction, visible confirmation. Buttons have slight lift and color shift; service cards select into the booking form; the booking panel updates its summary instead of sending users to another page.

### Animation
Use short, quiet transitions only: fade-up section reveal, 180–240ms card hover lift, and a pulsing availability dot. Respect reduced-motion preferences and avoid parallax or decorative movement that could feel hectic.

### Typography System
Use `Montserrat` for UI, labels, and body copy; use `Fraunces` for emotionally resonant headlines, pull quotes, and editorial accents. Montserrat’s geometric rhythm makes the refreshed system feel more lively and contemporary. Headlines are tight and oversized; body copy stays at 16–18px with generous line height. Uppercase labels use 0.12em tracking.

### Brand Essence
Kin & Care is the neighborhood veterinary studio for people who want expert medicine delivered with more patience and more context. Personality: considered, warm, quietly confident.

### Brand Voice
Headlines are plainspoken and human. CTAs are decisive but never pushy.
- “Good care feels like being known.”
- “Choose a time. We’ll take it from here.”

### Wordmark & Logo
A custom “K” monogram built from two rounded strokes forming a subtle paw/heart negative space, paired with the Kin & Care wordmark. In the interface, use a compact coral mark with a small cream center dot.

### Signature Brand Color
**Kin Coral** — `#F26A58`, an ownable, optimistic care signal used for primary actions, active states, and small warmth cues. The lively refresh adds sunflower yellow, lilac, and mint as supporting accents.

## Implementation
- Vite + React single-page app, static frontend only.
- Local copy of a searched pet-care image in `public/hero-pets.jpg` for a warm, human hero image.
- CSS-first responsive system with semantic sections and a mobile booking drawer-like card.
- Client-side booking interaction updates service/date/time selection and shows an inline confirmation state.
