# XP Economy Specification & Mathematical Balance Sheet

**Platform**: WorkBridge Financial Education Platform  
**Scope**: XP Award Rates, Level Thresholds, Inflation Mitigation & Economy Balance Sheet  

---

## 1. XP Economy Balance Sheet (Section A12 Template)

| Onboarding Action | XP Award | Frequency Cap | Mathematical & Psychological Rationale |
|:---|:---:|:---:|:---|
| **Complete Profile Setup** (Step 1) | **10 XP** | Once | Rewards initial identity commitment; low barrier entry. |
| **Answer Assessment Question** (Step 2)| **15 XP** | Per question (max 3) | Micro-reward for providing personalization preference data. |
| **Complete First Simulated Trade** (Step 3)| **100 XP** | Once | **Primary Reward Anchor**: High value for completing scaffolded core action. |
| **Explore Learning Path Node** (Step 5)| **20 XP** | Up to 3 times | Encourages curriculum exploration and curiosity. |
| **View Community Leaderboard** (Step 6)| **15 XP** | Once | Incentivizes social validation engagement. |
| **Set Daily Learning Goal** (Step 2/7)| **25 XP** | Once | Reinforces forward commitment and habit setting. |
| **Share Achievement Card** (Step 7) | **30 XP** | Up to 2 times | Rewards viral loop and external social sharing. |
| **Complete Full Onboarding** (Step 7)| **100 XP** | Once | **Completion Bonus**: Significant reward for reaching final step. |
| **Earn First Badge** (Step 4) | **25 XP** | Once | Multiplier reward for initial milestone unlock. |
| **Return Within 24 Hours (D-1)** | **50 XP** | Once daily | **Habit Hook**: Drives crucial Day-1 retention. |

*Total Onboarding XP Available*: **350 XP** (Reaches Level 2: Novice Trader).

---

## 2. Level Progression Thresholds & XP Sink Architecture

```
                             LEVEL PROGRESSION SCALE
┌───────┬─────────────────────────────┬─────────────────┬────────────────────────────────┐
│ Level │ Title                       │ Cumulative XP   │ Unlocked Platform Capabilities  │
├───────┼─────────────────────────────┼─────────────────┼────────────────────────────────┤
│ **1** │ Beginner Learner            │ 0 – 99 XP       │ Foundation Micro-Lessons       │
│ **2** │ Novice Trader (Onboarding)  │ 100 – 349 XP    │ Simulated Stock Market Access  │
│ **3** │ Intermediate Analyst        │ 350 – 749 XP    │ Options Simulation & Study Grp │
│ **4** │ Advanced Strategist         │ 750 – 1,499 XP  │ Custom Watchlists & Tournaments│
│ **5** │ Master Market Architect     │ 1,500+ XP       │ Peer Mentorship & Pro Analytics│
└───────┴─────────────────────────────┴─────────────────┴────────────────────────────────┘
```

---

## 3. Cohort Distribution Models & Inflation Control

### 3.1 Expected XP Distribution (N = 10,000 Onboarded Users)

```
┌───────────────────────────────┬─────────────────┬──────────────────┬──────────────────┐
│ Cohort Group                  │ Share (%)       │ Avg XP at Step 7 │ Total XP Issued  │
├───────────────────────────────┼─────────────────┼──────────────────┼──────────────────┤
│ Speed Runners (Minimal Action)│ 20.0%           │ 150 XP           │ 300,000 XP       │
│ Explorers (Moderate Depth)    │ 30.0%           │ 260 XP           │ 780,000 XP       │
│ Completers (Full Engagement)  │ 50.0%           │ 350 XP           │ 1,750,000 XP     │
└───────────────────────────────┴─────────────────┴──────────────────┴──────────────────┘
```

### 3.2 XP Inflation & Deflation Safeguards
1. **Daily XP Cap**: Total XP earned from micro-lessons capped at **200 XP/day** post-onboarding to maintain progression integrity.
2. **XP Sinks**: Premium feature unlocks (e.g., advanced chart indicators, streak repairs) cost 50–150 XP.
3. **No Financial Convertibility**: XP is strictly non-monetary and cannot be converted into real currency, ensuring full SEBI/DPDP compliance.
4. **XP Velocity Monitoring**: Telemetry alerts fire if cohort average XP velocity exceeds +400 XP/day.
5. **Level 5 Cap**: Advanced progression requires sustained performance across multiple market simulations over 90 days.
