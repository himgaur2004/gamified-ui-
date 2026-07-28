import React from 'react';
import { Rocket, Award, Star, Flame, CheckCircle, Share2, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step7CommitmentLaunch({
  userName,
  selectedAvatar,
  selectedGoal,
  xp,
  streakCount,
  dailyTime
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Launch Hero */}
      <div style={{ textAlign: 'center' }}>
        <div className="float-animation" style={{ fontSize: '48px', marginBottom: '8px' }}>
          🚀
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#F8FAFC', marginBottom: '4px' }}>
          Your Profile is Ready, {userName}!
        </h2>
        <p style={{ fontSize: '13px', color: '#94A3B8' }}>
          Onboarding complete. You have initialized your track and earned your first rewards.
        </p>
      </div>

      {/* Profile Summary Card */}
      <div className="glass-card-gold" style={{ padding: '24px', borderRadius: '20px', position: 'relative' }}>
        
        {/* User Info Stack */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px', borderBottom: '1px solid rgba(245, 166, 35, 0.3)', paddingBottom: '16px' }}>
          <div style={{
            fontSize: '36px',
            backgroundColor: '#0F172A',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            border: '2px solid #F5A623'
          }}>
            {selectedAvatar}
          </div>

          <div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F8FAFC' }}>
              {userName}
            </div>
            <div style={{ fontSize: '12px', color: '#F5A623', fontWeight: 600 }}>
              Level 2: Novice Trader ({selectedGoal})
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', textAlignment: 'center', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#94A3B8' }}>Total XP</div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F5A623', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <Star size={14} fill="#F5A623" /> {xp}
            </div>
          </div>

          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#94A3B8' }}>Active Streak</div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <Flame size={14} fill="#F59E0B" /> {streakCount}d
            </div>
          </div>

          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#94A3B8' }}>Daily Goal</div>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#10B981', marginTop: '3px' }}>
              {dailyTime}
            </div>
          </div>
        </div>

        {/* Earned Badges Row */}
        <div style={{ backgroundColor: '#0F172A', padding: '12px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#B45309', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px solid #FCD34D' }}>
              <Award size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC' }}>First Steps Badge</div>
              <div style={{ fontSize: '11px', color: '#10B981' }}>Bronze Tier • Earned</div>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playTap();
              alert("🔗 Achievement card copied to clipboard! Ready to share on social.");
            }}
            style={{
              backgroundColor: '#334155',
              color: '#F8FAFC',
              border: 'none',
              padding: '6px 10px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <Share2 size={12} /> Share
          </button>
        </div>

      </div>

    </div>
  );
}
