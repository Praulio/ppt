/* Clips del reel (escenas .clip): el video arranca al entrar a la escena, dentro del mismo clic o toque que avanzó
   (así iOS y el navegador permiten sonido), baja la música compartida mientras suena y se detiene al salir.
   Si el navegador bloquea el sonido (entrada directa por enlace), el siguiente clic o tecla reproduce el clip en vez de avanzar.
   Fuera de su escena el video suelta el archivo (memoria en iPhone).
   El hosting no entrega rangos de bytes y Safari/iOS los exige para video: cada clip se baja entero unas escenas antes
   y se reproduce como archivo local (igual que la música). Si aún no llegó, se usa la dirección directa. */
(() => {
  'use strict';
  const clips = [...document.querySelectorAll('.scene.clip')].map((s) => ({ s, v: s.querySelector('video'), bar: s.querySelector('.vbar b'), sub: s.querySelector('.vsub'),
    cues: (() => { const j = s.querySelector('script.cues'); try { return j ? JSON.parse(j.textContent) : []; } catch (e) { return []; } })() }));
  /* subtítulos en HTML (escena con .vsub y <script type="application/json" class="cues">[[ini, fin, "texto"], ...]) */
  const showSub = (c) => { if (!c.sub) return; const t = c.v.currentTime; const q = c.cues.find((x) => t >= x[0] && t < x[1]); const txt = q ? q[2] : '';
    if (c.sub.dataset.txt !== txt) { c.sub.dataset.txt = txt; c.sub.textContent = txt; c.sub.classList.toggle('on', !!txt); } };
  if (!clips.length) return;
  let active = null, blocked = null;
  const duck = (on) => { try { window.PPTMusic && PPTMusic.duck && PPTMusic.duck(on); } catch (e) { /* */ } };
  const blobs = new Map();
  const fetchClip = (c) => { const u = c.v.dataset.src; if (!blobs.has(u)) blobs.set(u, fetch(u).then((r) => (r.ok ? r.blob() : null)).then((b) => b && URL.createObjectURL(b)).catch(() => null)); };
  const ready = new Map();
  const srcOf = (c) => ready.get(c.v.dataset.src) || c.v.dataset.src;
  const prefetch = (i) => clips.forEach((c) => { const k = sceneIdx(c.s); if (k >= i && k <= i + 3) { fetchClip(c); blobs.get(c.v.dataset.src).then((u) => { if (u) ready.set(c.v.dataset.src, u); }); } });
  const sceneIdx = (s) => [...document.querySelectorAll('#stage .scene')].indexOf(s);
  const anyPlaying = () => clips.some((c) => !c.v.paused && !c.v.ended);

  function stop(c) {
    if (!c.v.paused) c.v.pause();
    c.s.classList.remove('blocked');
    if (c.v.getAttribute('src')) { c.v.removeAttribute('src'); c.v.load(); }
    if (c.bar) c.bar.style.width = '0';
    if (c.sub) { c.sub.dataset.txt = ''; c.sub.textContent = ''; c.sub.classList.remove('on'); }
  }
  function start(c) {
    /* Safari no arranca la descarga con play() si el video tiene preload="none": se pide la carga en el mismo gesto */
    if (!c.v.getAttribute('src')) { c.v.preload = 'auto'; c.v.setAttribute('src', srcOf(c)); c.v.load(); }
    else { try { c.v.currentTime = 0; } catch (e) { /* */ } }
    c.v.muted = false;
    const p = c.v.play();
    duck(true);
    if (p && p.catch) p.catch(() => { blocked = c; c.s.classList.add('blocked'); duck(false); });
  }
  clips.forEach((c) => {
    c.v.addEventListener('timeupdate', () => { if (c.bar && c.v.duration) c.bar.style.width = (100 * c.v.currentTime / c.v.duration) + '%'; showSub(c); });
    c.v.addEventListener('ended', () => { if (c.bar) c.bar.style.width = '100%'; if (!anyPlaying()) duck(false); });
    c.v.addEventListener('play', () => { blocked = null; c.s.classList.remove('blocked'); duck(true); });
  });

  document.addEventListener('scene', (e) => {
    const s = document.querySelectorAll('#stage .scene')[e.detail.i];
    const c = clips.find((x) => x.s === s) || null;
    prefetch(e.detail.i);
    clips.forEach((x) => { if (x !== c) stop(x); });
    if (c !== active || (c && c.v.paused)) { active = c; blocked = null; if (c) start(c); }
    if (!c) duck(false);
  });

  /* sonido bloqueado: el primer gesto reproduce el clip (fase de captura: antes que el motor y que la barra del celular) */
  const resume = (e) => {
    if (!blocked || !active || blocked !== active) return;
    if (e.target && e.target.closest && e.target.closest('.pm-full, .pm-btn, .pm-home, .pm-toast')) return;      // botones de la barra: no cuentan como «escuchar»
    if (e.type === 'keydown' && ![' ', 'ArrowRight', 'Enter', 'PageDown', 'ArrowDown'].includes(e.key)) return;
    e.stopImmediatePropagation(); e.preventDefault();
    const c = blocked; blocked = null; c.s.classList.remove('blocked');
    c.v.play().then(() => duck(true)).catch(() => { blocked = c; c.s.classList.add('blocked'); });
  };
  addEventListener('click', resume, true);
  addEventListener('keydown', resume, true);
  /* Espacio pausa también el clip (el motor pausa la animación) */
  addEventListener('keydown', (e) => {
    if (e.key !== ' ' || !active || blocked) return;
    if (active.v.paused) { active.v.play().catch(() => {}); } else { active.v.pause(); duck(false); }
  });
})();
