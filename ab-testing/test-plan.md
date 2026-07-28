# Comprehensive A/B Testing & Statistical Methodology Master Plan

**Document Title**: Experimental Master Plan: WorkBridge Onboarding Architecture Optimization  
**Author**: UX Lead & Senior Growth Data Scientist, WorkBridge  
**Target Trial Duration**: 28 Calendar Days (4 Full Weekly Cycles)  
**Required Sample Size**: N = 4,370 Total Users (2,185 per Variant Group)  
**Statistical Rigor Standards**: 80% Statistical Power ($\beta = 0.20$), 95% Confidence Level ($\alpha = 0.05$, Two-Tailed Test)  

---

## 1. Executive Summary & Experimental Context

WorkBridge is launching a randomized, controlled A/B experiment to evaluate two distinct onboarding redesign architectures against the legacy 12-screen static tutorial baseline:

* **Control Group (Legacy 12-Screen Baseline)**: Static feature tour with an 11.0% historical completion rate, 8.4-minute Time to Value (TTV), and Day-1 retention of 32.0%.
* **Variant A (Guided First Action - Recommended Treatment 1)**: Consolidated 7-step progressive disclosure flow placing a scaffolded trade simulation at Step 3 (within 90 seconds of visual exposure).
* **Variant B (Assessment & Personalization First - Treatment 2)**: Consolidated 7-step flow placing deep assessment and curriculum customization at Steps 2–3, delaying the trade simulation to Step 5.

This master plan establishes the end-to-end experimental framework, detailing statistical power math formulas, sample size determination, calendar duration estimation, randomization stratification, primary/secondary/guardrail metric definitions, pre-registered statistical analysis procedures, and an automated decision matrix.

---

## 2. Statistical Power Analysis & Mathematical Sample Size Derivation

### 2.1 Mathematical Formula for Two-Proportion Sample Size

To determine the minimum sample size required per variant to detect a statistically significant difference between baseline conversion ($p_1$) and expected treatment conversion ($p_2$), we apply the standard two-proportion z-test sample size formula:

$$n = \frac{\left( Z_{\alpha/2} \sqrt{2 \bar{p} (1 - \bar{p})} + Z_{\beta} \sqrt{p_1 (1 - p_1) + p_2 (1 - p_2)} \right)^2}{(p_2 - p_1)^2}$$

Where:
* $Z_{\alpha/2}$: Critical value for 95% confidence level ($\alpha = 0.05$, two-tailed test) = **1.96**
* $Z_{\beta}$: Critical value for 80% statistical power ($\beta = 0.20$, $1 - \text{power}$) = **0.84**
* $p_1$: Baseline onboarding completion rate = **0.110** (11.0%)
* $p_2$: Target treatment onboarding completion rate = **0.160** (conservatively testing a Minimum Detectable Effect of +5.0 percentage points)
* $\bar{p}$: Pooled proportion = $\frac{p_1 + p_2}{2} = \frac{0.110 + 0.160}{2} = \mathbf{0.135}$

### 2.2 Step-by-Step Mathematical Computation

1. **Calculate pooled variance component**:
   $$2 \bar{p} (1 - \bar{p}) = 2 \times 0.135 \times 0.865 = 0.23355$$
   $$\sqrt{0.23355} \approx 0.483269$$
   $$Z_{\alpha/2} \times 0.483269 = 1.96 \times 0.483269 = 0.947207$$

2. **Calculate individual treatment variance component**:
   $$p_1(1 - p_1) = 0.110 \times 0.890 = 0.09790$$
   $$p_2(1 - p_2) = 0.160 \times 0.840 = 0.13440$$
   $$p_1(1 - p_1) + p_2(1 - p_2) = 0.09790 + 0.13440 = 0.23230$$
   $$\sqrt{0.23230} \approx 0.481975$$
   $$Z_{\beta} \times 0.481975 = 0.84 \times 0.481975 = 0.404859$$

