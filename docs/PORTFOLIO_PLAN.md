# Atharv Portfolio — Architecture & Design Plan

A frontend-only, dark editorial personal developer portfolio built with **React.js**, **Vite**, **JavaScript**, **CSS3**, and **Lucide React**.

---

## 1. Design System

### Color Palette (`src/styles/tokens.css`)
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-primary` | `#0e0e11` | Page background (deep charcoal) |
| `--bg-elevated` | `#16161b` | Cards, panels, header backdrop |
| `--bg-subtle` | `#1d1d24` | Hover states, tags, dividers |
| `--text-primary` | `#f3f2f7` | Headings and primary copy (off-white) |
| `--text-secondary` | `#a19fae` | Body copy, descriptions |
| `--text-muted` | `#6e6c7a` | Labels, metadata, captions |
| `--accent-lavender` | `#c4b5fd` | Primary accent, active links, highlights |
| `--accent-lavender-soft` | `rgba(196, 181, 253, 0.12)` | Subtle pill backgrounds, focus rings |
| `--border-subtle` | `rgba(243, 242, 247, 0.10)` | Hairline editorial borders |
| `--border-accent` | `rgba(196, 181, 253, 0.35)` | Interactive card/button hover borders |

### Typography
- **Display / Editorial Serif:** `Instrument Serif` (large hero & section titles)
- **Body / UI Sans:** `Inter` (clean, legible paragraphs and navigation)
- **Monospace:** `JetBrains Mono` (section indices like `01`, tech tags, dates)
- **Scale:** Fluid `clamp()` display heading (`2.75rem`–`5rem`), section titles (`2rem`–`3rem`), body (`1rem`, `1.65` line-height), small metadata (`0.8125rem`).

### Spacing, Motion & Accessibility
- **Container:** `max-width: 1120px`, `1.5rem` horizontal padding.
- **Section Rhythm:** Generous vertical padding (`5rem`–`7rem` desktop, `3.5rem` mobile) separated by subtle `1px` hairline rules.
- **Motion:** Restraint-first CSS transitions (`180ms`–`240ms ease`) for link underlines, card border highlights, and subtle `translateY(-2px)` hover lifts. Respect `prefers-reduced-motion`.
- **Semantic HTML:** `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<article>`, `<footer>`, keyboard-accessible focus states.

---

## 2. Folder Structure

```text
src/
├── assets/             # Local images or resume PDF (if added)
├── components/         # Reusable UI primitives
│   ├── SectionHeader.jsx
│   ├── ProjectCard.jsx
│   ├── SkillGroup.jsx
│   ├── TimelineItem.jsx
│   └── Button.jsx
├── data/               # Structured portfolio content (no hardcoded JSX text)
│   └── portfolioData.js
├── sections/           # Page sections composed in App.jsx
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Achievements.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── styles/             # Global tokens, reset, typography, and section/component CSS
│   ├── tokens.css
│   └── global.css
├── App.jsx
└── main.jsx
```

---

## 3. Reusable Components

1. **`SectionHeader`** (`index`, `title`, `subtitle`): Consistent editorial header with monospace index (`01`–`07`), large heading, and optional short lead line.
2. **`ProjectCard`** (`title`, `summary`, `stack`, `highlights`, `repoUrl`, `liveUrl`, `featured`): Minimal dark card with subtle border, tech pills, and Lucide link icons (`ArrowUpRight`, `Github`).
3. **`SkillGroup`** (`category`, `items`): Clean bordered group displaying a category label and restrained skill tags.
4. **`TimelineItem`** (`period`, `title`, `organization`, `description`): Two-column editorial row used in both **Achievements** and **Education**.
5. **`Button`** (`variant`: `'primary' | 'ghost'`, `href`, `onClick`, `icon`): Accessible link/button with subtle lavender accent styling.

---

## 4. Section Layouts

1. **Navigation (`Navbar`)**: Sticky translucent charcoal bar (`backdrop-filter: blur(10px)`). Left: initials-based monogram (`AK` in a minimal bordered mark). Right: concise anchor links (`About`, `Skills`, `Projects`, `Achievements`, `Education`, `Contact`) on desktop; clean toggleable drawer menu on mobile.
2. **Hero (`Hero`)**: Full-width editorial opening with generous top/bottom whitespace. Small monospace role/status line, oversized serif/sans headline, concise value statement, and two actions (`View Projects`, `Get in Touch`).
3. **About (`About`)**: Asymmetric 2-column grid on desktop (section index + heading on left; concise bio paragraphs and key focus areas on right), stacking cleanly on mobile.
4. **Skills (`Skills`)**: 2- or 3-column grid of `SkillGroup` cards organized by domain (e.g., Frontend, Backend/Core, Tools & Workflow) with minimal pill tags.
5. **Featured Projects (`Projects`)**: Responsive 2-column grid of `ProjectCard` items showcasing problem, stack, and direct GitHub/live links.
6. **Achievements (`Achievements`)**: Clean vertical editorial list of `TimelineItem` rows separated by hairline borders (date/context on left, title & details on right).
7. **Education (`Education`)**: Matching vertical editorial list of `TimelineItem` rows for degree, institution, timeframe, and relevant coursework/notes.
8. **Contact (`Contact`)**: Focused two-column closing section — invitation copy + direct email/social links (`GitHub`, `LinkedIn`, `Email`) on the left, and a simple, accessible frontend contact form or quick-copy email action on the right.
9. **Footer (`Footer`)**: Minimal single-row bar with initials mark, copyright, and "Back to top" anchor link.
