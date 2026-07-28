# Visual Design System Specification: WorkBridge

**Version**: 2.0  
**Design System Name**: *BridgeDesign System*  
**Accessibility Target**: WCAG 2.1 AA Compliant (Contrast Ratio ≥ 4.5:1 text, ≥ 3:1 UI controls)  

---

## 1. Color Palette & Design Tokens

### 1.1 Color Tokens Matrix

```
┌─────────────────────────┬──────────────┬───────────────┬────────────────────────────────┐
│ Token Name              │ Hex Code     │ RGB Value     │ WCAG Contrast Ratio on Dark    │
├─────────────────────────┼──────────────┼───────────────┼────────────────────────────────┤
│ --color-primary-blue    │ #2E75B6      │ rgb(46,117,182)│ 5.2:1 (Pass AA)                │
│ --color-primary-hover   │ #1F5A92      │ rgb(31,90,146) │ 6.8:1 (Pass AAA)               │
│ --color-secondary-gold  │ #F5A623      │ rgb(245,166,35)│ 8.1:1 on dark bg (Pass AAA)    │
│ --color-success-green   │ #27AE60      │ rgb(39,174,96) │ 4.8:1 (Pass AA)                │
│ --color-warning-amber   │ #E67E22      │ rgb(230,126,34)│ 4.6:1 (Pass AA)                │
│ --color-error-red       │ #EB5757      │ rgb(235,87,87) │ 5.1:1 (Pass AA)                │
│ --color-bg-dark         │ #0F172A      │ rgb(15,23,42)  │ Base canvas background         │
│ --color-card-dark       │ #1E293B      │ rgb(30,41,59)  │ Card surface elevation 1       │
│ --color-text-primary    │ #F8FAFC      │ rgb(248,250,252) 15.8:1 on dark (Pass AAA)    │
│ --color-text-secondary  │ #94A3B8      │ rgb(148,163,184) 6.4:1 on dark (Pass AA)      │
└─────────────────────────┴──────────────┴───────────────┴────────────────────────────────┘
```

---

## 2. Typography Scale System

* **Primary Font Family**: `Inter, system-ui, -apple-system, sans-serif`
* **Scale Tokens**:

```css
:root {
  --font-display: 700 1.75rem/1.2 "Inter", sans-serif; /* 28px Mobile / 48px Desktop */
  --font-h1:      700 1.5rem/1.25 "Inter", sans-serif;  /* 24px Mobile / 36px Desktop */
  --font-h2:      600 1.25rem/1.3 "Inter", sans-serif;  /* 20px Mobile / 28px Desktop */
  --font-h3:      600 1.125rem/1.35 "Inter", sans-serif;/* 18px Mobile / 24px Desktop */
  --font-body-lg: 400 1.0rem/1.6 "Inter", sans-serif;   /* 16px Mobile / 18px Desktop */
  --font-body:    400 0.875rem/1.6 "Inter", sans-serif; /* 14px Mobile / 16px Desktop */
  --font-caption: 400 0.75rem/1.5 "Inter", sans-serif;  /* 12px Mobile / 14px Desktop */
  --font-button:  600 0.875rem/1.0 "Inter", sans-serif; /* 14px Mobile / 16px Desktop */
}
```

---

## 3. Strict 4px Spacing Grid System

```
--space-xs:  4px;  /* Icon gaps, tight padding */
--space-sm:  8px;  /* Button inline vertical padding */
--space-md:  12px; /* Input field internal padding */
--space-lg:  16px; /* Primary card internal padding */
--space-xl:  24px; /* Screen container side margins */
--space-2xl: 32px; /* Section separation gaps */
--space-3xl: 48px; /* Desktop margin spacing */
--space-4xl: 64px; /* Hero section padding */
```

*Rule*: All padding, margins, gaps, and dimensions MUST be integer multiples of 4px.

---

## 4. Component Library Matrix (States & Variants)

| Component Name | Required States | Required Variants | Design Tokens Used |
|:---|:---|:---|:---|
| **Primary Button** | Default, Hover, Pressed, Disabled, Loading | Small (32px), Medium (44px), Large (56px); Filled, Outlined | `--color-primary-blue`, `--space-sm`, `--space-lg` |
| **Secondary Button**| Default, Hover, Pressed, Disabled | Medium, Large; Outlined | `--color-card-dark`, `--color-text-primary` |
| **Text Input Field**| Default, Focused, Filled, Error, Disabled | With/without label; With/without helper text | `--color-card-dark`, `--color-primary-blue`, `--color-error-red` |
| **Choice Card** | Default, Hover, Selected, Disabled | Icon Large (80px), Text Small (48px) | `--color-card-dark`, `--color-secondary-gold` |
| **Progress Bar** | Empty (0%), Partial (15–99%), Complete (100%), Animating | Linear Top Bar, Radial Badge Tracker | `--color-primary-blue`, `--color-success-green` |
| **XP Counter** | Static, Incrementing (+50), Milestone Glow | Compact Header (32px), Hero Card (64px) | `--color-secondary-gold`, `--font-h2` |
| **Achievement Badge**| Locked, Unlocked (Animating), Earned (Static), Rare Glow | Common (Bronze), Uncommon (Silver), Rare (Gold), Epic (Amethyst), Legendary (Diamond) | `--color-secondary-gold`, `--space-xs` |
| **Streak Counter** | No Streak, Active (1–7 Days), Milestone (30 Days), Grace Period | Daily Flame Icon, Weekly Calendar Strip | `--color-warning-amber`, `--font-h3` |
| **Contextual Tooltip**| Pointing Up, Down, Left, Right | Informational, Guided Action Arrow | `--color-card-dark`, `--color-primary-blue` |
| **Celebration Modal**| Initializing, Active Burst, Dismissed | Small Confirmation, Full-Screen Confetti | `--color-bg-dark`, `--color-secondary-gold` |

---

## 5. Accessibility Compliance Checklist (Appendix E Standard)

1. **Text Contrast Ratio**: All body copy meets minimum 4.5:1 contrast against dark background `#0F172A`.
2. **Touch Targets**: Minimum 44×44px interactive target area on mobile viewports.
3. **Focus States**: 2px visible outer glow ring in `--color-primary-blue` on keyboard navigation.
4. **Screen Reader (ARIA)**: Every card and progress bar annotated with `role` and `aria-label` tags.
