/**
 * WorkBridge — Gamified Onboarding Interactive Engine
 * Controls state machine, step rendering, XP economy, badge unlocks, and confetti particles.
 */

(function() {
  // State Machine
  const state = {
    currentStep: 1,
    variant: 'A',
    viewMode: 'mobile',
    userName: 'Alex',
    selectedGoal: 'Wealth Accumulation',
    selectedExperience: 'Novice Trader',
    dailyTime: '10 mins/day',
    xp: 0,
    tradeExecuted: false,
    streakStarted: false
  };

  // DOM Elements
  const body = document.body;
  const deviceFrame = document.getElementById('device-frame');
  const stepIndicator = document.getElementById('step-indicator');
  const progressBar = document.getElementById('progress-bar');
  const headerXpVal = document.getElementById('header-xp-val');
  const stepWorkspace = document.getElementById('step-workspace');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const variantSelect = document.getElementById('variant-select');
  const btnViewMobile = document.getElementById('btn-view-mobile');
  const btnViewDesktop = document.getElementById('btn-view-desktop');
  const btnResetDemo = document.getElementById('btn-reset-demo');
  const badgeModal = document.getElementById('badge-modal');
  const btnDismissBadge = document.getElementById('btn-dismiss-badge');

  // Step Data Configurations for Variant A and Variant B
  const stepsVariantA = [
    { title: "Master Financial Markets. Zero Risk.", subtitle: "Learn equity trading, portfolio management, and derivatives through hands-on simulations." },
    { title: "Tailor Your Learning Path", subtitle: "Select your primary goal and financial knowledge level to customize your curriculum." },
    { title: "Execute Your First Simulated Trade", subtitle: "Tap BUY to execute 1 share of AAPL stock in our real-time scaffolded simulation." },
    { title: "First Reward Unlocked!", subtitle: "You completed your first trade and earned your first XP and achievement badge." },
    { title: "Your Personalized Curriculum Map", subtitle: "Explore your interactive skill tree. Module 1 is unlocked and ready for launch." },
    { title: "Learn Alongside 14,000+ Peers", subtitle: "Join active study groups, compete on leaderboards, and view live achievement feeds." },
    { title: "Your Profile is Ready for Launch!", subtitle: "Review your initial progress and jump into your first 3-minute micro-lesson." }
  ];

  // Initialize Event Listeners
  function init() {
    variantSelect.addEventListener('change', (e) => {
      state.variant = e.target.value;
      render();
    });

    btnViewMobile.addEventListener('click', () => setViewMode('mobile'));
    btnViewDesktop.addEventListener('click', () => setViewMode('desktop'));
    btnResetDemo.addEventListener('click', resetDemo);

    btnPrev.addEventListener('click', () => {
      if (state.currentStep > 1) {
        state.currentStep--;
        render();
      }
    });

    btnNext.addEventListener('click', () => {
      if (state.currentStep < 7) {
        state.currentStep++;
        render();
      } else {
        alert("🎉 Onboarding Completed! In full platform, launching Module 1 micro-lesson.");
      }
    });

    btnDismissBadge.addEventListener('click', () => {
      badgeModal.style.display = 'none';
    });

    render();
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    if (mode === 'mobile') {
      body.className = 'viewport-mobile';
      btnViewMobile.classList.add('active');
      btnViewDesktop.classList.remove('active');
    } else {
      body.className = 'viewport-desktop';
      btnViewDesktop.classList.add('active');
      btnViewMobile.classList.remove('active');
    }
  }

  function resetDemo() {
    state.currentStep = 1;
    state.xp = 0;
    state.tradeExecuted = false;
    state.streakStarted = false;
    headerXpVal.textContent = "0 XP";
    render();
  }

  // Render Step Workspace Content
  function render() {
    const config = stepsVariantA[state.currentStep - 1];
    
    // Update Header Progress Bar
    const progressPct = Math.round((state.currentStep / 7) * 100);
    progressBar.style.width = `${progressPct}%`;
    stepIndicator.textContent = `Step ${state.currentStep} of 7 (${state.variant === 'A' ? 'Guided Action' : 'Assessment First'})`;
    headerXpVal.textContent = `${state.xp} XP`;

    // Footer Buttons State
    btnPrev.style.display = state.currentStep > 1 ? 'block' : 'none';
    btnNext.textContent = state.currentStep === 7 ? "Launch First Lesson (3m) 🚀" : "Continue →";

    // Workspace Injection
    stepWorkspace.innerHTML = `
      <h1 class="step-title">${config.title}</h1>
      <p class="step-subtitle">${config.subtitle}</p>
      <div id="step-dynamic-content"></div>
    `;

    const container = document.getElementById('step-dynamic-content');

    // Dynamic Content per Step
    switch(state.currentStep) {
      case 1:
        container.innerHTML = `
          <div class="form-group">
            <label class="form-label">What should we call you?</label>
            <input type="text" id="input-name" class="text-input" value="${state.userName}">
          </div>
          <div style="background: #1E293B; border-radius: 12px; padding: 16px; margin-top: 16px; border: 1px solid #334155;">
            <div style="font-weight: 700; color: #F5A623; margin-bottom: 8px;">⚡ Why Learn With WorkBridge?</div>
            <ul style="font-size: 13px; color: #94A3B8; padding-left: 20px; line-height: 1.6;">
              <li>Scaffolded real-time market trading simulator</li>
              <li>Bite-sized 3-minute lessons & XP achievement rewards</li>
              <li>Join 14,000+ peers in active study groups</li>
            </ul>
          </div>
        `;
        document.getElementById('input-name').addEventListener('input', (e) => state.userName = e.target.value);
        break;

      case 2:
        container.innerHTML = `
          <div class="form-group">
            <label class="form-label">What is your primary financial goal?</label>
            <div class="cards-grid">
              <div class="choice-card ${state.selectedGoal === 'Wealth Accumulation' ? 'selected' : ''}" data-goal="Wealth Accumulation">
                <span class="choice-card-icon">📈</span>
                <span class="choice-card-text">Wealth & Investing</span>
              </div>
              <div class="choice-card ${state.selectedGoal === 'Career Advancement' ? 'selected' : ''}" data-goal="Career Advancement">
                <span class="choice-card-icon">💼</span>
                <span class="choice-card-text">Career Shift to Finance</span>
              </div>
              <div class="choice-card ${state.selectedGoal === 'Financial Literacy' ? 'selected' : ''}" data-goal="Financial Literacy">
                <span class="choice-card-icon">🎓</span>
                <span class="choice-card-text">General Literacy</span>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('.choice-card').forEach(card => {
          card.addEventListener('click', () => {
            state.selectedGoal = card.getAttribute('data-goal');
            render();
          });
        });
        break;

      case 3:
        container.innerHTML = `
          <div class="terminal-card">
            <div class="stock-header">
              <div>
                <div class="stock-symbol">AAPL — Apple Inc.</div>
                <div style="font-size: 12px; color: #94A3B8;">Simulated Market Exchange</div>
              </div>
              <div class="stock-price">$185.50 <span style="font-size: 12px; color: #27AE60;">▲ +2.4%</span></div>
            </div>
            
            <svg class="mini-chart" viewBox="0 0 300 80">
              <path d="M0,60 Q50,40 100,50 T200,30 T300,10" fill="none" stroke="#27AE60" stroke-width="3"/>
            </svg>

            <div class="order-btn-wrapper">
              ${!state.tradeExecuted ? '<div class="guided-tooltip">👇 Tap BUY 1 Share</div>' : ''}
              <button id="btn-trade-buy" class="btn-primary" style="background-color: #27AE60; width: 100%;">
                ${state.tradeExecuted ? '✅ Order Executed (+12.50 P&L)' : 'BUY 1 Share ($185.50)'}
              </button>
            </div>
          </div>
        `;
        document.getElementById('btn-trade-buy').addEventListener('click', executeSimulatedTrade);
        break;

      case 4:
        container.innerHTML = `
          <div style="text-align: center; padding: 24px 0;">
            <div style="font-size: 54px; margin-bottom: 12px;">🏆</div>
            <h2 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">XP & Badge Reward Summary</h2>
            <p style="font-size: 14px; color: #94A3B8; margin-bottom: 24px;">Your first trade unlocked 50 XP and initialized your 1-day streak.</p>
            
            <div style="background: rgba(245, 166, 35, 0.15); border: 1px solid #F5A623; border-radius: 16px; padding: 16px; display: inline-block;">
              <div style="font-size: 28px; font-weight: 700; color: #F5A623;">+50 XP EARNED</div>
              <div style="font-size: 12px; color: #F8FAFC; margin-top: 4px;">Badge: First Steps (Bronze Tier)</div>
            </div>
          </div>
        `;
        break;

      case 5:
        container.innerHTML = `
          <div style="background: #1E293B; border-radius: 16px; padding: 20px; border: 1px solid #334155;">
            <div style="font-weight: 700; margin-bottom: 16px;">Curriculum Progression Tree</div>
            
            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div style="background: rgba(39, 174, 96, 0.15); border: 1px solid #27AE60; padding: 12px 16px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 700; color: #27AE60;">Module 1: Market Foundations</div>
                  <div style="font-size: 12px; color: #94A3B8;">3 min • Unlocked</div>
                </div>
                <span style="font-size: 18px;">🔓</span>
              </div>

              <div style="background: #0F172A; border: 1px solid #334155; padding: 12px 16px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; opacity: 0.6;">
                <div>
                  <div style="font-weight: 600;">Module 2: Order Types & Execution</div>
                  <div style="font-size: 12px; color: #94A3B8;">5 min • Requires 100 XP</div>
                </div>
                <span style="font-size: 18px;">🔒</span>
              </div>
            </div>
          </div>
        `;
        break;

      case 6:
        container.innerHTML = `
          <div style="background: #1E293B; border-radius: 16px; padding: 20px; border: 1px solid #334155;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
              <span style="width: 10px; height: 10px; background: #27AE60; border-radius: 50%; display: inline-block;"></span>
              <span style="font-weight: 700; font-size: 14px;">14,280 Active Learners Online</span>
            </div>
            
            <div style="font-size: 13px; color: #94A3B8; margin-bottom: 16px;">Recent Peer Accomplishments:</div>
            
            <div style="display: flex; flex-direction: column; gap: 10px; font-size: 13px;">
              <div style="background: #0F172A; padding: 10px; border-radius: 8px;">🎉 <strong>Rohan M.</strong> unlocked <em>Options Novice</em> (2m ago)</div>
              <div style="background: #0F172A; padding: 10px; border-radius: 8px;">🔥 <strong>Priya S.</strong> hit a 7-Day Learning Streak!</div>
            </div>
          </div>
        `;
        break;

      case 7:
        container.innerHTML = `
          <div style="background: linear-gradient(135deg, #1E293B, #0F172A); border: 2px solid #F5A623; border-radius: 20px; padding: 24px; text-align: center;">
            <div style="font-size: 40px; margin-bottom: 8px;">🚀</div>
            <h2 style="font-size: 20px; font-weight: 700;">Ready for Launch, ${state.userName}!</h2>
            <div style="margin: 16px 0; font-size: 14px; color: #94A3B8;">
              <div>Assigned Track: <strong>${state.selectedGoal}</strong></div>
              <div>Starting XP: <strong style="color: #F5A623;">${state.xp} XP</strong></div>
              <div>Earned Badge: <strong>First Steps (Bronze)</strong></div>
            </div>
          </div>
        `;
        break;
    }
  }

  // Simulated Stock Execution & Celebration Trigger
  function executeSimulatedTrade() {
    if (state.tradeExecuted) return;
    state.tradeExecuted = true;
    state.xp += 50;

    // Trigger celebration modal & confetti
    badgeModal.style.display = 'flex';
    fireConfetti();
    render();
  }

  // Simple Confetti Animation Helper
  function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const particles = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 3,
        color: ['#F5A623', '#27AE60', '#2E75B6', '#FFFFFF'][Math.floor(Math.random() * 4)],
        size: Math.random() * 6 + 4
      });
    }

    let frames = 0;
    function anim() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // gravity
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      frames++;
      if (frames < 60) requestAnimationFrame(anim);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    anim();
  }

  // Start app on DOMReady
  document.addEventListener('DOMContentLoaded', init);
})();
