# Information Architecture & Wireframe Specifications: 7-Step Onboarding

**Platform**: WorkBridge Financial Education & Trading Simulation  
**Target Viewports**: Mobile (375px × 812px) & Desktop (1440px × 900px)  

---

## 1. Information Architecture (IA) Structural Overview

```
                                WORKBRIDGE ONBOARDING IA
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ TOP NAVIGATION BAR: Progress Indicator (15% → 100%) | Back Button | Skip / Help Menu  │
├────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                        │
│  STEP 1: WELCOME           STEP 2: ASSESSMENT        STEP 3: GUIDED TRADE              │
│  ├── Value Hero            ├── Goal Cards            ├── Scaffolded Chart              │
│  ├── Name Input            ├── Experience Slider     ├── Order Slip                    │
│  └── Single CTA            └── Track Assignment      └── P&L Celebration               │
│                                                                                        │
│  STEP 4: GAMIFICATION      STEP 5: SKILL TREE        STEP 6: SOCIAL PROOF              │
│  ├── +50 XP Increment      ├── Interactive Map       ├── Live Online Counter           │
│  ├── Badge Unlock Modal    ├── Topic Nodes           ├── Peer Badge Feed               │
│  └── Streak Timer          └── Module Previews       └── Study Groups                  │
│                                                                                        │
│  STEP 7: LAUNCH SUMMARY                                                                │
│  ├── Profile Recap Card                                                                │
│  ├── Earned XP / Badges                                                                │
│  └── "Launch Module 1" Primary CTA                                                    │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Screen-by-Screen Content Hierarchy & Wireframe Specifications

### Step 1: Welcome & Value Proposition
* **Primary Objective**: Communicate unique value within 5 seconds; capture user name.
* **Header**: Top progress bar initialized at 15% (Endowed Progress).
* **Body Elements**:
  1. *Hero Graphic*: Lottie animation showing interactive market candlestick transforming into a graduation cap.
  2. *Headline*: "Master Financial Markets. Zero Risk." (Font Display, Bold).
  3. *Input*: "What should we call you?" (Single text field with clear floating label).
  4. *CTA Button*: "Get Started — It's Free" (Primary Blue `#2E75B6`, full-width mobile).
* **Wireframe Layout**: Vertical stack, center-aligned hero graphic, 24px inline padding.

### Step 2: Micro-Assessment & Personalization
* **Primary Objective**: Determine financial knowledge, goals, and daily time without traditional form friction.
* **Body Elements**:
  1. *Card Group 1 (Goal)*: 3 choice cards with vector icons (Wealth Accumulation, Career Advancement, Financial Literacy).
  2. *Card Group 2 (Experience)*: Interactive 3-stop slider (Beginner / Intermediate / Advanced).
  3. *Card Group 3 (Time)*: 5 min/day, 10 min/day, 15 min/day pills.
  4. *Dynamic Feedback*: Bottom toast updates in real-time ("Recommended Track: Foundations 101").
  5. *CTA Button*: "Unlock My Customized Path".

### Step 3: Guided First Action (Simulated Trade)
* **Primary Objective**: Deliver immediate hands-on value with guaranteed success (+12.50 profit).
* **Body Elements**:
  1. *Simplified Chart Card*: Live simulated price line for AAPL ($185.50) moving upward.
  2. *Tooltip Callout*: Pulsing gold arrow pointing to the green "BUY 1 Share" button (*"Tap BUY to execute your first simulated trade"*).
  3. *Order Modal*: Single tap executes order with instant fill animation (< 150ms).
  4. *Triumph Popup*: Full-screen confetti particle burst + green profit alert (+$12.50 / +6.7%).

### Step 4: Gamification Introduction (First Reward)
* **Primary Objective**: Introduce XP, badges, and streaks through an earned reward moment.
* **Body Elements**:
  1. *XP Counter*: Animates from 0 XP to +50 XP with numerical counter ticking sound.
  2. *Badge Modal*: "First Steps" bronze badge flips 360° on Y-axis with particle trail.
  3. *Streak Banner*: Flame icon ignites with "1-Day Streak Active! Return tomorrow to protect your streak."

### Step 5: Learning Path Preview (Skill Tree Map)
* **Primary Objective**: Visualize personalized curriculum using an interactive progression tree.
* **Body Elements**:
  1. *Skill Tree Component*: Vertical/radial connected nodes showing Module 1 (Unlocked) → Module 2 (Locked) → Module 3 (Locked).
  2. *Node Inspector*: Tapping a locked node displays lesson duration (3 min) and reward (+20 XP).

### Step 6: Social Proof & Community
* **Primary Objective**: Build trust and belonging via real-time social validation.
* **Body Elements**:
  1. *Live Counter Badge*: Green pulsing status indicator ("14,280 active learners online right now").
  2. *Peer Activity Feed*: Marquee ticker showing recent achievements ("Rohan M. unlocked 'Options Novice' 2m ago").
  3. *Study Group Card*: "Join India EdTech Learner Group (4.8k members)".

### Step 7: Commitment & Launch
* **Primary Objective**: Consolidate achievements and launch Module 1.
* **Body Elements**:
  1. *Summary Card*: Displays User Avatar, Assigned Track, Total XP (50 XP), Earned Badges (1), and Daily Goal (10 min).
  2. *Primary CTA*: "Launch First Micro-Lesson (3 mins)".
