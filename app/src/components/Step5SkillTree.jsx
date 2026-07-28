import React, { useState } from 'react';
import { Lock, Unlock, BookOpen, CheckCircle, ChevronRight, Award } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step5SkillTree({ selectedGoal }) {
  const [activeNode, setActiveNode] = useState(1);

  const nodes = [
    { id: 1, title: 'Module 1: Market Foundations', desc: 'Core concepts of stock equity and order placement', time: '3 min', xp: 30, unlocked: true, current: true },
    { id: 2, title: 'Module 2: Order Types & Execution', desc: 'Limit, stop-loss, and market execution mechanics', time: '5 min', xp: 50, unlocked: false, req: 'Requires 100 XP' },
    { id: 3, title: 'Module 3: Technical Indicators', desc: 'RSI, Moving Averages, and trend signals', time: '7 min', xp: 75, unlocked: false, req: 'Requires 200 XP' },
    { id: 4, title: 'Module 4: Options & Risk Hedging', desc: 'Call/Put option contracts & portfolio defense', time: '10 min', xp: 100, unlocked: false, req: 'Requires 350 XP' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F8FAFC', marginBottom: '4px' }}>
          Personalized Curriculum Tree
        </h2>
        <p style={{ fontSize: '13px', color: '#94A3B8' }}>
          Interactive skill map for <strong>{selectedGoal}</strong>. Module 1 is unlocked for instant launch.
        </p>
      </div>

      {/* Connected Skill Tree Canvas */}
      <div className="glass-card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
          
          {/* Vertical Connecting Line */}
          <div style={{
            position: 'absolute',
            left: '23px',
            top: '20px',
            bottom: '20px',
            width: '4px',
            backgroundColor: '#334155',
            zIndex: 0
          }} />

          {nodes.map((n) => {
            const isActive = activeNode === n.id;
            return (
              <div
                key={n.id}
                onClick={() => {
                  sounds.playTap();
                  setActiveNode(n.id);
                }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  backgroundColor: n.unlocked ? (isActive ? 'rgba(46,117,182,0.2)' : '#0F172A') : '#0F172A',
                  border: n.unlocked ? (isActive ? '2px solid #2E75B6' : '1px solid #10B981') : '1px solid #334155',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  cursor: 'pointer',
                  opacity: n.unlocked ? 1 : 0.65,
                  transition: 'all 0.2s ease'
                }}
              >
                {/* Node Status Badge */}
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: n.unlocked ? '#10B981' : '#334155',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#fff',
                  flexShrink: 0
                }}>
                  {n.unlocked ? <Unlock size={18} /> : <Lock size={18} />}
                </div>

                {/* Node Details */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: n.unlocked ? '#F8FAFC' : '#94A3B8' }}>
                    {n.title}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>
                    {n.desc}
                  </div>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#CBD5E1', marginTop: '6px' }}>
                    <span>⏱️ {n.time}</span>
                    <span style={{ color: '#F5A623' }}>⭐ +{n.xp} XP</span>
                    {!n.unlocked && <span style={{ color: '#EF4444' }}>🔒 {n.req}</span>}
                  </div>
                </div>

                <ChevronRight size={18} color="#94A3B8" />
              </div>
            );
          })}

        </div>
      </div>

    </div>
  );
}
