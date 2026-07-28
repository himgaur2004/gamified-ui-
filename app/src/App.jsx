import React, { useState } from 'react';
import GlobalToolbar from './components/GlobalToolbar';
import HeaderNav from './components/HeaderNav';
import Step1Welcome from './components/Step1Welcome';
import Step2Assessment from './components/Step2Assessment';
import Step3GuidedTrade from './components/Step3GuidedTrade';
import Step4Gamification from './components/Step4Gamification';
import Step5SkillTree from './components/Step5SkillTree';
import Step6SocialProof from './components/Step6SocialProof';
import Step7CommitmentLaunch from './components/Step7CommitmentLaunch';
import MetricsDashboardDrawer from './components/MetricsDashboardDrawer';
import { sounds } from './utils/SoundEngine';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function App() {
  // App State
  const [currentStep, setCurrentStep] = useState(1);
  const [variant, setVariant] = useState('A'); // 'A' | 'B'
  const [viewMode, setViewMode] = useState('mobile'); // 'mobile' | 'desktop'
  const [isMuted, setIsMuted] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // User & Onboarding State
  const [userName, setUserName] = useState('Alex');
  const [selectedAvatar, setSelectedAvatar] = useState('🚀');
  const [selectedGoal, setSelectedGoal] = useState('Wealth Accumulation');
  const [experienceLevel, setExperienceLevel] = useState(0); // 0=Novice, 1=Inter, 2=Adv
  const [dailyTime, setDailyTime] = useState('10 mins/day');

  // Gamification State
  const [xp, setXp] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [streakStarted, setStreakStarted] = useState(false);
  const [tradeExecuted, setTradeExecuted] = useState(false);

  const totalSteps = 7;

  // Reset Demo
  const handleReset = () => {
    sounds.playTap();
    setCurrentStep(1);
    setXp(0);
    setStreakCount(0);
    setStreakStarted(false);
    setTradeExecuted(false);
  };

  const handleNextStep = () => {
    sounds.playTap();
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      sounds.playBadgeUnlock();
      alert(`🎉 Congratulations ${userName}! Onboarding complete. Launching Module 1: Market Foundations micro-lesson.`);
    }
  };

  const handlePrevStep = () => {
    sounds.playTap();
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  // Render Step Workspace Content according to Step and Variant
  const renderStepContent = () => {
    // Strategic Variant B sequence shifts:
    // Variant B places Assessment at Step 2, Social Proof at Step 4, Guided Trade at Step 5.
    if (variant === 'B') {
      switch (currentStep) {
        case 1:
          return <Step1Welcome userName={userName} setUserName={setUserName} selectedAvatar={selectedAvatar} setSelectedAvatar={setSelectedAvatar} />;
        case 2:
          return <Step2Assessment selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} experienceLevel={experienceLevel} setExperienceLevel={setExperienceLevel} dailyTime={dailyTime} setDailyTime={setDailyTime} />;
        case 3:
          return <Step5SkillTree selectedGoal={selectedGoal} />;
        case 4:
          return <Step6SocialProof />;
        case 5:
          return <Step3GuidedTrade tradeExecuted={tradeExecuted} setTradeExecuted={setTradeExecuted} setXp={setXp} />;
        case 6:
          return <Step4Gamification streakCount={streakCount} setStreakCount={setStreakCount} streakStarted={streakStarted} setStreakStarted={setStreakStarted} />;
        case 7:
          return <Step7CommitmentLaunch userName={userName} selectedAvatar={selectedAvatar} selectedGoal={selectedGoal} xp={xp} streakCount={streakCount} dailyTime={dailyTime} />;
        default:
          return null;
      }
    }

    // Default Variant A (Guided First Action Strategy)
    switch (currentStep) {
      case 1:
        return <Step1Welcome userName={userName} setUserName={setUserName} selectedAvatar={selectedAvatar} setSelectedAvatar={setSelectedAvatar} />;
      case 2:
        return <Step2Assessment selectedGoal={selectedGoal} setSelectedGoal={setSelectedGoal} experienceLevel={experienceLevel} setExperienceLevel={setExperienceLevel} dailyTime={dailyTime} setDailyTime={setDailyTime} />;
      case 3:
        return <Step3GuidedTrade tradeExecuted={tradeExecuted} setTradeExecuted={setTradeExecuted} setXp={setXp} />;
      case 4:
        return <Step4Gamification streakCount={streakCount} setStreakCount={setStreakCount} streakStarted={streakStarted} setStreakStarted={setStreakStarted} />;
      case 5:
        return <Step5SkillTree selectedGoal={selectedGoal} />;
      case 6:
        return <Step6SocialProof />;
      case 7:
        return <Step7CommitmentLaunch userName={userName} selectedAvatar={selectedAvatar} selectedGoal={selectedGoal} xp={xp} streakCount={streakCount} dailyTime={dailyTime} />;
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0F172A' }}>
      
      {/* Top Global Toolbar */}
      <GlobalToolbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        variant={variant}
        setVariant={setVariant}
        onReset={handleReset}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        onToggleDashboard={() => setIsDashboardOpen(!isDashboardOpen)}
      />

      {/* Main Canvas Area */}
      <main style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '32px 16px' }}>
        
        {/* Device Frame */}
        <div
          style={{
            width: viewMode === 'mobile' ? '380px' : '1100px',
            minHeight: viewMode === 'mobile' ? '740px' : '680px',
            backgroundColor: '#0F172A',
            borderRadius: viewMode === 'mobile' ? '36px' : '16px',
            border: viewMode === 'mobile' ? '10px solid #334155' : '2px solid #334155',
            boxShadow: viewMode === 'mobile' ? '0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(46,117,182,0.25)' : '0 20px 50px rgba(0,0,0,0.8)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative'
          }}
        >
          {/* Header Navigation & Progress */}
          <HeaderNav
            currentStep={currentStep}
            totalSteps={totalSteps}
            xp={xp}
            streakCount={streakCount}
            variant={variant}
          />

          {/* Dynamic Workspace Container */}
          <div style={{ flex: 1, padding: viewMode === 'mobile' ? '20px' : '32px 48px', overflowY: 'auto' }}>
            {renderStepContent()}
          </div>

          {/* Footer Action Bar */}
          <footer style={{
            backgroundColor: '#1E293B',
            borderTop: '1px solid #334155',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px'
          }}>
            {currentStep > 1 ? (
              <button
                onClick={handlePrevStep}
                style={{
                  backgroundColor: '#334155',
                  color: '#F8FAFC',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <ChevronLeft size={16} /> Back
              </button>
            ) : <div />}

            <button
              onClick={handleNextStep}
              style={{
                flex: viewMode === 'mobile' ? 1 : 'none',
                minWidth: '200px',
                backgroundColor: '#2E75B6',
                color: '#fff',
                border: 'none',
                padding: '14px 24px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 15px rgba(46,117,182,0.4)',
                transition: 'all 0.2s ease'
              }}
            >
              {currentStep === totalSteps ? 'Launch Module 1 (3m) 🚀' : 'Continue →'}
            </button>
          </footer>

        </div>
      </main>

      {/* Analytics Control Tower Slide-Over Drawer */}
      <MetricsDashboardDrawer
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />

    </div>
  );
}
