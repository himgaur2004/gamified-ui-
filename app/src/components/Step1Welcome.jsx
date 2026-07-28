import React from 'react';
import { ShieldCheck, TrendingUp, Award, Sparkles, User } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step1Welcome({ userName, setUserName, selectedAvatar, setSelectedAvatar }) {
  const avatars = ['👨‍💼', '👩‍💼', '🎓', '🚀', '💻', '⚡'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* 5-Second Value Hero */}
      <div className="glass-card" style={{ padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle, rgba(46,117,182,0.4) 0%, rgba(0,0,0,0) 70%)',
          borderRadius: '50%'
        }} />
        
        <div className="float-animation" style={{ fontSize: '48px', marginBottom: '12px' }}>
          📈
        </div>

        <h1 style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.2, marginBottom: '8px', color: '#F8FAFC' }}>
          Master Financial Markets.<br />
          <span style={{ color: '#F5A623' }}>Zero Real Risk.</span>
        </h1>

        <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: 1.5, maxWidth: '480px', margin: '0 auto 16px' }}>
          Execute simulated trades, unlock achievement rewards, and build financial expertise through scaffolded micro-lessons.
        </p>

        {/* 5-Second Value Props */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
          <div style={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '10px', padding: '10px', fontSize: '12px', color: '#CBD5E1' }}>
            <ShieldCheck size={18} color="#10B981" style={{ margin: '0 auto 4px' }} />
            <div>Risk-Free Simulator</div>
          </div>

          <div style={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '10px', padding: '10px', fontSize: '12px', color: '#CBD5E1' }}>
            <TrendingUp size={18} color="#2E75B6" style={{ margin: '0 auto 4px' }} />
            <div>Real Market Data</div>
          </div>

          <div style={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '10px', padding: '10px', fontSize: '12px', color: '#CBD5E1' }}>
            <Award size={18} color="#F5A623" style={{ margin: '0 auto 4px' }} />
            <div>Earn Badges & XP</div>
          </div>
        </div>

      </div>

      {/* Name Input & Avatar Selection */}
      <div className="glass-card" style={{ padding: '20px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '8px' }}>
          What should we call you on the platform?
        </label>
        
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter your name or handle..."
            style={{
              width: '100%',
              backgroundColor: '#0F172A',
              border: '1px solid #334155',
              color: '#F8FAFC',
              padding: '12px 16px 12px 40px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 600,
              outline: 'none'
            }}
          />
          <User size={18} color="#94A3B8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>

        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94A3B8', marginBottom: '8px' }}>
          Choose your avatar:
        </label>
        <div style={{ display: 'flex', gap: '10px' }}>
          {avatars.map((av) => (
            <button
              key={av}
              onClick={() => {
                sounds.playTap();
                setSelectedAvatar(av);
              }}
              style={{
                fontSize: '24px',
                padding: '8px',
                borderRadius: '10px',
                border: selectedAvatar === av ? '2px solid #F5A623' : '1px solid #334155',
                backgroundColor: selectedAvatar === av ? 'rgba(245, 166, 35, 0.15)' : '#0F172A',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {av}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
