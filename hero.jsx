/* Hero — animated noise field with type overlay */
const { useEffect, useRef, useState } = React;

function NoiseField({ palette = ['#16140f', '#c2553a', '#faf8f3'] }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const N = 90;
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 0.6 + Math.random() * 1.4,
      hue: Math.random(),
    }));

    let t = 0;
    const tick = () => {
      t += 0.005;
      ctx.clearRect(0, 0, w, h);

      const g = ctx.createRadialGradient(w * 0.7, h * 0.4, 0, w * 0.7, h * 0.4, Math.max(w, h) * 0.7);
      g.addColorStop(0, palette[1] + '14');
      g.addColorStop(1, palette[1] + '00');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = palette[0] + '14';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        for (let j = i + 1; j < N; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14000) {
            ctx.globalAlpha = 1 - d2 / 14000;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      for (const p of particles) {
        const angle = Math.sin((p.x + t * 60) * 0.005) + Math.cos((p.y + t * 60) * 0.005);
        p.x += p.vx + Math.cos(angle) * 0.25;
        p.y += p.vy + Math.sin(angle) * 0.25;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
        ctx.fillStyle = p.hue > 0.85 ? palette[1] : palette[0];
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [palette]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
}

function Hero() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Athens' }) + ' EET');
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="hero-canvas">
        <NoiseField />
      </div>
      <div className="hero-grid">
        <div className="hero-meta-l">
          <div className="hero-meta-row">
            <span className="hero-meta-k">Loc</span>
            <span className="hero-meta-v">Thessaloniki, GR</span>
          </div>
          <div className="hero-meta-row">
            <span className="hero-meta-k">Inst</span>
            <span className="hero-meta-v">Univ. of Ioannina</span>
          </div>
          <div className="hero-meta-row">
            <span className="hero-meta-k">Time</span>
            <span className="hero-meta-v">{time}</span>
          </div>
        </div>

        <h1 className="hero-title">
          <span className="hero-line">Building</span>
          <span className="hero-line"><em>intelligent</em></span>
          <span className="hero-line">systems<span className="hero-amp">—</span></span>
          <span className="hero-line">grounded in</span>
          <span className="hero-line"><em>research.</em></span>
        </h1>

        <div className="hero-meta-r"></div>

        <div className="hero-foot">
          <div className="hero-foot-l">
            <div className="hero-name">Emmanouil Gionanidis</div>
            <div className="hero-role">PhD Candidate · Testing and validation of medical imaging AI</div>
          </div>
          <div className="hero-foot-r">
            <a className="btn" href="#projects">
              See projects <span className="arrow">→</span>
            </a>
            <a className="btn ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="hero-scroll-line"><span /></div>
      </div>
    </section>
  );
}

window.Hero = Hero;
window.NoiseField = NoiseField;
