import React from 'react';
import { Users, Award, Flame, MessageSquare, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step6SocialProof() {
  const feed = [
    { name: 'Rohan M.', action: 'unlocked Options Novice badge', time: '2m ago', icon: '🏆' },
    { name: 'Priya S.', action: 'maintained a 7-Day Streak!', time: '5m ago', icon: '🔥' },
    { name: 'Alex T.', action: 'completed Step 3 Guided Trade (+12.50)', time: '8m ago', icon: '📈' },
    { name: 'Ananya K.', action: 'joined India EdTech Study Group', time: '12m ago', icon: '👥' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F8FAFC', marginBottom: '4px' }}>
          Learn Alongside 14,000+ Peers
        </h2>
        <p style={{ fontSize: '13px', color: '#94A3B8' }}>
          WorkBridge is a collaborative community. Leverage peer insights and joint study groups.
        </p>
      </div>

      {/* Live Online Learner Badge */}
      <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ position: 'relative' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid #10B981',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Users size={22} color="#10B981" />
          </div>
          <span style={{
            position: 'absolute',
            top: '0',
            right: '0',
            width: '10px',
            height: '10px',
            backgroundColor: '#10B981',
            borderRadius: '50%',
            border: '2px solid #1E293B'
          }} className="pulse-glow" />
        </div>

        <div>
          <div style={{ fontWeight: 800, fontSize: '16px', color: '#10B981' }}>
            14,280 Active Learners Online Right Now
          </div>
          <div style={{ fontSize: '12px', color: '#94A3B8' }}>
            Real-time telemetry validation from global learning hubs
          </div>
        </div>
      </div>

      {/* Peer Activity Feed Ticker */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Award size={16} color="#F5A623" /> Live Community Activity Feed
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {feed.map((f, i) => (
            <div key={i} style={{
              backgroundColor: '#0F172A',
              border: '1px solid #334155',
              borderRadius: '10px',
              padding: '10px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>{f.icon}</span>
                <span><strong>{f.name}</strong> {f.action}</span>
              </div>
              <span style={{ color: '#64748B', fontSize: '11px' }}>{f.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Study Group Card */}
      <div className="glass-card-gold" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: '14px', color: '#F5A623' }}>
            India EdTech Active Traders Group
          </div>
          <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>
            4,820 members • Daily market strategy chats
          </div>
        </div>

        <button
          onClick={() => sounds.playTap()}
          style={{
            backgroundColor: '#F5A623',
            color: '#0F172A',
            border: 'none',
            padding: '8px 14px',
            borderRadius: '8px',
            fontWeight: 800,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          Joined ✅
        </button>
      </div>

    </div>
  );
}
