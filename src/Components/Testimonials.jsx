import React, { useState, useEffect, useRef } from 'react';
import {
  FaChartLine, FaCode, FaUniversity, FaHeartbeat,
  FaMicrochip, FaRobot, FaShieldAlt, FaNetworkWired, FaBuilding,
} from 'react-icons/fa';
import Navbar from './Navbar';
import Footer from './Footer';
import './Testimonials.css';

// ─────────────────────────────────────────────────────────────────────────────
// NEURAL NETWORK BACKGROUND
// Senior UX rationale:
//   • Nodes at 3 depth layers — creates true parallax depth without CSS tricks
//   • Edges drawn only between nearby nodes — feels organic, not mechanical
//   • Pulses travel along edges — "data in motion" narrative matches VIGASI brand
//   • Mouse influence — living, reactive surface that responds to the user
//   • Colour palette pulled directly from brand tokens (cyan/indigo/violet)
//   • Performance: pauses on hidden tab, single rAF loop, no DOM thrashing
// ─────────────────────────────────────────────────────────────────────────────
const NeuralBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, nodes, pulses, animId;
    const mouse = { x: -9999, y: -9999 };

    // ── Config ──────────────────────────────────────────────────────────────
    const NODE_COUNT      = 90;
    const CONNECT_DIST    = 180;   // max px to draw an edge
    const MOUSE_INFLUENCE = 220;   // mouse repels/attracts nodes
    const PULSE_INTERVAL  = 900;   // ms between new pulses
    const PULSE_SPEED     = 1.4;   // px per frame along edge
    const LAYERS          = 3;

    // Brand palette — 3 accent colours
    const PALETTE = [
      { r:56,  g:189, b:248 },  // sky-400   #38bdf8
      { r:99,  g:102, b:241 },  // indigo-500 #6366f1
      { r:129, g:140, b:248 },  // indigo-400 #818cf8
    ];

    // ── Build scene ──────────────────────────────────────────────────────────
    const init = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;

      nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
        const layer  = i % LAYERS;                      // 0=far, 1=mid, 2=near
        const col    = PALETTE[layer % PALETTE.length];
        const depth  = layer === 0 ? 0.3 : layer === 1 ? 0.6 : 1.0;
        return {
          x:    Math.random() * W,
          y:    Math.random() * H,
          vx:   (Math.random() - 0.5) * (0.18 + depth * 0.12),
          vy:   (Math.random() - 0.5) * (0.18 + depth * 0.12),
          r:    depth * 2.2 + 0.6,
          col,
          depth,
          baseAlpha: 0.25 + depth * 0.45,
          ox: 0, oy: 0,   // mouse offset
        };
      });

      pulses = [];
    };

    // ── Pulse factory ────────────────────────────────────────────────────────
    const spawnPulse = () => {
      // Pick a random edge that actually exists (nodes within CONNECT_DIST)
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      const candidates = nodes.filter(b =>
        b !== a &&
        Math.hypot(b.x - a.x, b.y - a.y) < CONNECT_DIST
      );
      if (!candidates.length) return;
      const b   = candidates[Math.floor(Math.random() * candidates.length)];
      const col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      pulses.push({ a, b, t: 0, col });
    };

    let lastPulse = 0;

    // ── Main loop ─────────────────────────────────────────────────────────────
    const draw = (ts) => {
      animId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, W, H);

      // Spawn pulses on interval
      if (ts - lastPulse > PULSE_INTERVAL) { spawnPulse(); lastPulse = ts; }

      // Update nodes
      nodes.forEach(n => {
        // Mouse soft-repel
        const dx   = n.x - mouse.x;
        const dy   = n.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MOUSE_INFLUENCE && dist > 0) {
          const force = (1 - dist / MOUSE_INFLUENCE) * 1.6 * n.depth;
          n.ox += (dx / dist) * force;
          n.oy += (dy / dist) * force;
        }
        n.ox *= 0.88;
        n.oy *= 0.88;

        n.x += n.vx + n.ox * 0.05;
        n.y += n.vy + n.oy * 0.05;

        // Soft wrap
        if (n.x < -20)  n.x = W + 20;
        if (n.x > W+20) n.x = -20;
        if (n.y < -20)  n.y = H + 20;
        if (n.y > H+20) n.y = -20;
      });

      // Draw edges between nearby nodes — back layers first
      for (let layer = 0; layer < LAYERS; layer++) {
        const layerNodes = nodes.filter(n => Math.round(n.depth * 10) === [3,6,10][layer]);
        layerNodes.forEach((a, i) => {
          layerNodes.slice(i + 1).forEach(b => {
            const d = Math.hypot(b.x - a.x, b.y - a.y);
            if (d > CONNECT_DIST) return;
            const alpha = (1 - d / CONNECT_DIST) * 0.18 * a.depth;
            const { r, g, bl } = { r: a.col.r, g: a.col.g, bl: a.col.b };
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${a.col.r},${a.col.g},${a.col.b},${alpha})`;
            ctx.lineWidth   = a.depth * 0.7;
            ctx.stroke();
          });
        });
      }

      // Draw all edges (cross-layer too) for pulses to reference
      nodes.forEach((a, i) => {
        nodes.slice(i + 1).forEach(b => {
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d > CONNECT_DIST) return;
          const alpha = (1 - d / CONNECT_DIST) * 0.12 * ((a.depth + b.depth) / 2);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${a.col.r},${a.col.g},${a.col.b},${alpha})`;
          ctx.lineWidth   = (a.depth + b.depth) / 2 * 0.5;
          ctx.stroke();
        });
      });

      // Draw nodes
      nodes.forEach(n => {
        // Outer glow
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
        grd.addColorStop(0,   `rgba(${n.col.r},${n.col.g},${n.col.b},${n.baseAlpha * 0.35})`);
        grd.addColorStop(1,   'transparent');
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.col.r},${n.col.g},${n.col.b},${n.baseAlpha})`;
        ctx.shadowColor = `rgba(${n.col.r},${n.col.g},${n.col.b},0.8)`;
        ctx.shadowBlur  = n.r * 4;
        ctx.fill();
        ctx.shadowBlur  = 0;
      });

      // Draw & advance pulses
      pulses = pulses.filter(p => {
        const d   = Math.hypot(p.b.x - p.a.x, p.b.y - p.a.y);
        p.t      += PULSE_SPEED / d;
        if (p.t > 1) return false;

        const px  = p.a.x + (p.b.x - p.a.x) * p.t;
        const py  = p.a.y + (p.b.y - p.a.y) * p.t;
        const fade = p.t < 0.15 ? p.t / 0.15 : p.t > 0.85 ? (1 - p.t) / 0.15 : 1;

        // Pulse trail
        const tr  = ctx.createRadialGradient(px, py, 0, px, py, 14);
        tr.addColorStop(0,   `rgba(${p.col.r},${p.col.g},${p.col.b},${0.7 * fade})`);
        tr.addColorStop(0.4, `rgba(${p.col.r},${p.col.g},${p.col.b},${0.2 * fade})`);
        tr.addColorStop(1,   'transparent');
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fillStyle = tr;
        ctx.fill();

        // Pulse head
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fillStyle   = `rgba(${p.col.r},${p.col.g},${p.col.b},${fade})`;
        ctx.shadowColor = `rgba(${p.col.r},${p.col.g},${p.col.b},1)`;
        ctx.shadowBlur  = 10;
        ctx.fill();
        ctx.shadowBlur  = 0;
        return true;
      });
    };

    // ── Events ────────────────────────────────────────────────────────────────
    const onMove = (e) => {
      const r   = canvas.getBoundingClientRect();
      mouse.x   = e.clientX - r.left;
      mouse.y   = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onResize = () => {
      cancelAnimationFrame(animId);
      init();
      requestAnimationFrame(draw);
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(animId);
      else requestAnimationFrame(draw);
    };

    window.addEventListener('mousemove',       onMove);
    window.addEventListener('mouseleave',      onLeave);
    window.addEventListener('resize',          onResize);
    document.addEventListener('visibilitychange', onVisibility);

    init();
    requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove',       onMove);
      window.removeEventListener('mouseleave',      onLeave);
      window.removeEventListener('resize',          onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" />;
};

const reviewsData = [
  {
    id: 1, featured: true, rating: 5,
    text: 'VIGASI has completely transformed how we manage our global risk operations. The predictive analytics alone saved us over $40M in the first year.',
    author: 'Sarah Chen',       role: 'Chief Risk Officer',        industry: 'Finance',      tagClass: 'tag-finance',
  },
  {
    id: 2, featured: true, rating: 5,
    text: "The integration was seamless. Within 3 months, our engineering team reduced deployment failures by 78%. VIGASI's AI doesn't just detect — it predicts.",
    author: 'Marcus Johnson',   role: 'VP of Engineering',         industry: 'Technology',   tagClass: 'tag-technology',
  },
  {
    id: 3, featured: true, rating: 5,
    text: "We've evaluated every major enterprise AI platform. VIGASI is in a class of its own. The compliance modules alone justify the entire contract.",
    author: 'Priya Anand',      role: 'Head of Digital Banking',   industry: 'Banking',      tagClass: 'tag-banking',
  },
  {
    id: 4, featured: false, rating: 5,
    text: "Patient outcome predictions have improved dramatically. We now proactively intervene 72 hours earlier on average — that's lives saved.",
    author: 'Dr. James Okafor', role: 'Chief Medical Officer',     industry: 'Healthcare',   tagClass: 'tag-healthcare',
  },
  {
    id: 5, featured: false, rating: 5,
    text: 'Our fab utilization went from 83% to 96% in eight months. The predictive maintenance engine paid for itself in the first quarter.',
    author: 'Yuki Tanaka',      role: 'Director of Manufacturing', industry: 'Semiconductor', tagClass: 'tag-semiconductor',
  },
  {
    id: 6, featured: false, rating: 5,
    text: 'The ML pipeline management is exceptional. Our data science team can now deploy models 5x faster with full governance and lineage tracking.',
    author: 'Aisha Williams',   role: 'Head of Data Science',      industry: 'Data & AI',    tagClass: 'tag-data-ai',
  },
  {
    id: 7, featured: false, rating: 5,
    text: 'Fraud detection accuracy jumped from 91% to 99.3% in the first month. Our false positive rate dropped by 60%, saving enormous ops costs.',
    author: "Liam O'Brien",     role: 'CTO',                       industry: 'FinTech',      tagClass: 'tag-fintech',
  },
  {
    id: 8, featured: false, rating: 5,
    text: "VIGASI's real-time monitoring capabilities give us visibility we never thought possible. We now catch anomalies before they become incidents.",
    author: 'Elena Vasquez',    role: 'SVP Technology',            industry: 'Banking',      tagClass: 'tag-banking',
  },
  {
    id: 9, featured: false, rating: 5,
    text: 'The onboarding was exceptional. From contract to full deployment in just 6 weeks — the support team is world-class and the docs are outstanding.',
    author: 'Chen Wei',         role: 'Enterprise Architect',      industry: 'Technology',   tagClass: 'tag-technology',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ICON MAP  — static
// ─────────────────────────────────────────────────────────────────────────────
const iconMap = {
  'Sarah Chen':       { Icon: FaChartLine,    color: '#818CF8', bg: 'rgba(129,140,248,0.13)' },
  'Marcus Johnson':   { Icon: FaCode,         color: '#06B6D4', bg: 'rgba(6,182,212,0.13)'   },
  'Priya Anand':      { Icon: FaUniversity,   color: '#F59E0B', bg: 'rgba(245,158,11,0.13)'  },
  'Dr. James Okafor': { Icon: FaHeartbeat,    color: '#10B981', bg: 'rgba(16,185,129,0.13)'  },
  'Yuki Tanaka':      { Icon: FaMicrochip,    color: '#EF4444', bg: 'rgba(239,68,68,0.13)'   },
  'Aisha Williams':   { Icon: FaRobot,        color: '#0EA5E9', bg: 'rgba(14,165,233,0.13)'  },
  "Liam O'Brien":     { Icon: FaShieldAlt,    color: '#A855F7', bg: 'rgba(168,85,247,0.13)'  },
  'Elena Vasquez':    { Icon: FaNetworkWired, color: '#F59E0B', bg: 'rgba(245,158,11,0.13)'  },
  'Chen Wei':         { Icon: FaBuilding,     color: '#06B6D4', bg: 'rgba(6,182,212,0.13)'   },
};
const defaultIcon = { Icon: FaBuilding, color: '#3A82F6', bg: 'rgba(58,130,246,0.13)' };


// HOOKS
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: options.threshold || 0.12, rootMargin: options.rootMargin || '0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

const AnimatedNumber = ({ end, duration = 2000, decimals = 0 }) => {
  const [count, setCount]   = useState(0);
  const [inView, setInView] = useState(false);
  const ref                  = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let st;
    const animate = (ts) => {
      if (!st) st = ts;
      const p  = Math.min((ts - st) / duration, 1);
      const ep = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setCount(ep * end);
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toFixed(decimals)}</span>;
};

// ─────────────────────────────────────────────────────────────────────────────
// REVIEW CARD 
// ─────────────────────────────────────────────────────────────────────────────
const ReviewCard = ({ review, delay = 0 }) => {
  const [ref, visible]        = useScrollReveal({ threshold: 0.1 });
  const { Icon, color, bg }   = iconMap[review.author] ?? defaultIcon;

  return (
    <div
      ref={ref}
      className="review-card"
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.96)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s cubic-bezier(0.34,1.2,0.64,1) ${delay}ms`,
      }}
    >
      {/* Decorative "99" quote mark */}
      <div className="review-card__quote" aria-hidden="true">"</div>

      {/* Stars */}
      <div className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {'★'.repeat(review.rating)}
      </div>

      {/* Review text */}
      <p className="review-text">"{review.text}"</p>

      {/* Reviewer row */}
      <div className="reviewer-info">
        {/* Static icon avatar — zero animation on the icon itself */}
        <div
          className="reviewer-avatar"
          style={{ background: bg, border: `1.5px solid ${color}40` }}
          aria-hidden="true"
        >
          <Icon style={{ color, fontSize: '20px', display: 'block', flexShrink: 0 }} />
        </div>

        <div className="reviewer-details">
          <h4 className="reviewer-name">{review.author}</h4>
          <p className="reviewer-role">{review.role}</p>
          <span className={`industry-tag ${review.tagClass}`}>{review.industry}</span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText                   = 'Trusted by Global Enterprises';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { end: 500, suffix: '+',  label: 'Enterprise Clients', decimals: 0 },
    { end: 4.9, suffix: '/5', label: 'Average Rating',     decimals: 1 },
    { end: 98,  suffix: '%',  label: 'Would Recommend',    decimals: 0 },
    { end: 40,  suffix: '+',  label: 'Countries Served',   decimals: 0 },
  ];

  return (
    <section className="hero container">
      <h1 className="hero-title" style={{ animation: 'fadeSlideUp 0.7s ease 0.4s both' }}>
        {typedText.slice(0, 18)}
        <span className="text-gradient">{typedText.slice(18)}</span>
      </h1>

      <p className="hero-subtitle" style={{ animation: 'fadeSlideUp 0.7s ease 0.6s both' }}>
        Hear from the world-class organizations that trust VIGASI to power their most critical operations.
      </p>

      <div className="stats-grid" style={{ animation: 'fadeSlideUp 0.7s ease 0.8s both' }}>
        {stats.map(({ end, suffix, label, decimals }, i) => (
          <div
            key={i}
            className="stat-item"
            style={{ animation: `popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) ${1 + i * 0.1}s both` }}
          >
            <div className="stat-number">
              <AnimatedNumber end={end} duration={2000} decimals={decimals} />{suffix}
            </div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// SECTION TITLE
// ─────────────────────────────────────────────────────────────────────────────
const RevealTitle = ({ children }) => {
  const [ref, visible] = useScrollReveal({ threshold: 0.3 });
  return (
    <h2
      ref={ref}
      className="section-title"
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateX(0)' : 'translateX(-24px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}
    >
      {children}
    </h2>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURED  
// ─────────────────────────────────────────────────────────────────────────────
const FeaturedReviews = () => {
  const featured = reviewsData.filter(r => r.featured);
  return (
    <section className="reviews-section container" aria-label="Featured reviews">
      <RevealTitle>FEATURED REVIEWS</RevealTitle>
      <div className="reviews-grid">
        {featured.map((review, i) => (
          <ReviewCard key={review.id} review={review} delay={i * 120} />
        ))}
      </div>
    </section>
  );
};

const MoreReviews = () => {
  const more = reviewsData.filter(r => !r.featured);
  return (
    <section className="reviews-section container" aria-label="More reviews">
      <RevealTitle>MORE REVIEWS</RevealTitle>
      <div className="reviews-grid">
        {more.map((review, i) => (
          <ReviewCard key={review.id} review={review} delay={i * 80} />
        ))}
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CTA SECTION
// ─────────────────────────────────────────────────────────────────────────────
const CTASection = () => {
  const [ref, visible] = useScrollReveal({ threshold: 0.2 });
  return (
    <section className="cta-section">
      <div
        ref={ref}
        className="container cta-content"
        style={{
          opacity:    visible ? 1 : 0,
          transform:  visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <div className="cta-text">
          <h2>Ready to Transform Your Business?</h2>
          <p>Join hundreds of enterprises powered by VIGASI intelligence.</p>
        </div>
        <div className="cta-buttons">
          <button
            className="btn-primary"
            style={{
              opacity:    visible ? 1 : 0,
              transform:  visible ? 'scale(1)' : 'scale(0.85)',
              transition: 'opacity 0.5s ease 0.3s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.3s',
            }}
          >
            Contact Us &rarr;
          </button>
          <button
            className="btn-outline"
            style={{
              opacity:    visible ? 1 : 0,
              transform:  visible ? 'scale(1)' : 'scale(0.85)',
              transition: 'opacity 0.5s ease 0.45s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.45s',
            }}
          >
            Explore Products
          </button>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// DEFAULT EXPORT
// ─────────────────────────────────────────────────────────────────────────────
const Testimonials = () => (
  <div className="app-container">
    <div className="global-bg" aria-hidden="true">
      <NeuralBackground />
      <div className="bg-grain" />
    </div>
    <Navbar />
    <Hero />
    <FeaturedReviews />
    <MoreReviews />
    <CTASection />
    <Footer />
  </div>
);

export default Testimonials;