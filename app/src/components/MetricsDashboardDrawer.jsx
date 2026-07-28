import React from 'react';
import { X, TrendingUp, Users, AlertTriangle, ShieldAlert, BarChart2, Activity, Zap } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

export default function MetricsDashboardDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  const funnelData = [
    { step: 'S1 Welcome', users: 10000, rate: '100%' },
    { step: 'S2 Assess', users: 9400, rate: '94.0%' },
    { step: 'S3 Trade', users: 9020, rate: '90.2%' },
    { step: 'S4 Reward', users: 8840, rate: '88.4%' },
    { step: 'S5 SkillTree', users: 8130, rate: '81.3%' },
    { step: 'S6 Social', users: 7720, rate: '77.2%' },
    { step: 'S7 Complete', users: 7240, rate: '72.4%' }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: '100vw',
      maxWidth: '640px',
      height: '100vh',
      backgroundColor: '#0F172A',
      borderLeft: '1px solid #334155',
      boxShadow: '-10px 0 40px rgba(0,0,0,0.8)',
      zIndex: 400,
      padding: '24px',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ padding: '8px', backgroundColor: 'rgba(245,166,35,0.15)', borderRadius: '8px', border: '1px solid #F5A623' }}>
            <BarChart2 size={20} color="#F5A623" />
          </div>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#F8FAFC' }}>
              Analytics Control Tower
            </h2>
            <div style={{ fontSize: '12px', color: '#94A3B8' }}>
              Real-Time WebSockets • Looker & Mixpanel Telemetry
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{ backgroundColor: '#334155', color: '#F8FAFC', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Metric KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <div className="glass-card" style={{ padding: '14px' }}>
          <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>ONBOARDING RATE</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#10B981', margin: '4px 0' }}>72.4%</div>
          <div style={{ fontSize: '11px', color: '#10B981', fontWeight: 700 }}>▲ +558% vs Base</div>
        </div>

        <div className="glass-card" style={{ padding: '14px' }}>
          <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>TIME TO VALUE</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#2E75B6', margin: '4px 0' }}>2.2 min</div>
          <div style={{ fontSize: '11px', color: '#2E75B6', fontWeight: 700 }}>▼ 73.8% speed</div>
        </div>

        <div className="glass-card" style={{ padding: '14px' }}>
          <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>DAY-1 RETENTION</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#F5A623', margin: '4px 0' }}>71.5%</div>
          <div style={{ fontSize: '11px', color: '#F5A623', fontWeight: 700 }}>▲ +123% vs Base</div>
        </div>
      </div>

      {/* Step-by-Step Conversion Funnel Recharts Bar */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '12px' }}>
          7-Step Conversion Funnel (N = 10,000 Sign-ups)
        </div>

        <div style={{ width: '100%', height: '180px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={funnelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="step" stroke="#94A3B8" fontSize={10} />
              <YAxis stroke="#94A3B8" fontSize={10} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#F8FAFC', fontSize: '12px' }}
                formatter={(val) => [`${val} users`, 'Retained Volume']}
              />
              <Bar dataKey="users" radius={[4, 4, 0, 0]}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 2 ? '#10B981' : (index === 6 ? '#F5A623' : '#2E75B6')} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Behavioral Cohort Distribution */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '12px' }}>
          Behavioral Cohort Distribution
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', fontSize: '12px' }}>
          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #10B981' }}>
            <div style={{ fontWeight: 700, color: '#10B981' }}>Completers (50.0%)</div>
            <div style={{ color: '#94A3B8', marginTop: '2px' }}>Full 7-step engagement</div>
          </div>

          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #2E75B6' }}>
            <div style={{ fontWeight: 700, color: '#2E75B6' }}>Explorers (30.0%)</div>
            <div style={{ color: '#94A3B8', marginTop: '2px' }}>Deep skill tree interest</div>
          </div>

          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #F5A623' }}>
            <div style={{ fontWeight: 700, color: '#F5A623' }}>Speed Runners (15.0%)</div>
            <div style={{ color: '#94A3B8', marginTop: '2px' }}>Skimmed through steps</div>
          </div>

          <div style={{ backgroundColor: '#0F172A', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #EF4444' }}>
            <div style={{ fontWeight: 700, color: '#EF4444' }}>Bouncers (5.0%)</div>
            <div style={{ color: '#94A3B8', marginTop: '2px' }}>Exited at Step 1 or 2</div>
          </div>
        </div>
      </div>

      {/* Automated Telemetry Alerts Log */}
      <div className="glass-card" style={{ padding: '16px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldAlert size={16} color="#10B981" /> Telemetry Alert Log (All Systems Normal)
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
          <div style={{ backgroundColor: '#0F172A', padding: '8px 12px', borderRadius: '6px', color: '#10B981', display: 'flex', justifyContent: 'space-between' }}>
            <span>✅ Step 3 Order Fill Latency: 142ms (&lt;150ms limit)</span>
            <span style={{ color: '#64748B' }}>Real-time</span>
          </div>

          <div style={{ backgroundColor: '#0F172A', padding: '8px 12px', borderRadius: '6px', color: '#10B981', display: 'flex', justifyContent: 'space-between' }}>
            <span>✅ A/B Randomization SHA256 Distribution: 50.1% / 49.9%</span>
            <span style={{ color: '#64748B' }}>Real-time</span>
          </div>
        </div>
      </div>

    </div>
  );
}
