// Son du lieu, joué à l'ouverture de sa fiche (mise en scène Photo + cartel).
// sons/<id>.mp3 s'il existe (ou p.son ; embarqué en data URI par bundle.py). Sinon, maquette sonore générée selon
// le statut — cloche et bourdon pour ce qui dure, rumeur et bombe de peinture pour ce qui passe — signalée comme telle.
// Pas d'import local (contrainte de tools/bundle.py).

const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const fmtDate = d => { const [y, m] = String(d || '').split('-'); return y ? (m ? `${MOIS[+m - 1]} ${y}` : y) : ''; };

// ── moteur : enregistrement s'il existe, sinon maquette générée selon le statut
function createSound() {
  let ac = null, cur = null, analyser = null;
  const ensure = () => {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    if (!analyser) { analyser = ac.createAnalyser(); analyser.fftSize = 512; analyser.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  const noise = (secs, brown) => {
    const b = ac.createBuffer(1, ac.sampleRate * secs, ac.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; d[i] = brown ? (last = (last + 0.02 * w) / 1.02) * 3.5 : w; }
    return b;
  };
  // maquette : la cloche et le bourdon pour ce qui dure, la rumeur et la bombe pour ce qui passe
  function synth(statut, out) {
    const nodes = [], timers = [];
    const keep = n => (nodes.push(n), n);
    if (statut !== 'dure') {
      const src = keep(ac.createBufferSource()); src.buffer = noise(4, true); src.loop = true;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
      const g = ac.createGain(); g.gain.value = statut === 'passe' ? 0.5 : 0.28;
      src.connect(lp).connect(g).connect(out); src.start();
      const spray = () => {
        const s = keep(ac.createBufferSource()); s.buffer = noise(1.2, false);
        const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600 + Math.random() * 2400; bp.Q.value = 0.9;
        const gg = ac.createGain(), t = ac.currentTime, len = 0.25 + Math.random() * 0.8;
        gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(0.09, t + 0.03); gg.gain.setValueAtTime(0.09, t + len); gg.gain.linearRampToValueAtTime(0, t + len + 0.08);
        s.connect(bp).connect(gg).connect(out); s.start(t); s.stop(t + len + 0.1);
        timers.push(setTimeout(spray, (statut === 'passe' ? 1800 : 4500) + Math.random() * 3500));
      };
      timers.push(setTimeout(spray, 900));
    }
    if (statut !== 'passe') {
      for (const fq of [73.4, 110]) {
        const o = keep(ac.createOscillator()); o.frequency.value = fq;
        const g = ac.createGain(); g.gain.value = statut === 'dure' ? 0.05 : 0.025;
        o.connect(g).connect(out); o.start();
      }
      const bell = () => {
        const t = ac.currentTime;
        for (const [k, a] of [[1, 0.16], [2.76, 0.07], [5.4, 0.035]]) {
          const o = keep(ac.createOscillator()); o.frequency.value = 196 * k;
          const g = ac.createGain(); g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5 / k ** 0.3);
          o.connect(g).connect(out); o.start(t); o.stop(t + 5);
        }
        timers.push(setTimeout(bell, statut === 'dure' ? 6500 : 11000));
      };
      timers.push(setTimeout(bell, 400));
    }
    return () => { timers.forEach(clearTimeout); nodes.forEach(n => { try { n.stop(); } catch {} }); };
  }
  function play(p, src) {
    stop();
    ensure();
    const out = ac.createGain(); out.gain.setValueAtTime(0, ac.currentTime); out.gain.linearRampToValueAtTime(1, ac.currentTime + 0.8); out.connect(analyser);
    let kill;
    if (src) {
      const a = new Audio(src); a.loop = true; a.crossOrigin = 'anonymous';
      ac.createMediaElementSource(a).connect(out); a.play().catch(() => {});
      kill = () => a.pause();
    } else kill = synth(p.statut, out);
    cur = { out, kill };
  }
  function stop() {
    if (!cur) return;
    const { out, kill } = cur; cur = null;
    out.gain.cancelScheduledValues(ac.currentTime); out.gain.setValueAtTime(out.gain.value, ac.currentTime); out.gain.linearRampToValueAtTime(0, ac.currentTime + 0.5);
    setTimeout(() => { kill(); out.disconnect(); }, 600);
  }
  return { play, stop, get playing() { return !!cur; }, get analyser() { return analyser; } };
}
const sound = createSound();
// un enregistrement existe-t-il ? (fichier local ou embarqué par bundle.py)
const sonSrc = p => p.son || window.SONS?.[`sons/${p.id}.mp3`] || (window.PHOTOS ? null : `sons/${p.id}.mp3`);
const exists = new Map();
function probe(url) {
  if (!url) return Promise.resolve(false);
  if (url.startsWith('data:')) return Promise.resolve(true);
  if (!exists.has(url)) exists.set(url, fetch(url, { method: 'HEAD' }).then(r => r.ok).catch(() => false));
  return exists.get(url);
}


export function createSon() {
  let enabled = true, raf = 0, token = 0, btn = null;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const setBtn = on => { if (btn) { btn.setAttribute('aria-pressed', on); btn.textContent = on ? '❚❚' : '▶'; } };
  function stop() { token++; sound.stop(); setBtn(false); cancelAnimationFrame(raf); }
  // ajoute le lecteur sous le cartel ; joue tout de suite si le son est activé
  function attach(parent, p) {
    stop();
    const my = token;
    const el = document.createElement('section');
    el.className = 'son'; el.setAttribute('aria-label', 'Son du lieu');
    el.innerHTML = `<h3>Le son du lieu</h3><button aria-pressed="false" aria-label="Écouter le lieu">▶</button><canvas width="600" height="80" aria-hidden="true"></canvas><p>…</p>`;
    parent.appendChild(el);
    btn = el.querySelector('button');
    const note = el.querySelector('p'), wave = el.querySelector('canvas'), g = wave.getContext('2d'), buf = new Uint8Array(256);
    let src = null;
    const start = () => { sound.play(p, src); setBtn(true); };
    btn.onclick = () => sound.playing ? (sound.stop(), setBtn(false)) : start();
    probe(sonSrc(p)).then(ok => {
      if (my !== token) return;
      src = ok ? sonSrc(p) : null;
      note.textContent = ok ? `Enregistré sur place${p.sonDate ? ' · ' + fmtDate(p.sonDate) : ''}`
        : `Maquette sonore générée, à remplacer par 20 s enregistrées sur place (sons/${p.id}.mp3).`;
      if (enabled) start();
    });
    const draw = () => {
      raf = requestAnimationFrame(draw);
      g.clearRect(0, 0, 600, 80);
      g.strokeStyle = css('--rule'); g.lineWidth = 1; g.beginPath(); g.moveTo(0, 40); g.lineTo(600, 40); g.stroke();
      if (!sound.playing || !sound.analyser) return;
      sound.analyser.getByteTimeDomainData(buf);
      g.strokeStyle = css('--minium'); g.lineWidth = 2; g.beginPath();
      buf.forEach((v, k) => { const x = k / 255 * 600, y = 40 + (v - 128) / 128 * 70; k ? g.lineTo(x, y) : g.moveTo(x, y); });
      g.stroke();
    };
    draw();
  }
  return { attach, stop, setEnabled(v) { enabled = v; if (!v) { sound.stop(); setBtn(false); } } };
}