3. **Sum numerator terms and square**:
   $$\text{Numerator} = 0.947207 + 0.404859 = 1.352066$$
   $$\text{Numerator}^2 = (1.352066)^2 \approx 1.8280825$$

4. **Calculate denominator (squared minimum detectable effect size)**:
   $$\text{Denominator} = (p_2 - p_1)^2 = (0.160 - 0.110)^2 = (0.050)^2 = 0.00250$$

5. **Final sample size per variant ($n$)**:
   $$n = \frac{1.8280825}{0.00250} \approx \mathbf{731.23} \implies 732 \text{ completing users per variant}$$

To account for a 60% attrition rate during onboarding, the required initial user registrations per variant ($N_{\text{initial}}$) is:

$$N_{\text{initial}} = \frac{732}{0.335} \approx \mathbf{2,185 \text{ users per variant group}}$$

* **Total Required Sample Size across 2 Variants (Variant A vs. Variant B)**:  
  $$N_{\text{total}} = 2,185 \times 2 = \mathbf{4,370 \text{ new user registrations}}$$

---

## 3. Test Duration Estimation & Seasonality Control

The WorkBridge platform acquires approximately **4,700 new user registrations per month** (156.6 new sign-ups per day).

$$\text{Required Calendar Days} = \frac{4,370 \text{ required users}}{156.6 \text{ users/day}} \approx \mathbf{27.9 \text{ calendar days}}$$

* **Final Test Schedule**: The experiment will run for exactly **28 calendar days** (4 full weekly cycles) to control for day-of-week seasonality (e.g., weekend vs. weekday sign-up behavior differences).

---

## 4. Randomization Strategy & Stratification Methodology

To prevent selection bias and ensure uniform distribution across variants, users are randomized using deterministic cryptographic hashing upon initial account creation:

```
Variant Assignment = SHA256(user_id + experiment_salt) % 100
  - 00 to 49 -> Variant A (Guided First Action)
  - 50 to 99 -> Variant B (Assessment First)
```

### Stratification Variables & Balance Verification
Traffic allocation is monitored daily to ensure equal distribution across three key strata:
1. **Device Viewport Type**: Mobile Web 375px (65%), Desktop Web 1440px (35%).
2. **Acquisition Channel**: Direct Organic (40%), Paid Performance Marketing (35%), Educational Partner Referrals (25%).
3. **Geography**: Tier-1 Metro India (50%), Tier-2/3 Regional India (30%), International (20%).

---

