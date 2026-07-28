import React from 'react';
import { Star, Flame } from 'lucide-react';

export default function HeaderNav({ currentStep, totalSteps, xp, streakCount, variant }) {
  // Pre-filled endowed progress math (Step 1 = 15% pre-filled, Step 7 = 100%)
  const progressPct = Math.round(15 + ((currentStep - 1) / (totalSteps - 1)) * 85);

  return (
    <nav style={{ backgroundColor: '#1E293B', borderBottom: '1px solid #334155' }}>
      {/* Top Animated Progress Bar */}
      <div style={{ width: '100%', height: '6px', backgroundColor: '#334155' }}>
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #2E75B6, #F5A623)',
            transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 0 10px rgba(245, 166, 35, 0.5)'
          }}
        />
      </div>

      {/* Header Info Pill Controls */}
      <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Step Counter Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Step {currentStep} of {totalSteps}
          </span>
          <span style={{ fontSize: '11px', color: '#64748B', backgroundColor: '#0F172A', padding: '2px 8px', borderRadius: '4px', border: '1px solid #334155' }}>
            {variant === 'A' ? 'Guided Action Strategy' : 'Assessment Strategy'}
          </span>
        </div>

        {/* Gamification Pills (XP & Streak Counter) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* XP Pill */}
          <div
            className="pulse-glow"
            style={{
              backgroundColor: 'rgba(245, 166, 35, 0.15)',
              border: '1px solid rgba(245, 166, 35, 0.4)',
              color: '#F5A623',
              padding: '5px 12px',
              borderRadius: '9999px',
              fontSize: '13px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Star size={14} fill="#F5A623" />
            <span>{xp} XP</span>
          </div>

          {/* Streak Flame Pill */}
          {streakCount > 0 && (
            <div
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                color: '#F59E0B',
                padding: '5px 12px',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Flame size={14} fill="#F59E0B" />
              <span>{streakCount} Day Streak</span>
            </div>
          )}

        </div>

      </div>
    </nav>
  );
}
