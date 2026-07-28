# User Journey Map: WorkBridge 7-Step Gamified Onboarding

**Scope**: End-to-End Onboarding Experience (Touchpoints 1 to 16)  
**Target User Personas**:  
1. **Curious Beginner** (18–22, Undergrad, minimal finance knowledge, digital native)  
2. **Aspiring Professional** (22–26, MBA/Early Career, moderate knowledge, professional focus)  
3. **Career Switcher** (26–35, Non-finance, upskilling, guided learner)  
4. **Passive Learner** (18–30, General interest, low personal finance experience)  

---

## 1. Emotional & Cognitive Scale Glossary

* **Emotional Valence (SAM Scale / PAD Model)**:
  * `+2.0`: Triumphant / Excited (Peak moment)
  * `+1.0`: Positive / Encouraged
  * `0.0`: Neutral / Processing
  * `-1.0`: Anxious / Confused
  * `-2.0`: Frustrated / Intimidated (Drop-off risk zone)
* **Cognitive Load Rating**:
  * `Low`: Minimal mental effort (single tap / visual selection)
  * `Moderate`: Light processing (reading 1–2 sentences, making a choice)
  * `High`: Heavy mental effort (complex financial terminology, multi-field inputs)

---

## 2. Comprehensive 16-Touchpoint Journey Matrix