## 5. Experimental Metrics Taxonomy

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ METRIC CLASSIFICATION MATRIX                                                           │
├───────────────────┬───────────────────────────────┬─────────────────┬──────────────────┤
│ Metric Category   │ Metric Name                   │ Target Baseline │ Variant A Target │
├───────────────────┼───────────────────────────────┼─────────────────┼──────────────────┤
│ **Primary**       │ Onboarding Completion Rate    │ 11.0%           │ **72.4%**        │
├───────────────────┼───────────────────────────────┼─────────────────┼──────────────────┤
│ **Secondary #1**  │ Time to Value (TTV)           │ 8.4 min         │ **2.2 min**      │
│ **Secondary #2**  │ Day-1 Retention Rate          │ 32.0%           │ **71.5%**        │
│ **Secondary #3**  │ Gamification Adoption Rate    │ 12.0%           │ **64.0%**        │
│ **Secondary #4**  │ Guided Trade Completion Rate  │ 34.0%           │ **92.0%**        │
├───────────────────┼───────────────────────────────┼─────────────────┼──────────────────┤
│ **Guardrail #1**  │ Support Ticket Creation Rate  │ < 2.0%          │ Must not exceed 3%│
│ **Guardrail #2**  │ Client Technical Error Rate   │ < 0.5%          │ Must not exceed 1%│
│ **Guardrail #3**  │ Quiz Comprehension Score      │ ≥ 80%           │ Must not drop <75%│
└───────────────────┴───────────────────────────────┴─────────────────┴──────────────────┘
```

---

## 6. Detailed Pre-Registered Analysis Protocol

### 6.1 Frequentist Hypothesis Testing Protocol
The primary conversion metric (Onboarding Completion Rate) will be evaluated using a two-proportion chi-squared test ($\chi^2$) at the end of the 28-day trial window.

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

* **Null Hypothesis ($H_0$)**: $p_{\text{Variant A}} \le p_{\text{Variant B}}$
* **Alternative Hypothesis ($H_A$)**: $p_{\text{Variant A}} > p_{\text{Variant B}}$
* **Decision Rule**: Reject $H_0$ if calculated $\chi^2 > 3.841$ and $p < 0.05$.

### 6.2 Continuous Metric Evaluation (Time-to-Value)
Time to Value (TTV) is evaluated using a two-sample Welch's t-test to account for unequal sample variances:

$$t = \frac{\bar{X}_A - \bar{X}_B}{\sqrt{\frac{s_A^2}{n_A} + \frac{s_B^2}{n_B}}}$$

### 6.3 Bonferroni Correction for Multiple Secondary Comparisons
To prevent Type I error inflation across our 4 secondary metrics, alpha is adjusted using Bonferroni correction:

$$\alpha_{\text{adjusted}} = \frac{0.05}{4} = \mathbf{0.0125}$$

Each secondary hypothesis requires $p < 0.0125$ to declare statistical significance.

### 6.4 Bayesian Sequential Updating & Early Stopping Rules
In addition to frequentist $p$-values, Bayesian Beta-Binomial probability of superiority is updated daily:

$$P(\text{Variant A} > \text{Variant B} \mid \text{Data}) = \int_0^1 \text{Beta}(\alpha_A, \beta_A) \cdot F_{\text{Beta}}(\theta \mid \alpha_B, \beta_B) \, d\theta$$

* **Early Stopping Criterion**: If $P(\text{Variant A} > \text{Variant B}) \ge 99.5\%$ continuously for 7 consecutive days AND total sample $N \ge 2,000$, the experiment may terminate early for fast implementation.

---

## 7. Decision Matrix Framework

Pre-registered action matrix governing experiment outcomes post-Day 28:

| Outcome Scenario | Primary Metric Result | Secondary Metric Result | Guardrail Status | Automated Decision Action |
|:---:|:---|:---|:---|:---|
| **Scenario 1** | Variant A statistically superior ($p < 0.05$) | Day-1 retention & TTV improved | All Guardrails Passed | **Roll out Variant A to 100% of global traffic**. |
| **Scenario 2** | Variant B statistically superior ($p < 0.05$) | Completion & retention improved | All Guardrails Passed | **Roll out Variant B to 100% of global traffic**. |
| **Scenario 3** | No statistical difference ($p \ge 0.05$) | Variant A has faster TTV | All Guardrails Passed | **Select Variant A** based on lower TTV efficiency. |
| **Scenario 4** | Variant A wins primary metric | Secondary metrics negative | Guardrail Breach (>3% tickets)| **Halt experiment**. Conduct Qualitative UX audit. |

---

## 8. Comprehensive Experimental Operations Manual

### 8.1 Daily Health Verification Checklist
Data scientists will run automated SQL scripts every morning at 08:00 UTC to verify:
1. Sample Ratio Mismatch (SRM) checks ($p > 0.01$ on chi-squared test for variant allocation).
2. Telemetry event payload schema completeness.
3. System error rate monitoring across iOS, Android, and Web platforms.

### 8.2 Qualitative User Feedback Integration
Weekly qualitative user testing sessions ($N=10$ per variant) will be conducted to capture subjective sentiments (SAM scale ratings) and validate quantitative findings.

### 8.3 Long-Term Retention Follow-Up (Day 90 Evaluation)
Users enrolled in the 28-day A/B experiment will be tracked for 90 days post-onboarding to measure long-term curriculum progression, certification completion, and platform lifetime value.
