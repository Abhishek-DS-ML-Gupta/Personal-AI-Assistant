// ThinkingOrbs: 7 animated orb states (working, searching, solving, listening, connecting, composing, breathing)
// matching the milky modern shiny glass UI.
(() => {
  'use strict';
  const STATES = ['working', 'searching', 'solving', 'listening', 'connecting', 'composing', 'breathing'];
  const PALETTES = {
    working: ['#38bdf8', '#0284c7'],
    searching: ['#22d3ee', '#0ea5e9'],
    solving: ['#818cf8', '#4f46e5'],
    listening: ['#34d399', '#059669'],
    connecting: ['#60a5fa', '#2563eb'],
    composing: ['#a78bfa', '#7c3aed'],
    breathing: ['#7dd3fc', '#0ea5e9'],
  };

  function inferState(text) {
    const s = String(text || '').toLowerCase();
    if (/search|look|find|web|fetch|browse|read/.test(s)) return 'searching';
    if (/solv|calculat|think|analy|reason|plan|debug/.test(s)) return 'solving';
    if (/listen|hear|mic|voice/.test(s)) return 'listening';
    if (/connect|open|call|sync|wait/.test(s)) return 'connecting';
    if (/compos|writ|draft|generat|creat/.test(s)) return 'composing';
    if (/work|run|build|exec|edit/.test(s)) return 'working';
    return 'breathing';
  }

  function drawCanvas(ctx, cx, cy, size, state = 'breathing', t = 0) {
    const st = STATES.includes(state) ? state : 'breathing';
    const [c1, c2] = PALETTES[st];
    const r = size * 0.38;
    ctx.save();
    ctx.translate(cx, cy);

    // Outer ambient glow
    const breathe = st === 'breathing' ? 1 + Math.sin(t * 2.2) * 0.12 : 1 + Math.sin(t * 4.5) * 0.06;
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.45 * breathe);
    glow.addColorStop(0, c1 + '55');
    glow.addColorStop(1, c1 + '00');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.45 * breathe, 0, Math.PI * 2);
    ctx.fill();

    // State-specific orbital / ring motion
    ctx.lineCap = 'round';
    if (st === 'searching') {
      const a = t * 3.4;
      ctx.strokeStyle = c1;
      ctx.lineWidth = Math.max(1.5, size * 0.08);
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.15, a, a + Math.PI * 0.75);
      ctx.stroke();
    } else if (st === 'working' || st === 'solving') {
      const n = st === 'solving' ? 3 : 2;
      ctx.strokeStyle = c1;
      ctx.lineWidth = Math.max(1.5, size * 0.075);
      for (let i = 0; i < n; i++) {
        const a = t * (st === 'solving' ? 2.6 : 3.2) + (i * Math.PI * 2) / n;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.16, a, a + Math.PI * 0.45);
        ctx.stroke();
      }
    } else if (st === 'listening' || st === 'connecting') {
      const phase = (t * (st === 'listening' ? 1.8 : 1.3)) % 1;
      ctx.strokeStyle = c1;
      ctx.globalAlpha *= 1 - phase;
      ctx.lineWidth = Math.max(1.2, size * 0.06);
      ctx.beginPath();
      ctx.arc(0, 0, r * (0.95 + phase * 0.45), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (st === 'composing') {
      for (let i = 0; i < 3; i++) {
        const a = t * 3.0 + (i * Math.PI * 2) / 3;
        ctx.fillStyle = i === 0 ? '#ffffff' : c1;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12, Math.max(1.2, size * 0.065), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Core glossy orb
    const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.1, 0, 0, r * breathe);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.35, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r * breathe, 0, Math.PI * 2);
    ctx.fill();

    // Specular rim
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  window.ThinkingOrbs = { STATES, inferState, drawCanvas };
})();
