# Risk Register & Mitigation Strategy: WorkBridge Onboarding Redesign

**Project**: WorkBridge Gamified Onboarding UX Assessment  
**Document Owner**: UX Lead & Product Operations  

---

## Executive Summary

Risk management is integral to maintaining project velocity and system integrity. This register identifies six critical risks across Operational, Behavioral, Technical, Regulatory, Performance, and Gamification domains. Each risk is evaluated for Probability (1–5), Impact (1–5), Risk Score (P × I), and detailed mitigation protocols.

---

## Risk Matrix Summary

| ID | Risk Category | Risk Description | Prob (P) | Impact (I) | Risk Score | Mitigation Strategy | Owner |
|:---:|:---|:---|:---:|:---:|:---:|:---|:---|
| **R-01** | Gamification | **XP Inflation & Economy Devaluation**: Users exploit micro-actions to hoard XP rapidly, destabilizing progression. | 3 | 4 | **12 (High)** | Implement strict daily/weekly XP caps per category; separate onboarding XP from recurring platform XP. | Product Lead |
| **R-02** | Regulatory | **SEBI / DPDP Act Non-Compliance**: Micro-assessment profiling perceived as financial advice or unauthorized data gathering. | 2 | 5 | **10 (High)** | Add clear disclaimers ("Educational Simulation Only"); ensure strict opt-in consent and DPDP data encryption. | Legal & Compliance |
| **R-03** | Technical | **Simulation Engine Latency**: Market data WebSocket delay in Step 3 causes trade execution timeout (>1000ms). | 3 | 4 | **12 (High)** | Use deterministic local mock execution for Step 3 onboarding trade; decouple from live market feed. | Lead Engineer |
| **R-04** | Behavioral | **Gamification Alienation**: Serious professional persona (Aspiring Pro) finds badges/micro-animations gimmicky. | 3 | 3 | **9 (Med)** | Provide a "Minimalist / Professional UI Mode" toggle in Step 2 personalization; adapt tone per persona. | UX Designer |
| **R-05** | Performance | **Mobile LCP / Asset Heavy Overhead**: Lottie animations and SVG badge libraries degrade mobile initial render. | 4 | 3 | **12 (High)** | Lazy-load celebration assets; inline critical CSS; enforce 50KB asset budget for Step 1. | Frontend Lead |
| **R-06** | Operational | **A/B Test Metric Contamination**: User switching devices during onboarding gets assigned different variants. | 2 | 4 | **8 (Med)** | Bind variant assignment to `user_id` at account creation instead of browser cookie `session_id`. | Data Engineer |

---

## Detailed Risk Protocols

### R-01: XP Inflation & Economy Balance Protocol
* **Risk Breakdown**: If onboarding awards excessive XP, users unlock advanced learning tracks without building prerequisite skills, leading to downstream abandonment at Day 7.
* **Mitigation Protocol**:
  1. Onboarding total XP is strictly capped at **350 XP** (reaching Level 2: "Novice Trader").
  2. Action caps enforce single-award rules (e.g., Step 3 Guided Trade = 100 XP once only).
  3. Weekly economy balance audits monitor XP velocity across cohorts.

### R-02: SEBI & DPDP Act Data Compliance Protocol
* **Risk Breakdown**: Under the Digital Personal Data Protection (DPDP) Act 2023 (India) and SEBI investor education guidelines, collecting user financial goals requires transparent data processing notices.
* **Mitigation Protocol**:
  1. Step 2 Micro-Assessment includes explicit subtext: *"Your responses are used solely to personalize your educational pathway. WorkBridge does not provide investment advice."*
  2. Data fields are encrypted at rest with AES-256 and stored in compliant regional data centers.

### R-03: Simulation Execution Latency Safeguard
* **Risk Breakdown**: A 2-second delay in order filling during Step 3 ruins the "instant value" moment, driving Bouncers to exit.
* **Mitigation Protocol**:
  1. Step 3 utilizes a client-side simulated trade execution sandbox.
  2. Order execution is guaranteed within 150ms with synthetic price fluctuation visuals.
