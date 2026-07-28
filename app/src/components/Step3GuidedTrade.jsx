import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { TrendingUp, ArrowUpRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { sounds } from '../utils/SoundEngine';

export default function Step3GuidedTrade({ tradeExecuted, setTradeExecuted, setXp, onTradeCompleted }) {
  const [isExecuting, setIsExecuting] = useState(false);
  const [showTriumphModal, setShowTriumphModal] = useState(false);

  const handleExecuteTrade = () => {
    if (tradeExecuted) return;
    setIsExecuting(true);
    sounds.playTap();

    setTimeout(() => {
      setIsExecuting(false);
      setTradeExecuted(true);
      setXp(prev => prev + 100);
      sounds.playTradeSuccess();
      setShowTriumphModal(true);

      // Trigger Confetti Particle Cannon
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });

      if (onTradeCompleted) onTradeCompleted();
    }, 150); // Instant client execution < 150ms
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
      
      {/* Title */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10B981', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
          <Zap size={14} /> Peak Action Moment • Step 3
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F8FAFC', marginBottom: '4px' }}>
          Execute Your First Simulated Trade
        </h2>
        <p style={{ fontSize: '13px', color: '#94A3B8' }}>
          No real money is at risk. Experience real-time market execution in our scaffolded terminal.
        </p>
      </div>

      {/* Scaffolded Trading Terminal */}
      <div className="glass-card" style={{ padding: '20px' }}>
        
        {/* Ticker & Price Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F8FAFC', display: 'flex', alignItems: 'center', gap: '6px' }}>
              AAPL — Apple Inc. <span style={{ fontSize: '11px', background: '#0F172A', color: '#94A3B8', padding: '2px 6px', borderRadius: '4px' }}>NASDAQ</span>
            </div>
            <div style={{ fontSize: '12px', color: '#94A3B8' }}>Equity • Simulated Real-Time Feed</div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#10B981' }}>
              $185.50
            </div>
            <div style={{ fontSize: '12px', color: '#10B981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px', justifyContent: 'flex-end' }}>
              <ArrowUpRight size={14} /> +$2.40 (+1.3%)
            </div>
          </div>
        </div>

        {/* Live Candlestick / Line SVG Chart */}
        <div style={{ width: '100%', height: '120px', marginBottom: '16px', position: 'relative' }}>
          <svg viewBox="0 0 400 120" style={{ width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.4"/>
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.0"/>
              </linearGradient>
            </defs>
            <path
              d="M 0,90 Q 60,70 120,80 T 240,40 T 360,25 L 400,15 L 400,120 L 0,120 Z"
              fill="url(#chartGrad)"
            />
            <path
              d="M 0,90 Q 60,70 120,80 T 240,40 T 360,25 L 400,15"
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
            />
            <circle cx="400" cy="15" r="5" fill="#10B981" className="pulse-glow" />
          </svg>
        </div>

        {/* Order Details & Execution CTA */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94A3B8', marginBottom: '8px' }}>
            <span>Order Type: <strong>Market Buy</strong></span>
            <span>Quantity: <strong>1 Share</strong></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#94A3B8' }}>
            <span>Estimated Cost: <strong>$185.50</strong></span>
            <span>Fee: <strong style={{ color: '#10B981' }}>$0.00 (Free)</strong></span>
          </div>
        </div>

        {/* Guided BUY Button with Pulsing Gold Arrow Tooltip */}
        <div style={{ position: 'relative' }}>
          
          {!tradeExecuted && (
            <div style={{
              position: 'absolute',
              top: '-48px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#F5A623',
              color: '#0F172A',
              fontWeight: 800,
              fontSize: '12px',
              padding: '6px 14px',
              borderRadius: '8px',
              whiteSpace: 'nowrap',
              boxShadow: '0 0 15px rgba(245, 166, 35, 0.6)',
              zIndex: 10
            }} className="float-animation">
              👇 Tap BUY 1 Share to complete trade!
            </div>
          )}

          <button
            onClick={handleExecuteTrade}
            disabled={tradeExecuted || isExecuting}
            style={{
              width: '100%',
              backgroundColor: tradeExecuted ? '#10B981' : '#10B981',
              color: '#fff',
              border: 'none',
              padding: '16px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 800,
              cursor: tradeExecuted ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: tradeExecuted ? 'none' : '0 0 20px rgba(16, 185, 129, 0.4)',
              transition: 'all 0.2s ease'
            }}
          >
            {tradeExecuted ? (
              <>
                <CheckCircle2 size={20} /> Order Executed — P&L: +$12.50 (+6.7%)
              </>
            ) : isExecuting ? (
              'Executing Market Order...'
            ) : (
              'BUY 1 Share of AAPL ($185.50)'
            )}
          </button>
        </div>

      </div>

      {/* Triumph Celebration Modal Overlay */}
      {showTriumphModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 300
        }}>
          <div className="glass-card coin-flip" style={{
            backgroundColor: '#1E293B',
            border: '2px solid #10B981',
            borderRadius: '24px',
            padding: '32px 24px',
            maxWidth: '360px',
            textAlign: 'center',
            boxShadow: '0 0 40px rgba(16, 185, 129, 0.4)'
          }}>
            <div style={{ fontSize: '54px', marginBottom: '12px' }}>🎉</div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
              First Trade Triumph!
            </h2>
            <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '16px' }}>
              You executed your first market buy order for AAPL. Your trade closed with an immediate simulated profit!
            </p>
            
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10B981', padding: '12px', borderRadius: '12px', marginBottom: '16px' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#10B981' }}>+$12.50 (+6.7% Gain)</div>
              <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '4px' }}>+100 XP Awarded for Action</div>
            </div>

            <button
              onClick={() => {
                sounds.playTap();
                setShowTriumphModal(false);
              }}
              style={{
                width: '100%',
                backgroundColor: '#2E75B6',
                color: '#fff',
                border: 'none',
                padding: '14px',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Awesome! Continue to Rewards →
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
