import React, { useEffect } from 'react';
import { Award, Flame, Star, CheckCircle, Sparkles } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step4Gamification({ streakCount, setStreakCount, streakStarted, setStreakStarted }) {

  useEffect(() => {
    sounds.playBadgeUnlock();
    if (!streakStarted) {
      setStreakCount(1);
      setStreakStarted(true);
    }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F5A623', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
          <Sparkles size={14} /> Rewards & Progression • Step 4
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F8FAFC', marginBottom: '4px' }}>
          First Reward Unlocked!
        </h2>
        <p style={{ fontSize: '13px', color: '#94A3B8' }}>
          Your trade execution earned you your first XP award and achievement badge.
        </p>
      </div>

      {/* 3D Badge Unlock Card */}
      <div className="glass-card-gold coin-flip" style={{ padding: '24px', textAlign: 'center', borderRadius: '20px' }}>
        
        {/* Animated Bronze Medal Icon */}
        <div style={{
          width: '90px',
          height: '90px',
          margin: '0 auto 16px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #F5A623 0%, #B45309 100%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 0 25px rgba(245, 166, 35, 0.6)',
          border: '4px solid #FCD34D'
        }}>
          <Award size={48} color="#0F172A" />
        </div>

        <div style={{ fontSize: '12px', fontWeight: 700, color: '#F5A623', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
          Common Tier (Bronze)
        </div>
        
        <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#F8FAFC', marginBottom: '6px' }}>
          First Steps Badge
        </h3>

        <p style={{ fontSize: '12px', color: '#94A3B8', maxWidth: '300px', margin: '0 auto 16px' }}>
          Awarded for taking your first hands-on learning action in the WorkBridge trading simulator.
        </p>

        <div style={{
          backgroundColor: 'rgba(245, 166, 35, 0.2)',
          border: '1px solid #F5A623',
          color: '#F5A623',
          fontWeight: 800,
          fontSize: '14px',
          padding: '8px 16px',
          borderRadius: '9999px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <Star size={16} fill="#F5A623" /> +50 XP REWARD EARNED
        </div>

      </div>

      {/* Streak Ignition Banner */}
      <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="pulse-glow" style={{
          backgroundColor: 'rgba(245, 158, 11, 0.2)',
          border: '1px solid #F59E0B',
          borderRadius: '14px',
          padding: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Flame size={32} color="#F59E0B" fill="#F59E0B" />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: '15px', color: '#F59E0B' }}>
            1-Day Streak Active!
          </div>
          <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>
            Return tomorrow to protect your streak and earn a +25 XP bonus multiplier.
          </div>
        </div>
      </div>

    </div>
  );
}
