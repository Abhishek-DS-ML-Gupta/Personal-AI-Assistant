// Mobile AI client for Android APK: persists settings in localStorage, provides Gemini API key setup,
// in-app chat UI with ThinkingOrbs, and WebView speech synthesis / recognition.
(() => {
  'use strict';
  const KEY_STORE = 'mortassistant_mobile_v1';
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY_STORE) || '{}'); } catch { return {}; }
  };
  const save = (patch) => {
    const next = { ...load(), ...patch };
    try { localStorage.setItem(KEY_STORE, JSON.stringify(next)); } catch {}
    return next;
  };

  function speak(text) {
    if (!window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[*_`#]/g, ''));
      u.rate = 1.03;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function normalizeGeminiModel(raw) {
    let m = String(raw || '').trim();
    if (m.includes(':')) m = m.split(':').pop().trim();
    return /^gemini-[a-z0-9._-]+$/i.test(m) ? m : 'gemini-3.1-flash-lite';
  }

  async function callGemini(model, apiKey, body) {
    const clean = normalizeGeminiModel(model);
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(clean)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  }

  async function askGemini(prompt, state) {
    const cfg = load();
    const apiKey = (cfg.geminiKey || '').trim();
    if (!apiKey) throw new Error('Please paste your Gemini API key first.');
    const preferred = normalizeGeminiModel(cfg.model || state?.model?.id || (typeof state?.model === 'string' ? state.model : ''));
    const order = [preferred, 'gemini-3.1-flash-lite', 'gemini-3.8-flash'].filter((v, i, a) => v && a.indexOf(v) === i);
    const history = (cfg.chat || []).slice(-10).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));
    const body = {
      systemInstruction: {
        parts: [{
          text: `You are Mortassistant (${state?.name || 'Clover'}), a helpful, concise AI assistant. Always address the user as Abhishek Sir.`,
        }],
      },
      contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
    };
    let lastErr = 'Request failed';
    for (const model of order) {
      const { ok, status, data } = await callGemini(model, apiKey, body);
      if (ok) {
        const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
        return reply || 'Done.';
      }
      lastErr = data?.error?.message || `HTTP ${status}`;
      if (status !== 429 && status !== 404 && status !== 400) break;
    }
    throw new Error(lastErr);
  }

  let busy = false;

  function renderHome(el, state, onRefresh) {
    const cfg = load();
    const chat = cfg.chat || [];
    const hasKey = !!(cfg.geminiKey || '').trim();

    if (!hasKey) {
      const inp = el('input', {
        className: 'px field',
        type: 'password',
        placeholder: 'Paste Gemini API key (AIza...)',
        style: 'width:100%;padding:10px 12px;margin-top:8px;',
      });
      const err = el('p', { className: 'empty', style: 'color:var(--danger);margin-top:6px;', hidden: true });
      const saveBtn = el('button', {
        className: 'px btn primary',
        type: 'button',
        textContent: 'Connect Gemini & Start',
        style: 'margin-top:10px;',
        on: {
          click: () => {
            const k = inp.value.trim();
            if (!k) { err.textContent = 'Enter a valid Gemini API key.'; err.hidden = false; return; }
            save({ geminiKey: k });
            onRefresh();
          },
        },
      });
      return [
        el('div', { className: 'px group', style: 'padding:14px;' },
          el('div', { className: 'ghead' },
            el('h2', { textContent: 'Setup Mortassistant' }),
            el('p', { textContent: 'Enter your Google AI Studio Gemini API key to chat on Android.' })),
          inp, err, saveBtn),
      ];
    }

    const msgs = el('div', {
      className: 'px',
      style: 'padding:12px;display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow-y:auto;',
    }, chat.length
      ? chat.map((m) => el('div', {
          style: `align-self:${m.role === 'user' ? 'flex-end' : 'flex-start'};max-width:86%;padding:8px 12px;border-radius:12px;font-size:12.5px;line-height:1.45;${m.role === 'user' ? 'background:var(--accent);color:#fff;' : 'background:rgba(255,255,255,0.85);border:1px solid var(--line);color:var(--ink);'}`,
          textContent: m.text,
        }))
      : el('p', { className: 'empty', textContent: 'Hi Abhishek Sir! Ask me anything below.' }));

    const input = el('input', {
      className: 'px field',
      type: 'text',
      placeholder: 'Ask Mortassistant...',
      style: 'flex:1;min-width:0;padding:10px 12px;',
    });
    const statusRow = el('div', { style: 'display:flex;align-items:center;gap:8px;', hidden: !busy },
      el('span', { className: 'led busy' }),
      el('span', { style: 'font-size:11px;color:var(--ink-3);', textContent: 'Thinking...' }));

    const sendMsg = async () => {
      const q = input.value.trim();
      if (!q || busy) return;
      input.value = '';
      busy = true;
      const next = [...(load().chat || []), { role: 'user', text: q }];
      save({ chat: next });
      onRefresh();
      try {
        const reply = await askGemini(q, state);
        const done = [...(load().chat || []), { role: 'assistant', text: reply }];
        save({ chat: done });
        if (state?.replies !== 'text') speak(reply);
      } catch (e) {
        const done = [...(load().chat || []), { role: 'assistant', text: `Error: ${e.message}` }];
        save({ chat: done });
      } finally {
        busy = false;
        onRefresh();
      }
    };

    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendMsg(); } });

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = SR ? el('button', {
      className: 'px btn ghost',
      type: 'button',
      textContent: 'Mic',
      on: {
        click: () => {
          const r = new SR();
          r.lang = 'en-US';
          r.onresult = (ev) => {
            const t = ev.results?.[0]?.[0]?.transcript;
            if (t) { input.value = t; sendMsg(); }
          };
          r.start();
        },
      },
    }) : null;

    const sendBtn = el('button', { className: 'px btn primary', type: 'button', textContent: 'Send', on: { click: sendMsg } });
    const clearBtn = chat.length ? el('button', {
      className: 'link',
      type: 'button',
      textContent: 'Clear',
      on: { click: () => { save({ chat: [] }); onRefresh(); } },
    }) : null;
    const keyBtn = el('button', {
      className: 'link',
      type: 'button',
      textContent: 'Change Key',
      on: { click: () => { save({ geminiKey: '' }); onRefresh(); } },
    });

    return [
      el('div', { className: 'group', style: 'gap:10px;' },
        msgs,
        statusRow,
        el('div', { style: 'display:flex;gap:8px;align-items:center;' }, input, micBtn, sendBtn),
        el('div', { style: 'display:flex;gap:14px;align-items:center;' }, clearBtn, keyBtn)),
    ];
  }

  window.MortMobile = { load, save, renderHome };
})();
