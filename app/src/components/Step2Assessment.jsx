import React from 'react';
import { Target, Compass, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step2Assessment({
  selectedGoal,
  setSelectedGoal,
  experienceLevel,
  setExperienceLevel,
  dailyTime,
  setDailyTime
}) {

  const goals = [
    { id: 'Wealth Accumulation', title: 'Wealth & Investing', desc: 'Build long-term stock portfolio skills', icon: '📈' },
    { id: 'Career Advancement', title: 'Career Shift to Finance', desc: 'Master technical analysis & financial tools', icon: '💼' },
    { id: 'Financial Literacy', title: 'General Literacy', desc: 'Learn basics of money management', icon: '🎓' }
  ];

  const levels = ['Novice (Beginner)', 'Intermediate (Basic Terms)', 'Advanced (Active Trader)'];
  const times = ['5 mins/day', '10 mins/day', '15 mins/day'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F8FAFC', marginBottom: '4px' }}>
          Tailor Your Learning Path
        </h2>
        <p style={{ fontSize: '13px', color: '#94A3B8' }}>
          No traditional forms or complex quizzes. Customize your track in 3 quick selections.
        </p>
      </div>

      {/* Goal Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>1. What is your primary financial goal?</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          {goals.map((g) => {
            const isSelected = selectedGoal === g.id;
            return (
              <div
                key={g.id}
                onClick={() => {
                  sounds.playTap();
                  setSelectedGoal(g.id);
                }}
                className={isSelected ? 'glass-card-gold' : 'glass-card'}
                style={{
                  padding: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  borderRadius: '12px',
                  transition: 'all 0.2s ease'
                }}
              >
                <span style={{ fontSize: '24px' }}>{g.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: isSelected ? '#F5A623' : '#F8FAFC' }}>
                    {g.title}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>
                    {g.desc}
                  </div>
                </div>
                {isSelected && <CheckCircle2 size={16} color="#F5A623" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Knowledge Level Slider */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '8px' }}>
          2. Your current financial market experience:
        </label>
        
        <input
          type="range"
          min="0"
          max="2"
          step="1"
          value={experienceLevel}
          onChange={(e) => {
            sounds.playTap();
            setExperienceLevel(parseInt(e.target.value));
          }}
          style={{ width: '100%', accentColor: '#F5A623', cursor: 'pointer', marginBottom: '8px' }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#94A3B8' }}>
          <span style={{ color: experienceLevel === 0 ? '#F5A623' : '#94A3B8' }}>Novice</span>
          <span style={{ color: experienceLevel === 1 ? '#F5A623' : '#94A3B8' }}>Intermediate</span>
          <span style={{ color: experienceLevel === 2 ? '#F5A623' : '#94A3B8' }}>Advanced</span>
        </div>
      </div>

      {/* Daily Time Commitment */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '8px' }}>
          3. Daily learning commitment:
        </label>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          {times.map((t) => (
            <button
              key={t}
              onClick={() => {
                sounds.playTap();
                setDailyTime(t);
              }}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '8px',
                border: dailyTime === t ? '2px solid #F5A623' : '1px solid #334155',
                backgroundColor: dailyTime === t ? 'rgba(245, 166, 35, 0.15)' : '#0F172A',
                color: dailyTime === t ? '#F5A623' : '#F8FAFC',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Personalized Track Reveal Toast */}
      <div style={{
        background: 'linear-gradient(90deg, rgba(46,117,182,0.2), rgba(245,166,35,0.2))',
        border: '1px solid rgba(245, 166, 35, 0.4)',
        borderRadius: '12px',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <Sparkles size={20} color="#F5A623" />
        <div style={{ fontSize: '12px', color: '#F8FAFC' }}>
          <strong>Recommended Track Assigned:</strong> {selectedGoal} Foundations ({levels[experienceLevel]}) — Expected 30-day return: <strong>+350 XP</strong>.
        </div>
      </div>

    </div>
  );
}
