# Pre-Registered Statistical Analysis Specification

**Document Target**: Growth Analytics & Data Engineering Teams  
**Statistical Framework**: Frequentist Significance Testing & Bayesian Beta-Binomial Updating  

---

## 1. Statistical Testing Procedures & Mathematical Formulas

### 1.1 Primary Metric: Two-Proportion Chi-Squared Test ($\chi^2$)
For evaluating Onboarding Completion Rate difference between Variant A ($p_A$) and Variant B ($p_B$):

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

* **Significance Level**: $\alpha = 0.05$ (Two-tailed test)
* **Degrees of Freedom**: $df = (2 - 1) \times (2 - 1) = 1$
* **Critical Decision Value**: $\chi^2_{\text{critical}} = 3.841$

If calculated $\chi^2 > 3.841$ (and $p$-value $< 0.05$), the null hypothesis $H_0$ is rejected in favor of the winning variant.

### 1.2 Secondary Metric: Independent Two-Sample Welch's t-Test for Time to Value (TTV)
Evaluating mean TTV ($\mu_A$ vs. $\mu_B$) accounting for unequal variance:

$$t = \frac{\bar{X}_A - \bar{X}_B}{\sqrt{\frac{s_A^2}{n_A} + \frac{s_B^2}{n_B}}}$$

---

## 2. Multiple Comparison Corrections & Bayesian Analysis

### 2.1 Bonferroni Correction for Secondary Metrics
To prevent Type I error inflation across our 4 secondary hypotheses, the family-wise error rate is adjusted:

$$\alpha_{\text{adjusted}} = \frac{\alpha}{k} = \frac{0.05}{4} = \mathbf{0.0125}$$

Each secondary hypothesis requires $p < 0.0125$ to declare statistical significance.

### 2.2 Bayesian Probability of Superiority
In addition to frequentist $p$-values, Bayesian Beta-Binomial updating is calculated daily:

$$P(\text{Variant A} > \text{Variant B} \mid \text{Data}) = \int_0^1 \text{Beta}(\alpha_A, \beta_A) \cdot F_{\text{Beta}}(\theta \mid \alpha_B, \beta_B) \, d\theta$$

If $P(\text{Variant A} > \text{Variant B}) \ge 99.0\%$, the experiment may terminate early for decision velocity.
