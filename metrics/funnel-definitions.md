# Conversion Funnel Definitions & Behavioral Cohorts Specification

**Scope**: Product Analytics Funnel Models & Behavioral Cohort Definitions  
**Target Viewports**: Mobile & Desktop  

---

## 1. Five Core Conversion Funnel Models

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ FUNNEL 1: ONBOARDING COMPLETION FUNNEL                                                │
├──────┬────────────────────────────────────────┬──────────────────────┬─────────────────┤
│ Step │ Event Name                             │ Variant A Target (%) │ Cumulative Ret. │
├──────┼────────────────────────────────────────┼──────────────────────┼─────────────────┤
│ 1    │ onboarding_started_flow                │ 100.0%               │ 100.0%          │
│ 2    │ onboarding_completed_assessment        │ 94.0%                │ 94.0%           │
│ 3    │ onboarding_executed_trade              │ 96.0%                │ 90.2%           │
│ 4    │ gamification_unlocked_badge            │ 98.0%                │ 88.4%           │
│ 5    │ gamification_viewed_skilltree          │ 92.0%                │ 81.3%           │
│ 6    │ social_viewed_counter                  │ 95.0%                │ 77.2%           │
│ 7    │ onboarding_completed_flow              │ 93.8%                │ **72.4%**       │
└──────┴────────────────────────────────────────┴──────────────────────┴─────────────────┘
```

### Additional Conversion Funnels:
2. **Guided Trade Execution Funnel**: `onboarding_viewed_step (step: 3)` → `simulation_viewed_chart` → `onboarding_executed_trade` → `simulation_closed_triumph` (Target Conversion: **92.0%**).
3. **Gamification Adoption Funnel**: `onboarding_completed_flow` → `gamification_earned_xp` → `gamification_started_streak` → `return_session_day1` (Target Conversion: **64.0%**).
4. **Social Proof Conversion Funnel**: `social_viewed_counter` → `social_clicked_leaderboard` → `social_joined_group` (Target Conversion: **42.0%**).
5. **Day-1 Return Funnel**: `onboarding_completed_flow` → `push_notification_received` → `return_session_day1` → `first_micro_lesson_completed` (Target Conversion: **71.5%**).

---

## 2. Eight Behavioral Cohort Definitions

1. **Speed Runners**: Users completing onboarding in $< 90$ seconds with zero interactive clicks.
2. **Explorers**: Deep engagement with skill tree and social proof; $> 4$ minutes dwell time.
3. **Completers**: Methodical navigation across all 7 steps; executes guided trade and unlocks badge.
4. **Bouncers**: Drop off at or before Step 2.
5. **Finance Students**: Assigned Aspiring Professional track; engages with RSI/technical chart indicators.
6. **Career Switchers**: Selects Career Shift goal; high engagement with structured certification maps.
7. **Passive Readers**: Selects General Literacy goal; spends time reading micro-copy.
8. **Active Traders**: Executes $\ge 3$ simulated trades within first 24 hours post-onboarding.
