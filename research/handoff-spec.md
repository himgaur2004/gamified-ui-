# Technical Handoff Specification & Developer Redlines

**Project**: WorkBridge Onboarding Redesign  
**Document Target**: Frontend & Mobile Engineering Teams  

---

## 1. UI Tokens & Specification Standards

### 1.1 Typography Scale (Figma Styles & CSS Tokens)

| Style Token | Font Family | Mobile Size / Line Height | Desktop Size / Line Height | Weight | Usage |
|:---|:---|:---:|:---:|:---:|:---|
| `--font-display` | Inter, sans-serif | 28px (1.75rem) / 1.2 | 48px (3.0rem) / 1.2 | 700 (Bold) | Step Headlines / Hero titles |
| `--font-h1` | Inter, sans-serif | 24px (1.5rem) / 1.25 | 36px (2.25rem) / 1.25 | 700 (Bold) | Card titles, Modal headers |
| `--font-h2` | Inter, sans-serif | 20px (1.25rem) / 1.3 | 28px (1.75rem) / 1.3 | 600 (SemiBold) | Section headings, Step subtitles |
| `--font-h3` | Inter, sans-serif | 18px (1.125rem) / 1.35 | 24px (1.5rem) / 1.35 | 600 (SemiBold) | Component sub-headers, Badge titles |
| `--font-body-lg`| Inter, sans-serif | 16px (1.0rem) / 1.6 | 18px (1.125rem) / 1.6 | 400 (Regular) | Primary copy, Tooltip text |
| `--font-body` | Inter, sans-serif | 14px (0.875rem) / 1.6 | 16px (1.0rem) / 1.6 | 400 (Regular) | Secondary description text |
| `--font-caption` | Inter, sans-serif | 12px (0.75rem) / 1.5 | 14px (0.875rem) / 1.5 | 400 (Regular) | Micro-copy, Timestamps, Legal subtext |
| `--font-button` | Inter, sans-serif | 14px (0.875rem) / 1.0 | 16px (1.0rem) / 1.0 | 600 (SemiBold) | Interactive Buttons, CTA labels |

### 1.2 Spacing Token System (Strict 4px Base Grid)

```
┌─────────────┬───────────┬────────────────────────────────────────────────────────┐
│ Token       │ Size (px) │ Preferred Application                                  │
├─────────────┼───────────┼────────────────────────────────────────────────────────┤
│ --space-xs  │ 4px       │ Icon-to-text gap, badge borders, tight padding         │
│ --space-sm  │ 8px       │ Button inline padding (vertical), card internal gap    │
│ --space-md  │ 12px      │ Form input padding, list item vertical spacing        │
│ --space-lg  │ 16px      │ Primary card padding, standard margin                  │
│ --space-xl  │ 24px      │ Section margins, container padding (mobile)            │
│ --space-2xl │ 32px      │ Screen header bottom margin, modal padding             │
│ --space-3xl │ 48px      │ Desktop container side margins                         │
│ --space-4xl │ 64px      │ Hero section vertical layout spacing                   │
└─────────────┴───────────┴────────────────────────────────────────────────────────┘
```

---

## 2. API Contracts & Conditional Logic Per Step

### Step 1: Welcome & Value Proposition
* **Trigger Event**: `onboarding_viewed_step` (`step: 1`)
* **API Call**: `POST /api/v1/onboarding/init`
* **Request Payload**: `{ "session_id": "string", "platform": "web|mobile", "referrer": "string" }`
* **Response Payload**: `{ "user_id": "string", "initial_xp": 0, "progress_percentage": 15 }`
* **Conditional Logic**: Pre-fill progress bar to 15% (Endowed Progress). If user has existing session, skip to last completed step.

### Step 2: Micro-Assessment & Personalization
* **Trigger Event**: `onboarding_completed_assessment`
* **API Call**: `POST /api/v1/user/persona-assessment`
* **Request Payload**: `{ "user_id": "string", "goal": "career|wealth|curious", "experience": "beginner|intermediate|advanced", "daily_time_min": 10 }`
* **Response Payload**: `{ "assigned_persona": "Curious Beginner", "recommended_track_id": "track_foundations_101" }`
* **Conditional Logic**: Dynamic track routing based on answers. If experience == `advanced`, adjust Step 3 default stock asset to options contract preview.

### Step 3: Guided First Experience (Simulated Trade)
* **Trigger Event**: `onboarding_executed_first_trade`
* **API Call**: `POST /api/v1/simulation/guided-trade`
* **Request Payload**: `{ "user_id": "string", "symbol": "AAPL", "action": "BUY", "quantity": 1 }`
* **Response Payload**: `{ "order_id": "string", "status": "FILLED", "execution_price": 185.50, "realized_pnl": 12.50, "xp_awarded": 100 }`
* **Conditional Logic**: Instant client fill within 150ms. Trigger celebration modal and XP particle burst immediately upon status `FILLED`.

---

## 3. Developer Annotation & Redline Guidelines

1. **Touch Targets**: Minimum 44×44px interactive area for all mobile controls. Minimum 24×24px for desktop controls.
2. **Focus States**: All interactive elements must show a 2px outer outline in `--color-primary-blue` (`#2E75B6`) with a 2px offset on keyboard focus.
3. **Accessibility (ARIA)**:
   * Progress Bar: `role="progressbar" aria-valuenow="15" aria-valuemin="0" aria-valuemax="100"`
   * Choice Cards: `role="radio" aria-checked="true|false"`
   * Modal Dialogs: `role="dialog" aria-modal="true" aria-labelledby="modal-headline"`
