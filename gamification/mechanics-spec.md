# Gamification Mechanics & Behavioral Reinforcement Specification

**Scope**: Gamification Architecture, Badge Taxonomy, Streak Mechanics & Progress Systems  
**Theoretical Framework**: Skinnerian Operant Conditioning, Octalysis Gamification Framework (Chou, 2015)  

---

## 1. Behavioral Psychology & Reinforcement Schedule Design

WorkBridge utilizes a **Variable-Ratio & Fixed-Interval Hybrid Reinforcement Schedule** to maximize intrinsic and extrinsic motivation while mitigating user habituation or exhaustion.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ GAMIFICATION REINFORCEMENT MATRIX                                                      │
├─────────────────────────┬──────────────────────┬─────────────────┬─────────────────────┤
│ Reinforcement Type      │ Trigger Event        │ Reward Delivery │ Psychological Hook │
├─────────────────────────┼──────────────────────┼─────────────────┼─────────────────────┤
│ Fixed Interval (FI)     │ Daily Streak Check-in│ +10 XP + Streak │ Habit Formation     │
│ Variable Ratio (VR)     │ Trade Accuracy >5%   │ Bonus XP (20-50)│ Dopamine Anticipation│
│ Milestone Reward (FR)   │ Onboarding Step 7    │ Bronze Badge    │ Endowed Accomplishment│
│ Loss Aversion Protection│ 24h Streak Grace Window│ Freeze Shield   │ Fear of Loss (Oct. 8)│
└─────────────────────────┴──────────────────────┴─────────────────┴─────────────────────┤
```

---

## 2. Comprehensive 12-Badge Architecture (5 Rarity Tiers)

Following the Appendix C visual description format, all 12 achievement badges are documented with exact visual parameters, earning criteria, and psychological drivers:

| # | Badge Name | Rarity Tier | Shape & Border | Primary Color | Icon / Symbol | Unlock Animation | Earning Criteria | Octalysis Driver | Display Location |
|:---:|:---|:---|:---|:---|:---|:---|:---|:---|:---|
| **1** | **First Steps** | Common (Bronze) | Circular Medal / 2px Bronze Ring | Primary Blue (`#2E75B6`) / Gold Accent | Footsteps Silhouette | Y-Axis 360° Coin-flip + particle burst | Complete Onboarding Step 1 (Welcome) | Accomplishment (Core Drive 2) | Profile Tray, Onboarding Step 4 |
| **2** | **Market Explorer** | Common (Bronze) | Shield Badge / Bronze Ring | Deep Indigo (`#312E81`) | Compass & Chart | Fade in + scale spring bounce | Complete Onboarding Step 2 Assessment | Development (Core Drive 2) | Badge Collection Tray |
| **3** | **First Trade Triumph**| Uncommon (Silver)| Hexagonal Medal / 2px Silver Ring | Success Green (`#27AE60`) | Stock Candlestick + Arrow | Coin-flip rotation + green P&L glow | Execute Step 3 Guided Trade (+12.50 profit) | Empowerment & Accomplishment | Celebration Modal, Profile |
| **4** | **Streak Igniter** | Common (Bronze) | Flame Capsule / Bronze Border | Warning Amber (`#E67E22`) | Ignited Flame Silhouette | Flame pulse ignition animation | Initialize 1-Day Streak in Step 4 | Ownership & Loss Aversion (Core Drive 8) | Header Bar, Profile Tray |
| **5** | **Path Finder** | Uncommon (Silver)| Octagonal Star / Silver Ring | Sapphire Blue (`#1E40AF`) | Skill Tree Map Node | Node pulse + silver trail | Complete Step 5 Learning Path Preview | Meaning & Purpose (Core Drive 1) | Profile Tray |
| **6** | **Social Catalyst** | Uncommon (Silver)| Circular Shield / Silver Ring | Purple Accent (`#7C3AED`) | Three Learner Silhouettes | Radial wave pulse outward | View Step 6 Social Proof & Leaderboard | Social Influence (Core Drive 5) | Profile Tray, Community Feed |
| **7** | **Onboarding Graduate**| Rare (Gold) | Crown Star / 3px Gold Ring with Glow | Gold (`#F5A623`) | Graduation Cap & Laurel | 3D flip + gold particle fireworks | Complete all 7 Onboarding Steps | Epic Meaning (Core Drive 1) | Profile Header, Certificate Card |
| **8** | **Streak Centurion** | Rare (Gold) | Circular Medal / 3px Gold Ring | Flame Orange (`#EA580C`) | Triple Flame Core | Continuous subtle flame glow | Maintain a 7-Day Active Streak | Scarcity & Loss Aversion | Profile Header, Leaderboard Rank |
| **9** | **Master Analyst** | Epic (Amethyst)| Diamond Crest / 3px Violet Ring | Amethyst Purple (`#9333EA`) | Financial Candlestick + Graph | Color-shift shimmer loop | Complete first 3 Micro-Lessons with 100% Quiz score | Accomplishment & Mastery | Profile Header, Share Card |
| **10**| **Portfolio Architect**| Epic (Amethyst)| Shield / Amethyst Gem Border | Royal Blue (`#1D4ED8`) | Balanced Portfolio Pie | Dynamic light reflection rotation | Execute 5 successful simulated trades | Empowerment of Creativity | Profile Badge Tray |
| **11**| **Community Mentor** | Epic (Amethyst)| Star Crest / Violet Glow Border | Emerald Green (`#059669`) | Handshake & Star | Pulsing aura outer ring | Help 3 peer learners in community chat | Social Influence & Belonging | Profile Banner |
| **12**| **Titan of Wall Street**| Legendary (Diamond)| Radiant Sunburst / 4px Diamond Ring | Platinum Cyan (`#06B6D4`) | Diamond Stock Ticker | Particle trail + continuous rainbow shimmer | Achieve Level 5 (1,000 XP) | Unpredictability & Prestige | Global Leaderboard Top Rank |

---

## 3. Streak System Specification & Edge-Case Architecture

### 3.1 Core Mechanics & Grace Periods
* **Daily Check-in Window**: 24-hour cycle calculated relative to user local timezone (`ISO 8601`).
* **Streak Saver Grace Period**: 36-hour extended window allowing users to repair a broken streak by spending **50 XP** or watching a 60-second micro-lesson.
* **Timezone Rollover Edge Case**: If user travels across international date lines, streak server calculates elapsed absolute epoch time (`Math.abs(t_current - t_last) <= 36 * 3600`).

---

## 4. Progress Visualization UI Components

1. **Top Linear Progress Bar**: Pre-filled to 15% in Step 1, incrementing by 14.1% per step up to 100%.
2. **Radial XP Header Badge**: Displays current XP value with gold star icon; animates with spring pulse upon XP receipt.
3. **Interactive Skill Tree Map**: Visual node path displaying unlocked vs. locked modules with milestone reward callouts.

---

## 5. Octalysis Framework Alignment & Intrinsic Drivers

* **Core Drive 1 (Epic Meaning & Calling)**: Established via Step 1 hero value prop and Step 7 graduation badge.
* **Core Drive 2 (Development & Accomplishment)**: Driven by XP earning counters (+50 XP), Level progression, and 12 achievement badges.
* **Core Drive 3 (Empowerment of Creativity & Feedback)**: Satisfied by Step 3 guided trade simulation with real-time P&L feedback (+12.50).
* **Core Drive 5 (Social Influence & Relatedness)**: Driven by Step 6 live online learner counter (14,280 active) and peer feeds.
* **Core Drive 8 (Loss Aversion & Avoidance)**: Powered by 1-day streak ignition and 36-hour grace window safeguards.
