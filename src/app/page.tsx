"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

// Constants
const AV_CLASSES = ['av-1', 'av-2', 'av-3', 'av-4'];
const NAMES = ['أبو علي', 'ستار الموصلي', 'أم ياسين', 'حيدر كريم', 'نوار الجبوري', 'أم حسين', 'علاء الدين', 'فارس التكريتي'];

type Bid = {
  id: string;
  user: string;
  amount: number;
  time: string;
  initials: string;
  avClass: string;
};

export default function AuctionPage() {
  const [curPrice, setCurPrice] = useState(850);
  const [seconds, setSeconds] = useState(527);
  const [bidCount, setBidCount] = useState(17);
  const [auctionOver, setAuctionOver] = useState(false);
  const [bids, setBids] = useState<Bid[]>([
    { id: '1', user: 'أبو حسن', amount: 850, time: 'منذ 42 ث', initials: 'أح', avClass: 'av-1' },
    { id: '2', user: 'محمد القيسي', amount: 700, time: 'منذ 1:10', initials: 'مق', avClass: 'av-2' },
    { id: '3', user: 'أم مصطفى', amount: 600, time: 'منذ 2:05', initials: 'أم', avClass: 'av-3' },
    { id: '4', user: 'كاظم البغدادي', amount: 500, time: 'منذ 3:30', initials: 'كب', avClass: 'av-4' },
  ]);
  const [bidInput, setBidInput] = useState('');
  const [msg, setMsg] = useState<{ text: string; type: 'ok' | 'err' } | null>(null);
  const [showWinner, setShowWinner] = useState(false);

  // Timer and Bot Logic
  useEffect(() => {
    if (auctionOver) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 0) {
          setAuctionOver(true);
          setShowWinner(true);
          return 0;
        }
        return prev - 1;
      });

      // Random bot bids
      if (Math.random() < 0.02) {
        const name = NAMES[Math.floor(Math.random() * NAMES.length)];
        const inc = [25, 50, 75, 100][Math.floor(Math.random() * 4)];
        const newPrice = curPrice + inc;
        
        handleNewBid(name, newPrice, false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [auctionOver, curPrice]);

  const handleNewBid = (name: string, amount: number, isUser: boolean) => {
    setCurPrice(amount);
    setBidCount((prev) => prev + 1);
    
    const newBid: Bid = {
      id: Math.random().toString(36).substr(2, 9),
      user: name,
      amount: amount,
      time: 'الآن',
      initials: name.slice(0, 2),
      avClass: AV_CLASSES[Math.floor(Math.random() * AV_CLASSES.length)],
    };

    setBids((prev) => [newBid, ...prev.slice(0, 5)]);

    if (isUser) {
      setSeconds((prev) => Math.min(prev + 30, 600));
      showNotification('تمت مزايدتك بنجاح!', 'ok');
    }
  };

  const placeBid = () => {
    if (auctionOver) {
      showNotification('انتهى المزاد!', 'err');
      return;
    }
    const val = parseInt(bidInput);
    if (!val || isNaN(val)) {
      showNotification('الرجاء إدخال مبلغ صحيح', 'err');
      return;
    }
    if (val <= curPrice) {
      showNotification(`يجب أن يكون مبلغك أعلى من ${curPrice} ألف`, 'err');
      return;
    }

    handleNewBid('أنت', val, true);
    setBidInput('');
  };

  const quickBid = (add: number) => {
    const val = curPrice + add;
    handleNewBid('أنت', val, true);
  };

  const showNotification = (text: string, type: 'ok' | 'err') => {
    setMsg({ text, type });
    setTimeout(() => setMsg(null), 3000);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <main className="container">
      {/* Header */}
      <header className="header-nav fade-in">
        <div className="logo-section">
          <h1 className="logo-text">GOLDEN<span className="text-gold">CHICKEN</span></h1>
          <p className="subtitle">نخبة المزادات الذكية — مباشر الآن</p>
        </div>
        <div className="live-indicator">
          <span className="dot animate-pulse-gold"></span>
          <span>مباشر</span>
        </div>
      </header>

      <div className="auction-grid">
        {/* Left: Auction Info & Bidding */}
        <section className="bidding-panel fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="glass product-details">
            <div className="badges">
              <span className="badge badge-gold">نادر جداً</span>
              <span className="badge badge-ai">ذكاء اصطناعي</span>
              <span className="badge badge-health">شهادة ملكية</span>
            </div>
            <h2>السيد عماد ™</h2>
            <p className="description">دجاجة مُدرَّبة على الذكاء الاصطناعي، تتعرف على أصحابها وتُنبّه عند الخطر. إنتاجية عالية وشخصية مميزة.</p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-val">98%</span>
                <span className="stat-lbl">معدل الإنتاج</span>
              </div>
              <div className="stat-card">
                <span className="stat-val font-inter">IQ 140</span>
                <span className="stat-lbl">معامل الذكاء</span>
              </div>
              <div className="stat-card">
                <span className="stat-val">3 سنوات</span>
                <span className="stat-lbl">ضمان</span>
              </div>
            </div>
          </div>

          <div className="glass price-card animate-pulse-gold">
            <div className="price-info">
              <span className="label">السعر الحالي</span>
              <div className="amount-row">
                <span className="amount font-inter">{curPrice}</span>
                <span className="currency">ألف دينار عراقي</span>
              </div>
              <p className="last-bidder">آخر مزايدة: {bids[0]?.user} — {bids[0]?.time}</p>
            </div>
            
            <div className="timer-section">
              <div className="timer-box">
                <span className="timer-label">ينتهي خلال</span>
                <span className="timer-val font-inter">{formatTime(seconds)}</span>
              </div>
              <div className="bidders-count">
                <span className="count font-inter">{bidCount}</span>
                <span>مزايد نشط</span>
              </div>
            </div>
          </div>

          <div className="bid-controls">
            {msg && (
              <div className={`msg-bubble ${msg.type === 'err' ? 'msg-err' : 'msg-ok'}`}>
                {msg.text}
              </div>
            )}
            
            <div className="input-group">
              <input 
                type="number" 
                value={bidInput}
                onChange={(e) => setBidInput(e.target.value)}
                placeholder="أدخل مبلغك..." 
                className="bid-input"
              />
              <button onClick={placeBid} className="btn-premium">زايد الآن ↑</button>
            </div>

            <div className="quick-actions">
              <span className="quick-lbl">زيادة سريعة:</span>
              {[50, 100, 250, 500].map((val) => (
                <button key={val} onClick={() => quickBid(val)} className="btn-quick">
                  +{val}
                </button>
              ))}
            </div>
          </div>

          <div className="glass history-panel">
            <h3>سجل المزايدات</h3>
            <div className="feed-list">
              {bids.map((bid) => (
                <div key={bid.id} className="feed-item">
                  <div className={`avatar ${bid.avClass}`}>{bid.initials}</div>
                  <div className="bid-meta">
                    <span className="user-name">{bid.user}</span>
                    <span className="bid-time">{bid.time}</span>
                  </div>
                  <div className="bid-amount font-inter">
                    {bid.amount} <small>ألف</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Massive Visual */}
        <section className="visual-panel fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="image-container glass">
            <div className="glow-effect"></div>
            <Image 
              src="/chicken.png" 
              alt="Premium AI Chicken" 
              width={800} 
              height={800} 
              className="product-image"
              priority
            />
            <div className="overlay-tags">
              <div className="tag-item">
                <span className="icon">💎</span>
                <span>إصدار محدود</span>
              </div>
              <div className="tag-item">
                <span className="icon">🛡️</span>
                <span>موثق بالكامل</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Winner Overlay */}
      {showWinner && (
        <div className="winner-overlay">
          <div className="winner-content glass">
            <div className="confetti">✨ 🎉 ✨</div>
            <h2 className="text-gold">تهانينا للفائز!</h2>
            <div className="winner-details">
              <p>تم بيع السيد عماد بسعر</p>
              <div className="final-price font-inter">
                {curPrice} <span>ألف دينار</span>
              </div>
              <p className="winner-name">الفائز: {bids[0]?.user}</p>
            </div>
            <button onClick={() => setShowWinner(false)} className="btn-premium">إغلاق</button>
          </div>
        </div>
      )}

      <style jsx>{`
        .header-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
          padding: 1.5rem 0;
          border-bottom: 1px solid var(--border);
        }
        .logo-text {
          font-size: 2.5rem;
          font-weight: 900;
          letter-spacing: 2px;
        }
        .subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-top: -5px;
        }
        .live-indicator {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.05);
          padding: 8px 16px;
          border-radius: 20px;
          font-weight: 700;
          color: var(--success);
        }
        .dot {
          width: 10px;
          height: 10px;
          background: var(--success);
          border-radius: 50%;
        }

        .auction-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
          align-items: start;
        }

        .product-details {
          padding: 2rem;
          border-radius: 24px;
          margin-bottom: 2rem;
        }
        .badges {
          display: flex;
          gap: 10px;
          margin-bottom: 1.5rem;
        }
        .badge {
          font-size: 0.75rem;
          padding: 4px 12px;
          border-radius: 6px;
          font-weight: 600;
        }
        .badge-gold { background: rgba(212, 160, 23, 0.2); color: var(--gold); }
        .badge-ai { background: rgba(59, 130, 246, 0.2); color: #60a5fa; }
        .badge-health { background: rgba(16, 185, 129, 0.2); color: #34d399; }
        
        h2 { font-size: 2.2rem; margin-bottom: 1rem; }
        .description { color: var(--text-secondary); line-height: 1.8; font-size: 1.1rem; }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 2rem;
        }
        .stat-card {
          background: rgba(255, 255, 255, 0.03);
          padding: 1.5rem;
          border-radius: 16px;
          text-align: center;
          border: 1px solid var(--border);
        }
        .stat-val { font-size: 1.5rem; font-weight: 800; display: block; }
        .stat-lbl { font-size: 0.8rem; color: var(--text-secondary); }

        .price-card {
          padding: 2rem;
          border-radius: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          border: 1px solid var(--gold);
        }
        .label { color: var(--text-secondary); font-size: 0.9rem; }
        .amount { font-size: 3.5rem; font-weight: 900; color: var(--gold); }
        .currency { margin-right: 10px; color: var(--text-secondary); }
        .last-bidder { font-size: 0.85rem; color: var(--text-tertiary); margin-top: 5px; }

        .timer-box { text-align: left; }
        .timer-label { display: block; font-size: 0.8rem; color: var(--text-secondary); text-align: right; }
        .timer-val { font-size: 2.5rem; font-weight: 800; color: #ff4d4d; }
        .bidders-count { text-align: left; margin-top: 10px; color: var(--text-secondary); font-size: 0.9rem; }
        .bidders-count .count { font-weight: 800; color: var(--text-primary); margin-left: 5px; }

        .bid-controls { margin-bottom: 2rem; }
        .input-group {
          display: flex;
          gap: 12px;
          margin-bottom: 1rem;
        }
        .bid-input {
          flex: 1;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 0 1.5rem;
          color: white;
          font-size: 1.2rem;
          outline: none;
          transition: border-color 0.3s;
        }
        .bid-input:focus { border-color: var(--gold); }

        .quick-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .quick-lbl { font-size: 0.9rem; color: var(--text-secondary); margin-left: 8px; }
        .btn-quick {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 6px 16px;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-quick:hover { border-color: var(--gold); color: var(--gold); }

        .history-panel {
          padding: 1.5rem;
          border-radius: 24px;
        }
        h3 { font-size: 1.2rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border); padding-bottom: 10px; }
        .feed-list { display: flex; flex-direction: column; gap: 1rem; }
        .feed-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.9rem;
        }
        .av-1 { background: #1e3a8a; color: #60a5fa; }
        .av-2 { background: #064e3b; color: #34d399; }
        .av-3 { background: #7c2d12; color: #fb923c; }
        .av-4 { background: #4c1d95; color: #a78bfa; }

        .bid-meta { flex: 1; display: flex; flex-direction: column; }
        .user-name { font-weight: 700; }
        .bid-time { font-size: 0.75rem; color: var(--text-tertiary); }
        .bid-amount { font-weight: 800; color: var(--gold); font-size: 1.1rem; }

        .visual-panel { position: sticky; top: 2rem; }
        .image-container {
          border-radius: 32px;
          overflow: hidden;
          position: relative;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .product-image {
          width: 90%;
          height: auto;
          z-index: 2;
          filter: drop-shadow(0 0 30px var(--gold-glow));
        }
        .glow-effect {
          position: absolute;
          width: 60%;
          height: 60%;
          background: radial-gradient(circle, var(--gold-glow) 0%, transparent 70%);
          z-index: 1;
        }
        .overlay-tags {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 3;
        }
        .tag-item {
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(10px);
          padding: 8px 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          border: 1px solid var(--border);
        }

        .msg-bubble {
          padding: 12px 20px;
          border-radius: 12px;
          margin-bottom: 1rem;
          font-weight: 700;
          text-align: center;
          animation: slideIn 0.3s ease-out;
        }
        .msg-ok { background: rgba(99, 153, 34, 0.2); color: #a3e635; border: 1px solid #639922; }
        .msg-err { background: rgba(220, 38, 38, 0.2); color: #f87171; border: 1px solid #dc2626; }

        .winner-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .winner-content {
          max-width: 500px;
          width: 100%;
          padding: 4rem 2rem;
          text-align: center;
          border-radius: 40px;
          border: 2px solid var(--gold);
        }
        .confetti { font-size: 3rem; margin-bottom: 1rem; }
        .final-price { font-size: 4rem; font-weight: 900; color: var(--gold); margin: 1.5rem 0; }
        .final-price span { font-size: 1.5rem; color: var(--text-secondary); }
        .winner-name { font-size: 1.2rem; margin-bottom: 2rem; }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1024px) {
          .auction-grid { grid-template-columns: 1fr; }
          .visual-panel { order: -1; position: relative; top: 0; }
          .logo-text { font-size: 1.8rem; }
        }
      `}</style>
    </main>
  );
}
