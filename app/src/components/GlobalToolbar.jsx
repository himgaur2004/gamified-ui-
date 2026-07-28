import React from 'react';
import { Smartphone, Monitor, Tablet, RefreshCw, Volume2, VolumeX, BarChart3, Sparkles } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function GlobalToolbar({
  viewMode,
  setViewMode,
  variant,
  setVariant,
  onReset,
  isMuted,
  setIsMuted,
  onToggleDashboard
}) {
  const toggleMute = () => {
    sounds.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <header style={{
      width: '100%',
      backgroundColor: '#1E293B',
      borderBottom: '1px solid #334155',
      padding: '12px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 100,
      position: 'relative'
    }}>
      {/* Brand & Platform Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #2E75B6, #F5A623)',
          color: '#fff',
          fontSize: '11px',
          fontWeight: 800,
          padding: '4px 10px',
          borderRadius: '6px',
          letterSpacing: '1px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Sparkles size={12} /> ZETHETA
        </div>
        <span style={{ fontWeight: 700, fontSize: '16px', color: '#F8FAFC' }}>
          WorkBridge Gamified Onboarding
        </span>
      </div>

      {/* Control Tools */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        {/* A/B Variant Select */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#94A3B8' }}>
          <label htmlFor="variant-select" style={{ fontWeight: 600 }}>Variant Strategy:</label>
          <select
            id="variant-select"
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            style={{
              backgroundColor: '#0F172A',
              color: '#F8FAFC',
              border: '1px solid #334155',
              padding: '6px 12px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            <option value="A">Variant A (Guided Action First)</option>
            <option value="B">Variant B (Assessment First)</option>
          </select>
        </div>

        {/* Viewport Frame Toggle */}
        <div style={{ display: 'flex', backgroundColor: '#0F172A', padding: '3px', borderRadius: '8px', border: '1px solid #334155' }}>
          <button
            onClick={() => setViewMode('mobile')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: viewMode === 'mobile' ? '#2E75B6' : 'transparent',
              color: viewMode === 'mobile' ? '#fff' : '#94A3B8',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <Smartphone size={14} /> Mobile (375px)
          </button>
          
          <button
            onClick={() => setViewMode('desktop')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: viewMode === 'desktop' ? '#2E75B6' : 'transparent',
              color: viewMode === 'desktop' ? '#fff' : '#94A3B8',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <Monitor size={14} /> Desktop (1440px)
          </button>
        </div>

        {/* Analytics Control Tower Button */}
        <button
          onClick={onToggleDashboard}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#0F172A',
            color: '#F5A623',
            border: '1px solid rgba(245, 166, 35, 0.4)',
            padding: '7px 14px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          <BarChart3 size={15} /> Analytics Control Tower
        </button>

        {/* Audio Mute Toggle */}
        <button
          onClick={toggleMute}
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          style={{
            backgroundColor: '#334155',
            color: '#F8FAFC',
            border: 'none',
            padding: '7px',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* Reset Button */}
        <button
          onClick={onReset}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#334155',
            color: '#F8FAFC',
            border: 'none',
            padding: '7px 14px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <RefreshCw size={14} /> Reset Demo
        </button>

      </div>
    </header>
  );
}
