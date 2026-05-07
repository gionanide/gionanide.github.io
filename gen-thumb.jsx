/* Generative thumbnails for projects/publications */
const { useEffect: useEf, useRef: useRf, useState: useSt, useMemo } = React;

// Seeded RNG
function mulberry32(a) {
  return function() {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function GenThumb({ seed = 'a', kind = 'flow', accent = '#c2553a', ink = '#16140f', bg = '#f3efe6' }) {
  const ref = useRf(null);

  useEf(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 480, H = 320;
    c.width = W * dpr; c.height = H * dpr; ctx.scale(dpr, dpr);
    c.style.width = '100%'; c.style.height = '100%';

    const rand = mulberry32(hashStr(seed));
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    if (kind === 'flow') {
      // Flow field lines
      const N = 80;
      for (let i = 0; i < N; i++) {
        let x = rand() * W, y = rand() * H;
        ctx.strokeStyle = rand() > 0.85 ? accent : ink + '88';
        ctx.lineWidth = 0.6 + rand() * 0.8;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let s = 0; s < 60; s++) {
          const a = Math.sin(x * 0.015) * Math.cos(y * 0.018) * Math.PI * 2;
          x += Math.cos(a) * 2.5; y += Math.sin(a) * 2.5;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (kind === 'rings') {
      // Concentric rings, offset
      const cx = W * (0.4 + rand() * 0.2), cy = H * (0.4 + rand() * 0.2);
      for (let r = 8; r < 280; r += 8) {
        ctx.strokeStyle = (r % 24 === 0) ? accent : ink + (r > 200 ? '20' : '50');
        ctx.lineWidth = r % 24 === 0 ? 1.4 : 0.5;
        ctx.beginPath();
        ctx.arc(cx + Math.sin(r * 0.05) * 6, cy + Math.cos(r * 0.07) * 6, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (kind === 'grid') {
      // Dot/glyph grid
      const cols = 24, rows = 16;
      const cw = W / cols, ch = H / rows;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const x = i * cw + cw / 2, y = j * ch + ch / 2;
        const v = rand();
        ctx.fillStyle = v > 0.92 ? accent : ink + '44';
        if (v > 0.7) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5 + v * 2, 0, Math.PI * 2); ctx.fill();
        } else if (v > 0.5) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
      // Sweep highlight
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      const ys = H * (0.3 + rand() * 0.4);
      ctx.moveTo(0, ys);
      for (let x = 0; x < W; x += 4) ctx.lineTo(x, ys + Math.sin((x + seed.length * 30) * 0.02) * 18);
      ctx.stroke();
    } else if (kind === 'mesh') {
      // Triangulated mesh
      const pts = [];
      for (let i = 0; i < 28; i++) pts.push({ x: rand() * W, y: rand() * H });
      ctx.strokeStyle = ink + '55'; ctx.lineWidth = 0.5;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          if (dx * dx + dy * dy < 9000) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = rand() > 0.8 ? accent : ink;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (kind === 'stripes') {
      // Striped wave
      for (let i = 0; i < 80; i++) {
        ctx.strokeStyle = i === 12 || i === 40 ? accent : ink + '22';
        ctx.lineWidth = i === 12 || i === 40 ? 1.4 : 0.6;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 4) {
          const y = i * 4 + 8 + Math.sin((x + i * 12) * 0.018) * (4 + i * 0.15);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (kind === 'spectrum') {
      // Frequency bars
      const N = 60;
      const r2 = mulberry32(hashStr(seed) ^ 0x99);
      for (let i = 0; i < N; i++) {
        const h = 30 + r2() * 220;
        const x = 20 + i * ((W - 40) / N);
        ctx.fillStyle = i === 18 || i === 41 ? accent : ink + 'aa';
        ctx.fillRect(x, H - 40 - h, (W - 40) / N - 2, h);
      }
      // baseline
      ctx.strokeStyle = ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(20, H - 40); ctx.lineTo(W - 20, H - 40); ctx.stroke();
    }

    // grain overlay
    const img = ctx.getImageData(0, 0, W, H);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (rand() - 0.5) * 14;
      img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
    }
    ctx.putImageData(img, 0, 0);
  }, [seed, kind, accent, ink, bg]);

  return <canvas ref={ref} className="gen-thumb" />;
}

window.GenThumb = GenThumb;