| # | Touchpoint Label | Step | User Action | System Response | Emotional Valence | Cognitive Load | Drop-off Risk | UX / Gamification Intervention | Persona Variation | Time (Cumulative) |
|:---:|:---|:---:|:---|:---|:---:|:---:|:---:|:---|:---|:---:|
| **TP-01** | Landing & Sign-up CTA | Step 1 | Clicks "Start Free Learning" | Renders Welcome Screen with 15% pre-filled progress bar | `+0.5` | Low | Low (5%) | **Endowed Progress Effect**: Progress bar starts pre-filled at 15% | All personas see custom hero banner | 0 sec (0:00) |
| **TP-02** | Personal Greeting Input | Step 1 | Enters First Name or Social Auth | Displays personalized greeting: *"Welcome, Alex!"* | `+1.0` | Low | Low (3%) | **Personalization Hook**: Instant name reflection & avatar selection | Student sees casual tone; Pro sees career focus | 15 sec (0:15) |
| **TP-03** | Value Prop 5-Sec Test | Step 1 | Reads 3-bullet value statement | Micro-animates platform essence graphic | `+1.0` | Low | Low (2%) | **5-Second Rule**: Value clear within 5 sec (Zero text paragraphs) | Beginner: "Play & Learn"; Pro: "Master Markets" | 30 sec (0:30) |
| **TP-04** | Goal Selection Card | Step 2 | Taps 1 of 3 visual cards | Card highlights in Gold border; plays subtle haptic tick | `+1.0` | Low | Low (3%) | **Visual Choice Cards**: Replaces drop-down form fields | Beginner: "Save & Grow"; Switcher: "Career Shift" | 45 sec (0:45) |
| **TP-05** | Knowledge Level Slider | Step 2 | Drag slider (Novice → Pro) | Dynamic subtext updates in real time | `+0.5` | Low | Low (4%) | **Interactive Slider**: Replaces jargon quiz | Novice pre-selected by default for Beginners | 60 sec (1:00) |
| **TP-06** | Time Commitment Card | Step 2 | Selects "10 mins/day" | Calculates & displays estimated 30-day XP earnings | `+1.2` | Low | Low (2%) | **Goal Commitment**: Shows immediate potential return on time | Passive Learner defaults to 5 min/day | 75 sec (1:15) |
| **TP-07** | Track Assignment Reveal | Step 2 | Views personalized track summary | Triggers "Track Unlocked" banner animation | `+1.5` | Low | Low (2%) | **Customized Path**: Instantly reinforces user identity | Generates custom curriculum recommendation | 90 sec (1:30) |
| **TP-08** | Guided Trade Prompt | Step 3 | Clicks "Execute First Trade" | Opens scaffolded trading terminal; highlights BUY button | `+1.0` | Moderate | Med (5%) | **Scaffolded First Action**: Tooltip points directly to BUY | Beginner gets AAPL stock; Pro gets Index ETF | 1 min 45 sec (1:45) |
| **TP-09** | Order Confirmation Tap | Step 3 | Taps highlighted "BUY 1 Share" | Instant simulated fill sound + order execution glow | `+1.8` | Low | Low (2%) | **Instant Feedback**: Client order fill < 150ms | Guaranteed positive fill price | 2 min 00 sec (2:00) |
| **TP-10** | Simulated P&L Triumph | Step 3 | Views green +$12.50 profit alert | Confetti particle burst + high-pitched audio chime | **`+2.0` (Peak)** | Low | Low (1%) | **Peak-End Rule (Peak)**: Creates maximum positive emotion | P&L displayed as percentage & dollar gain | 2 min 15 sec (2:15) |
| **TP-11** | First Reward XP Reveal | Step 4 | Watches XP counter fill +50 XP | Coin-flip rotation animation unlocks "First Steps" badge | `+1.8` | Low | Low (2%) | **Skinner Variable Reward**: Dynamic badge flip animation | Awarded Bronze First Steps Badge | 2 min 45 sec (2:45) |
| **TP-12** | Streak Initialization | Step 4 | Taps "Start 1-Day Streak" | Flame icon ignites with flame pulse animation | `+1.5` | Low | Low (3%) | **Loss Aversion Hook**: Frame streak around locking in 50 XP | Shows grace period indicator (24h timer) | 3 min 15 sec (3:15) |
| **TP-13** | Skill Tree Map Explore | Step 5 | Scrolls interactive skill tree | Hovering nodes reveals micro-lesson previews | `+1.2` | Moderate | Low (3%) | **Zeigarnik Effect**: Locked future nodes spark curiosity | Beginner sees Foundations; Pro sees Derivatives | 3 min 45 sec (3:45) |
| **TP-14** | Live Community Counter | Step 6 | Views active learner counter | Pulsing green dot: *"14,280 active learners online"* | `+1.2` | Low | Low (2%) | **Social Proof (Cialdini)**: Real-time community activity | Shows regional peer badges unlocked | 4 min 15 sec (4:15) |
| **TP-15** | Profile Summary Review | Step 7 | Reviews earned XP, badge, track | Displays high-contrast personalized summary card | `+1.5` | Low | Low (2%) | **Progress Recap**: Consolidates achievements | Custom shareable card generated | 4 min 45 sec (4:45) |
| **TP-16** | First Lesson Launch CTA | Step 7 | Taps "Launch First Lesson" | Seamless transition to Module 1 lesson workspace | **`+2.0` (End)** | Low | Low (1%) | **Peak-End Rule (End)**: Smooth handoff into core product | Immediate entry to first micro-lesson | **5 min 00 sec (5:00)** |

---

## 3. Persona Pathway Variations

### Persona 1: Curious Beginner (Alex, 19)
* **P-Focus**: Low anxiety, high engagement with visual gamification and gamified badges.
* **Path Branching**: Receives simplified visual trade in Step 3 (AAPL stock buy) and foundational skill tree in Step 5 focusing on personal finance fundamentals.

### Persona 2: Aspiring Professional (Rohan, 24)
* **P-Focus**: Desires technical depth and career-relevant benchmarking.
* **Path Branching**: In Step 2, selects "Career Advancement". Step 3 trade simulates an Index ETF allocation with technical analysis indicators (RSI/MA). Step 6 emphasizes peer leaderboard ranks.

### Persona 3: Career Switcher (Priya, 29)
* **P-Focus**: Needs structured scaffolding and clear time efficiency.
* **Path Branching**: Step 2 defaults to "15 min/day" guided path. Step 5 highlights structured certification milestones.

### Persona 4: Passive Learner (Siddharth, 22)
* **P-Focus**: Easily overwhelmed; highly susceptible to cognitive fatigue.
* **Path Branching**: Flow features extra micro-affirmations, simplified card inputs, and gentle streak reminder settings.
