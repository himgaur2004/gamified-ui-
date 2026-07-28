# Event Taxonomy & Data Dictionary (Appendix B Standard)

**Naming Convention**: `category_action_object` (snake_case)  
**Standard Event Properties**: Included on every single event payload  

---

## 1. Standard Event Properties (Global Payload Header)

```json
{
  "user_id": "usr_98410294",
  "session_id": "sess_881024",
  "timestamp": "2026-07-29T01:15:00Z",
  "platform": "web|mobile",
  "viewport_width": 375,
  "onboarding_step": 3,
  "variant": "A",
  "persona_type": "Curious Beginner",
  "cumulative_xp": 50,
  "time_in_step_ms": 14200
}
```

---

## 2. Comprehensive 45-Event Taxonomy Matrix

| # | Category | Event Name (`category_action_object`) | Trigger Moment | Specific Properties Included | Business Purpose |
|:---:|:---|:---|:---|:---|:---|
| **1** | **onboarding** | `onboarding_started_flow` | Step 1 screen initial render | `referrer`, `landing_page` | Track initial funnel entry volume |
| **2** | **onboarding** | `onboarding_viewed_step` | Renders any step screen | `step_number`, `step_name` | Monitor step-by-step drop-offs |
| **3** | **onboarding** | `onboarding_completed_step` | Clicks Continue on step | `step_number`, `time_spent_sec` | Measure step completion velocity |
| **4** | **onboarding** | `onboarding_skipped_step` | Clicks Skip button | `step_number` | Identify feature friction |
| **5** | **onboarding** | `onboarding_completed_assessment`| Submits Step 2 cards | `goal`, `experience`, `daily_time` | Capture user intent & persona |
| **6** | **onboarding** | `onboarding_executed_trade` | Taps BUY in Step 3 | `symbol`, `price`, `pnl_amount` | Measure core action execution rate |
| **7** | **onboarding** | `onboarding_completed_flow` | Taps Launch in Step 7 | `total_time_sec`, `earned_xp` | Calculate overall completion rate |
| **8** | **onboarding** | `onboarding_exited_flow` | Closes app/tab during onboarding | `last_step_viewed` | Measure drop-off exit points |
| **9** | **onboarding** | `onboarding_resumed_flow` | Re-opens app after exit | `time_elapsed_sec` | Track onboarding recovery rate |
| **10**| **onboarding** | `onboarding_toggled_variant` | Switches A/B variant in demo | `new_variant_id` | Audit QA testing behavior |
| **11**| **gamification** | `gamification_earned_xp` | XP awarded to balance | `amount`, `source_action` | Monitor XP issuance velocity |
| **12**| **gamification** | `gamification_unlocked_badge` | Badge modal rendered | `badge_id`, `badge_name`, `rarity` | Measure milestone achievement |
| **13**| **gamification** | `gamification_started_streak` | 1-Day streak initialized | `streak_count`, `grace_hours` | Track daily habit formation |
| **14**| **gamification** | `gamification_viewed_skilltree`| Scrolls Step 5 skill map | `unlocked_nodes`, `locked_nodes` | Measure curriculum interest |
| **15**| **gamification** | `gamification_clicked_node` | Taps a node in skill tree | `node_id`, `node_status` | Measure node exploration depth |
| **16**| **gamification** | `gamification_dismissed_badge` | Dismisses badge popup | `dwell_time_ms` | Track celebration modal engagement |
| **17**| **gamification** | `gamification_repaired_streak` | Uses grace period to fix streak | `cost_xp` | Measure streak recovery mechanics |
| **18**| **gamification** | `gamification_viewed_level` | Level progression updated | `new_level_id` | Track progression progression |
| **19**| **gamification** | `gamification_claimed_bonus` | Claims daily login bonus | `bonus_xp_amount` | Monitor login incentive claims |
| **20**| **gamification** | `gamification_shared_badge` | Taps share button on badge | `share_channel` | Track viral gamification loop |
| **21**| **social** | `social_viewed_counter` | Renders Step 6 counter | `online_count` | Measure social proof exposure |
| **22**| **social** | `social_clicked_leaderboard` | Clicks leaderboard link | `rank_preview_id` | Track competitive motivation |
| **23**| **social** | `social_joined_group` | Joins study group | `group_id`, `group_name` | Measure community conversion |
| **24**| **social** | `social_shared_achievement` | Shares badge on social | `share_platform` | Track viral organic loops |
| **25**| **social** | `social_viewed_ticker` | Scrolls peer activity feed | `ticker_item_count` | Monitor social feed impression |
| **26**| **social** | `social_liked_post` | Likes a peer achievement | `peer_user_id` | Measure peer interaction depth |
| **27**| **social** | `social_invited_friend` | Sends referral invite link | `referral_code` | Track organic viral coefficient |
| **28**| **simulation** | `simulation_viewed_chart` | Interacts with chart | `symbol`, `timeframe` | Monitor technical engagement |
| **29**| **simulation** | `simulation_changed_quantity` | Adjusts trade order size | `new_quantity` | Track terminal interaction depth |
| **30**| **simulation** | `simulation_opened_modal` | Order confirmation opens | `order_type` | Measure order slip intent |
| **31**| **simulation** | `simulation_closed_triumph` | Dismisses profit overlay | `pnl_percentage` | Track peak emotion duration |
| **32**| **simulation** | `simulation_toggled_candlestick`| Toggles chart view mode | `chart_type` | Track chart customization |
| **33**| **simulation** | `simulation_selected_symbol` | Changes stock symbol | `new_symbol` | Monitor asset interest |
| **34**| **simulation** | `simulation_viewed_orderbook` | Scrolls depth chart | `depth_level` | Measure terminal depth use |
| **35**| **simulation** | `simulation_executed_sell` | Executes simulated sell | `realized_pnl` | Track exit trading behavior |
| **36**| **analytics** | `analytics_triggered_alert` | Metric breach alert fires| `metric_name`, `severity` | Automated telemetry monitoring |
| **37**| **analytics** | `analytics_opened_drawer` | Opens control tower drawer| `session_user_role` | Track internal dashboard usage |
| **38**| **analytics** | `analytics_filtered_cohort` | Selects cohort filter | `cohort_name` | Monitor cohort analysis use |
| **39**| **analytics** | `analytics_exported_report` | Exports funnel data CSV | `file_format` | Track reporting export usage |
| **40**| **analytics** | `analytics_logged_error` | Client-side error logged | `error_stack` | Track client stability |
| **41**| **performance**| `performance_measured_ttv` | Measures exact TTV ms | `ttv_ms` | Track time-to-value speed |
| **42**| **performance**| `performance_logged_lcp` | Measures page LCP | `lcp_ms` | Monitor mobile web performance |
| **43**| **performance**| `performance_logged_fid` | Measures page FID | `fid_ms` | Monitor tap interaction delay |
| **44**| **performance**| `performance_logged_cls` | Measures layout shift | `cls_score` | Monitor visual layout stability |
| **45**| **system** | `system_initialized_session` | Initializes Web Audio/App | `user_agent` | Track session initialization |

---

## 3. Data Dictionary Specification

Every field in the analytics payload is strictly validated against data types, allowed value ranges, and business definitions:

* `user_id`: `string` (UUID v4 format). Unique user identifier.
* `session_id`: `string` (UUID v4 format). Session token.
* `timestamp`: `string` (ISO 8601 UTC format: `YYYY-MM-DDTHH:mm:ssZ`).
* `platform`: `enum` (`web` / `mobile`). Device platform type.
* `viewport_width`: `integer` (pixels, e.g., 375, 1440). Device width.
* `onboarding_step`: `integer` (1 to 7). Current onboarding step.
* `variant`: `enum` (`A` / `B`). Assigned A/B variant.
* `persona_type`: `string` (Curious Beginner / Aspiring Pro / Career Switcher / Passive Learner).
* `cumulative_xp`: `integer` (0 to 350+). Current user XP balance.
* `time_in_step_ms`: `integer` (milliseconds spent on current step).
