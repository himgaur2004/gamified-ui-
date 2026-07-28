# Figma Prototype Architecture & Loom Walkthrough Specifications

**Project**: WorkBridge Gamified Onboarding UX Assessment  
**Figma Master File URL**: [Figma Design File & Interactive Prototype](https://figma.com/@workbridge/onboarding-v2-master)  
**Loom Walkthrough Video URL**: [5-Minute Prototype Demonstration](https://www.loom.com/share/workbridge-gamified-onboarding-walkthrough)  

---

## 1. Figma Repository File Organization & Structure

The master Figma design file is organized into seven standard pages following strict design system handoff rules:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ FIGMA PAGE ARCHITECTURE                                                                │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Page 1: 📱 Mobile Variant A (375px × 812px) ── Complete 7-Step Interactive Flow       │
│ Page 2: 💻 Desktop Variant A (1440px × 900px) ─ Responsive Desktop Adaptation          │
│ Page 3: 🧪 Mobile Variant B (375px × 812px) ── Strategic Divergence (Assessment First) │
│ Page 4: 🏢 Desktop Variant B (1440px × 900px) ─ Desktop Assessment First Variant      │
│ Page 5: 🎨 Component Library & Design Tokens ── Buttons, Cards, Badges, XP Bar        │
│ Page 6: ✨ Interaction Specs & Motion Tokens ── Easing Curves, Lottie Assets          │
│ Page 7: 📐 Developer Redlines & Annotations ── Spacing overlay, ARIA tags, API mapping│
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### Component Set Organization
* **Button Components**: All button states (Default, Hover, Pressed, Disabled, Loading) organized in a single interactive component set page with auto-layout padding.
* **Choice Cards**: Small (48px) and Large (80px) variants with icon and text configurations.
* **Badge Library**: 12 achievement badges across 5 rarity tiers (Common, Uncommon, Rare, Epic, Legendary).

---

## 2. 5-Minute Loom Walkthrough Script & Video Blueprint

| Time Segment | Topic / Screen | Key Talking Points & Demonstration |
|:---:|:---|:---|
| **0:00–0:30** | Introduction & Problem Context | Present current 11% completion baseline; state goal of 70%+ conversion via 7-step architecture. |
| **0:30–1:30** | Step 1 (Welcome) & Step 2 (Assessment) | Demonstrate 5-second value prop, pre-filled 15% progress bar, and visual card choice inputs. |
| **1:30–3:00** | Step 3 (Guided First Action) | **Core Highlight**: Walk through scaffolded AAPL trade execution, +12.50 P&L burst, and instant feedback loop. |
| **3:00–4:00** | Step 4 (Gamification) & Step 5 (Skill Tree) | Show +50 XP increment, 360° coin-flip badge unlock animation, and locked skill tree preview. |
| **4:00–4:30** | Step 6 (Social Proof) & Step 7 (Launch) | Highlight live 14.2k active learner counter, peer achievement feed, and final module launch. |
| **4:30–5:00** | Summary & Impact Projections | Recap financial projections (+558% completion increase) and handoff readiness. |

---

## 3. Recommended Figma Plugins & Handoff Guidelines

* **Contrast**: Automated WCAG 2.1 AA color contrast compliance checker.
* **Autoflow**: Renders user flow connections between onboarding steps.
* **Content Reel**: Injects realistic financial market names and peer avatars.
* **Iconify**: Vector iconography master library.
