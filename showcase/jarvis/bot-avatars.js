// BotAvatars: 8 glossy SVG avatar shapes (Clover, Flower, Star, Ghost, Mech, Circle, Hexagon, Square)
// with default and working states for the milky modern UI.
(() => {
  'use strict';
  const SHAPES = {
    clover: '<path d="M50 14c10 0 18 7 18 16 9 0 18 8 18 18s-9 18-18 18c0 9-8 18-18 18s-18-9-18-18c-9 0-18-8-18-18s9-18 18-18c0-9 8-16 18-16z"/>',
    flower: '<path d="M50 10c7 0 12 6 13 13 6-4 14-2 18 4 4 6 2 14-4 18 7 1 13 6 13 13s-6 12-13 13c6 4 8 12 4 18-4 6-12 8-18 4-1 7-6 13-13 13s-12-6-13-13c-6 4-14 2-18-4-4-6-2-14 4-18-7-1-13-6-13-13s6-12 13-13c-6-4-8-12-4-18 4-6 12-8 18-4 1-7 6-13 13-13z"/>',
    star: '<path d="M50 10l11 23 25 3-18 18 4 25-22-12-22 12 4-25-18-18 25-3z" stroke-linejoin="round"/>',
    ghost: '<path d="M20 48c0-18 13-32 30-32s30 14 30 32v32c0 4-5 6-8 3l-6-5-7 6c-3 3-7 3-10 0l-7-6-6 5c-3 3-8 1-8-3V48z"/>',
    mech: '<rect x="46" y="8" width="8" height="10" rx="4"/><rect x="14" y="40" width="8" height="22" rx="4"/><rect x="78" y="40" width="8" height="22" rx="4"/><rect x="20" y="20" width="60" height="60" rx="16"/>',
    circle: '<circle cx="50" cy="50" r="36"/>',
    hexagon: '<polygon points="50,12 84,31 84,69 50,88 16,69 16,31" stroke-linejoin="round"/>',
    square: '<rect x="16" y="16" width="68" height="68" rx="18"/>',
  };

  const COLORS = {
    clover: ['#38bdf8', '#0284c7'],
    flower: ['#f472b6', '#db2777'],
    star: ['#fbbf24', '#d97706'],
    ghost: ['#a78bfa', '#7c3aed'],
    mech: ['#34d399', '#059669'],
    circle: ['#60a5fa', '#2563eb'],
    hexagon: ['#2dd4bf', '#0d9488'],
    square: ['#818cf8', '#4f46e5'],
  };

  function create(type, { working = false, className = '' } = {}) {
    const t = SHAPES[type] ? type : 'clover';
    const [c1, c2] = COLORS[t];
    const uid = `${t}-${Math.random().toString(36).slice(2, 7)}`;
    const wrap = document.createElement('span');
    wrap.className = `bot-avatar ${working ? 'is-working' : 'is-default'} ${className}`.trim();
    wrap.dataset.botType = t;
    wrap.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="bg-${uid}" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <linearGradient id="sh-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.65"/>
          <stop offset="55%" stop-color="#ffffff" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g fill="url(#bg-${uid})" stroke="rgba(255,255,255,0.9)" stroke-width="2.5">${SHAPES[t]}</g>
      <g fill="url(#sh-${uid})" style="mix-blend-mode:screen">${SHAPES[t]}</g>
      <g class="bot-eyes" fill="#ffffff">
        <ellipse cx="39" cy="49" rx="4.5" ry="6.5"/>
        <ellipse cx="61" cy="49" rx="4.5" ry="6.5"/>
      </g>
    </svg>`;
    return wrap;
  }

  function drawCanvas(ctx, cx, cy, r, type, st = {}) {
    const t = SHAPES[type] ? type : 'clover';
    const [c1, c2] = COLORS[t];
    const size = Math.max(18, r * 2.1);
    const scale = size / 100;
    const pulse = st.working ? 1 + Math.sin((st.t || 0) * 6) * 0.05 : 1 + Math.sin((st.t || 0) * 2) * 0.02;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale * pulse, scale * pulse);
    ctx.translate(-50, -50);
    ctx.shadowColor = st.working ? c1 : 'rgba(15, 23, 42, 0.22)';
    ctx.shadowBlur = st.working ? 18 : 12;
    ctx.shadowOffsetY = 4;

    const p = new Path2D();
    if (t === 'circle') p.arc(50, 50, 36, 0, Math.PI * 2);
    else if (t === 'square') p.roundRect(16, 16, 68, 68, 18);
    else if (t === 'hexagon') {
      const pts = [[50, 12], [84, 31], [84, 69], [50, 88], [16, 69], [16, 31]];
      p.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]);
      p.closePath();
    } else if (t === 'mech') {
      p.roundRect(46, 8, 8, 10, 4);
      p.roundRect(14, 40, 8, 22, 4);
      p.roundRect(78, 40, 8, 22, 4);
      p.roundRect(20, 20, 60, 60, 16);
    } else {
      const d = SHAPES[t].match(/d="([^"]+)"/)?.[1];
      if (d) p.addPath(new Path2D(d));
    }

    const grad = ctx.createLinearGradient(15, 10, 85, 90);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fill(p);

    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.stroke(p);

    const shine = ctx.createLinearGradient(0, 10, 0, 75);
    shine.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
    shine.addColorStop(0.55, 'rgba(255, 255, 255, 0.05)');
    shine.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = shine;
    ctx.fill(p);

    const ex = (st.lookX || 0) * 3.5 + (st.working ? Math.sin((st.t || 0) * 7) * 2.5 : 0);
    const ey = (st.lookY || 0) * 2.5;
    const eyeH = st.open === 0 ? 1.2 : 6.5;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(39 + ex, 49 + ey, 4.5, eyeH, 0, 0, Math.PI * 2);
    ctx.ellipse(61 + ex, 49 + ey, 4.5, eyeH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  window.BotAvatars = { TYPES: Object.keys(SHAPES), create, drawCanvas };
})();
