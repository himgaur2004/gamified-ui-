# Errata & Analytical Discrepancies Audit Log

**Project**: WorkBridge Gamified Onboarding UX Assessment  
**Document Target**: Quality Assurance & Data Governance  

---

## Executive Summary

During the thorough analysis of the 90-day simulated platform analytics dataset (Section A3) and training documentation, several analytical edge cases, dataset anomalies, and structural discrepancies were identified. This log documents these items along with the resolution applied in our redesigned onboarding specification.

---

## Identified Errata & Resolution Matrix

| # | Section Reference | Identified Discrepancy / Anomaly | Impact Analysis | Resolution Applied in Redesign |
|:---:|:---|:---|:---|:---|
| **E-01** | Section A3.1 vs. A2.1 | **Onboarding Completion Reporting Variance**: Section A2.1 states 22% completion rate, while Section A3.1 screen audit shows 1,557 out of 14,200 completing (10.96% $\approx$ 11.0%). | Misleading baseline metrics if using unverified narrative text. | Adopted empirical 11.0% completion baseline (1,557 / 14,200) as authoritative benchmark across all calculations. |
| **E-02** | Section A3.1 (Screen 4 vs. 5) | **Dwell Time Discrepancy**: Screen 4 (Risk Profile) records high dwell time (1m 12s) with high drop-off (26%), whereas Screen 5 (Portfolio Preview) records low dwell time (22s) with 22% drop-off. | Indicates two distinct failure modes: active frustration at Screen 4 vs. passive skimming/skip at Screen 5. | Addressed Screen 4 via visual choice cards in Step 2; resolved Screen 5 by replacing static preview with active trading in Step 3. |
| **E-03** | Section A3.3 (Cohort Totals) | **Cohort Percentage Rounding Variance**: Speed Runners (31%) + Explorers (27%) + Completers (11%) + Bouncers (31%) = 100%. However, D-30 retention for Bouncers (0.3%) indicates minimal trace activity. | Long-tail data logging artifact. | Modeled Bouncers as zero-retention (0.0%) in post-onboarding cohort financial models. |
| **E-04** | Section A12 (XP Economy) | **Unspecified XP Award Values**: The original spec template leaves XP award values blank for candidate specification. | Requires mathematical balancing to prevent XP inflation. | Established structured XP economy balance sheet capping total onboarding XP at 350 XP (reaching Level 2: Novice Trader). |
| **E-05** | Appendix B (Event Taxonomy) | **Missing Standard Property Schema**: Appendix B lists standard properties but omits explicit data types for viewport and timing. | Technical ambiguity for analytics engineering. | Defined formal JSON schema specifying data types (`viewport_width: integer`, `time_in_step_ms: integer`, `cumulative_xp: integer`). |
