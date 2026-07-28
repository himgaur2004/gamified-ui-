# Motion Design & Interaction Specification: WorkBridge

**Scope**: Micro-interactions, Transitions, Easing Curves & Motion Choreography  
**Standard**: WCAG 2.3.3 Reduced Motion Standards  

---

## 1. Animation Category Classification & Timing Matrix

| Category | Purpose | Easing Curve | Duration Range | Example Application |
|:---|:---|:---|:---:|:---|
| **Feedback** | Confirm user action registered | `cubic-bezier(0.0, 0.0, 0.2, 1)` (Linear Out) | 100–300ms | Button tap ripple, input checkmark tick |
| **Orientation** | Establish spatial position in flow | `cubic-bezier(0.4, 0.0, 0.2, 1)` (Standard Ease-InOut) | 250–500ms | Step screen slide transitions, progress bar fill |
| **Attention Direction**| Draw eye to key interactive focal point | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` (Spring Bounce) | 300–800ms | Pulsing BUY button tooltip in Step 3 |
| **Emotional Reinforcement**| Create dopamine-driven celebration moments | `cubic-bezier(0.34, 1.56, 0.64, 1)` (Elastic Over-shoot) | 600–1500ms | Badge coin-flip unlock, confetti particle burst |

---

## 2. Step-by-Step Micro-Interaction Choreography

### Step 3: Guided Trade Execution Choreography
1. **0ms**: User taps highlighted "BUY 1 Share" button. Button depresses (`scale(0.96)`) with 100ms haptic feedback tick.
2. **150ms**: Order status updates to `FILLED` in bright success green (`#27AE60`).
3. **250ms**: Full-screen celebration overlay fades in (`opacity: 0 -> 1` over 200ms).
4. **400ms**: 40 canvas confetti particles burst outward from center origin with gravity physics (`duration: 1200ms`).
5. **600ms**: Floating green P&L pill `+$12.50 (+6.7%)` scales up with spring bounce (`transform: scale(0 -> 1.1 -> 1.0)` over 400ms).

### Step 4: XP Increment & Badge Unlock Choreography
1. **0ms**: XP Header Counter background pulses gold (`box-shadow: 0 0 20px #F5A623`).
2. **100ms–800ms**: Numerical value ticks smoothly from `0` to `50 XP` (+1 XP per 14ms).
3. **850ms**: Badge Modal drops down from top of viewport (`translateY(-100% -> 0)` over 350ms).
4. **1200ms**: "First Steps" bronze medal rotates 360° along Y-axis (`transform: rotateY(360deg)` over 600ms) with glowing particle trail.

---

## 3. Accessibility & Motion Preference (WCAG 2.3.3)

All CSS animations and JavaScript motion engines enforce `prefers-reduced-motion` to support users with vestibular sensitivity:

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .confetti-canvas {
    display: none !important;
  }
}
```
