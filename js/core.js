// State, language, sound, channel changes and navigation.
window.TGApp = (() => {
  const $ = (s, root = document) => root.querySelector(s);
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('tgw:' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('tgw:' + k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const state = {
    lang: store.get('lang', 'ta'), name: store.get('name', ''), picks: new Set(store.get('picks', [])),
    hexes: new Set(store.get('hexes', [])), done: new Set(store.get('done', [])), on: false, freed: false, at: 0, sound: store.get('sound', true), finished: store.get('finished', false) || new URLSearchParams(location.search).has('all'), // ?all opens every channel at once
  };
  const HEXES = 5;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [];
  let cleanup = null, busy = false;

  const t = (ta, en) => (state.lang === 'ta' ? ta : en);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const num = n => Math.round(n).toLocaleString('en-IN');
  // Views the way each reader says them: கோடி and லட்சம், or M and K.
  const views = n => state.lang === 'ta'
    ? (n >= 1e7 ? `${(n / 1e7).toFixed(1)} கோடி` : n >= 1e5 ? `${(n / 1e5).toFixed(1)} லட்சம்` : num(n))
    : (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 1 : 2)}M` : `${Math.round(n / 1e3)}K`);
  const MONTHS = { ta: ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  const month = m => MONTHS[state.lang][m];
  const day = iso => { const [, m, d] = iso.slice(0, 10).split('-').map(Number); return `${month(m - 1)} ${d}`; };

  /* Sound: small synthesised effects. On by default, with a switch in the corner. */
  let ctx;
  const audio = () => { ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  function tone(from, to, len, type = 'square', vol = 0.06, delay = 0) {
    if (!state.sound) return;
    const c = audio(), o = c.createOscillator(), g = c.createGain(), at = c.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g).connect(c.destination); o.start(at); o.stop(at + len);
  }
  function hiss(len, vol = 0.05, pass = 'highpass', freq = 1200, delay = 0) {
    if (!state.sound) return;
    const c = audio(), b = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * vol * (1 - i / d.length);
    const s = c.createBufferSource(), f = c.createBiquadFilter();
    f.type = pass; f.frequency.value = freq; s.buffer = b; s.connect(f).connect(c.destination); s.start(c.currentTime + delay);
  }
  const sfx = {
    tap: () => tone(520, 700, 0.07), bad: () => tone(300, 90, 0.35, 'sawtooth'),
    good: () => [523, 659, 784].forEach((f, i) => tone(f, f, 0.16, 'triangle', 0.12, i * 0.09)),
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.25, 'triangle', 0.14, i * 0.11)),
    boing: () => { tone(180, 520, 0.12, 'triangle', 0.16); tone(520, 160, 0.3, 'triangle', 0.14, 0.12); },
    noise: () => hiss(0.25, 0.05, 'highpass', 200),
    // Changing channel on an old TV: the knob clunks, static bursts, the new picture settles.
    channel: () => {
      hiss(0.03, 0.5, 'bandpass', 1800); tone(190, 55, 0.11, 'triangle', 0.4); hiss(0.03, 0.35, 'bandpass', 1300, 0.07);
      hiss(0.36, 0.26, 'bandpass', 2600, 0.08); tone(320, 640, 0.13, 'triangle', 0.12, 0.34);
    },
    rip: (n = 1) => { for (let i = 0; i < n; i++) hiss(0.07, 0.22, 'highpass', 2200 + Math.random() * 1500, i * 0.06); },
    scream: () => { tone(600, 1500, 0.16, 'sawtooth', 0.09); tone(1500, 380, 0.55, 'sawtooth', 0.09, 0.16); },
    drum: () => { for (let i = 0; i < 7; i++) { tone(150, 50, 0.16, 'triangle', 0.4, i * 0.17); hiss(0.04, 0.3, 'bandpass', 900, i * 0.17); } [0.2, 0.7, 1.2].forEach(d => tone(1320, 1300, 0.7, 'sine', 0.12, d)); },
    siren: () => { for (let i = 0; i < 4; i++) tone(i % 2 ? 620 : 880, i % 2 ? 880 : 620, 0.22, 'square', 0.05, i * 0.22); },
    creak: () => { tone(55, 170, 0.8, 'sawtooth', 0.07); tone(170, 80, 0.5, 'sawtooth', 0.06, 0.8); hiss(0.12, 0.2, 'lowpass', 300, 1.3); },
    chime: (step = 0) => tone(440 * 2 ** (step / 12), 440 * 2 ** (step / 12), 0.5, 'sine', 0.12),
    whoosh: () => hiss(0.22, 0.16, 'bandpass', 900),
  };

  /* Real voices. A clip plays inside a box on the page: from sounds/ if a file was put there, else from YouTube.
     YouTube needs its picture to stay on screen while it plays, so the box is always a visible TV. */
  let ytReady;
  const youtube = () => (ytReady ??= new Promise((ok, bad) => {
    window.onYouTubeIframeAPIReady = () => ok(window.YT);
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { ytReady = null; bad(new Error('offline')); }; document.head.append(s);
  }));
  // `first` is the video to have waiting in the box, so it is never an empty picture.
  function screen(box, first) {
    let player, making, done, audio, dead = false, turn = 0;
    const finish = () => { box.classList.remove('playing', 'tuning'); const f = done; done = null; f?.(); };
    const make = () => (making ??= youtube().then(YT => new Promise(ok => {
      if (dead) return;
      const spot = document.createElement('div'); box.append(spot);
      const mine = new YT.Player(spot, {
        ...(first && { videoId: first }), host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', playerVars: { playsinline: 1, rel: 0, controls: 0, disablekb: 1, iv_load_policy: 3 },
        events: {
          onReady: () => { player = mine; ok(); }, onError: () => { toast(t('Clip வரல. Internet இருக்கா பாரு', 'The clip did not load. Check your internet')); finish(); },
          onStateChange: e => { if (e.data === 1) box.classList.replace('tuning', 'playing'); if (e.data === 0 && box.classList.contains('playing')) finish(); }, // a late 'ended' from the clip before must not close this one
        },
      });
    }))).catch(() => { making = null; throw new Error('offline'); });
    make().catch(() => {}); // get ready early, so the first tap answers fast
    return {
      async play(id, from, to, then) {
        const mine = ++turn; audio?.pause(); done = then;
        const file = `${id}_${from}.mp3`;
        if (window.TG_SOUNDS?.includes(file)) { player?.stopVideo(); audio = new Audio(`sounds/${file}`); audio.onended = finish; audio.play().catch(finish); return; }
        box.classList.remove('playing'); box.classList.add('tuning');
        try { await make(); } catch { toast(t('Clip வரல. Internet இருக்கா பாரு', 'The clip did not load. Check your internet')); finish(); return; }
        if (dead || mine !== turn) return;
        player.loadVideoById({ videoId: id, startSeconds: from, endSeconds: to });
        // Some phones block autoplay. Show YouTube's own play button then, but not while a slow connection is still loading.
        const look = () => { if (dead || mine !== turn) return; if (player.getPlayerState() === 3) setTimeout(look, 1000); else box.classList.replace('tuning', 'playing'); };
        setTimeout(look, 6000);
      },
      stop() { turn++; audio?.pause(); done = null; player?.stopVideo(); box.classList.remove('playing', 'tuning'); },
      close() { dead = true; turn++; audio?.pause(); player?.destroy(); },
    };
  }
  // The same thing as a small TV over the page, for channels with no TV of their own.
  function clip(id, from = 0, to = 0, note = '') {
    $('.player .shut')?.click();
    const el = document.createElement('div');
    el.className = 'player';
    el.innerHTML = `<div class="frame clipbox"></div><p>${esc(note)}</p><button class="shut" type="button" aria-label="${t('மூடு', 'Close')}">✕</button>`;
    $('#stage').append(el);
    const tv = screen($('.frame', el), id), shut = () => { tv.close(); el.remove(); };
    $('.shut', el).onclick = shut; $('.shut', el).focus({ preventScroll: true });
    tv.play(id, from, to, shut);
  }

  function toast(text) {
    $('.toast')?.remove();
    const el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = text;
    $('#stage').append(el);
    setTimeout(() => el.remove(), 2600);
  }
  function burst(glyphs = ['🧡', '🖤']) {
    if (calm.matches) return;
    for (let i = 0; i < 18; i++) {
      const s = document.createElement('i');
      s.className = 'bit'; s.textContent = glyphs[i % glyphs.length];
      s.style.cssText = `left:${10 + Math.random() * 80}%;animation-delay:${Math.random() * 0.4}s;font-size:${16 + Math.random() * 18}px`;
      $('#stage').append(s); setTimeout(() => s.remove(), 2600);
    }
  }
  const hexSpot = id => `<button type="button" class="secret ${state.hexes.has(id) ? 'found' : ''}" data-hex="${id}" aria-label="${t('மறைந்திருக்கும் hexagon', 'Hidden hexagon')}"></button>`;
  // A note over the page with one button. `then` runs when it is closed.
  function popup(html, label, then) {
    $('.notice')?.remove();
    const el = document.createElement('div');
    el.className = 'notice'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div>${html}<button class="cta" type="button">${label}</button></div>`;
    $('#stage').append(el); sfx.good();
    $('.cta', el).onclick = () => { el.remove(); then?.(); };
    $('.cta', el).focus({ preventScroll: true });
  }
  let told = false;
  function secret(then) {
    told = true;
    const n = state.hexes.size;
    popup(n === HEXES
      ? `<p class="bighex gold"></p><h3>${t('அஞ்சும் கிடைச்சாச்சு!', 'You have all five!')}</h3><p>${t('உன் ரசிகர் card இப்போ தங்கம் 👑', 'Your fan card is gold now 👑')}</p>`
      : `<p class="bighex"></p><h3>${state.name ? t(`${esc(state.name)}, உனக்கு மட்டும் ஒரு ரகசியம் 🤫`, `${esc(state.name)}, a secret just for you 🤫`) : t('ஒரு ரகசியம் சொல்றேன், கேளு 🤫', 'Let me tell you a secret 🤫')}</h3><p>${t(`${scenes.length} channel-ல ${HEXES} இடத்துல இந்த மாதிரி மங்கலான hexagon ஒளிஞ்சிருக்கு. போற வழியில கண்ணுல பட்டா விடாத, தட்டு!`, `${HEXES} faint hexagons like this one are hiding across the ${scenes.length} channels. Tap every one you spot on the way!`)}</p><p><b>${t('அஞ்சும் கிடைச்சா உன் ரசிகர் card தங்கமா மாறும் 👑', 'Find all five and your fan card turns gold 👑')}</b></p><p>${t('இதுவரை:', 'So far:')} ${n}/${HEXES}</p>`,
    t('சரி சாமி!', 'Got it!'), then);
  }
  const secretOnce = then => (told || state.hexes.size === HEXES ? then() : secret(then));
  function findHex(btn) {
    const id = btn.dataset.hex;
    if (state.hexes.has(id)) return;
    state.hexes.add(id); store.set('hexes', [...state.hexes]); btn.classList.add('found'); sfx.good(); chrome();
    if (state.hexes.size === HEXES) { burst(['👑', '🧡']); secret(); } else toast(t(`கண்டுபிடிச்சுட்ட! ரகசிய hexagon ${state.hexes.size}/${HEXES}`, `You found one! Secret hexagon ${state.hexes.size}/${HEXES}`));
  }

  function snow() {
    const c = $('#static'), g = c.getContext('2d'), img = g.createImageData(c.width, c.height);
    for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0);
  }
  async function change(swap) {
    if (busy) return;
    $('.guide')?.remove();
    busy = true; sfx.channel();
    const c = $('#static'); c.classList.add('show');
    if (calm.matches) swap();
    else for (let i = 0; i < 7; i++) { snow(); if (i === 3) swap(); await new Promise(r => setTimeout(r, 42)); }
    c.classList.remove('show'); busy = false;
  }

  // A channel opens the next one only when its own job is done. After the first full round, everything is open. A name is always needed.
  const passed = i => (scenes[i].id !== 'tv' || !!state.name) && (state.finished || state.done.has(scenes[i].id));
  const stolen = () => state.on && scenes[state.at].id === 'rowdy' && !state.freed;
  function complete(id, quiet = false) {
    if (state.done.has(id)) return;
    state.done.add(id); store.set('done', [...state.done]); chrome();
    if (!quiet && !state.finished) toast(t(`CH ${String(state.at + 1).padStart(2, '0')} முடிச்சாச்சு! அடுத்த channel திறந்திருக்கு ▶`, `CH ${String(state.at + 1).padStart(2, '0')} done! The next channel is open ▶`));
  }
  function nag() { sfx.bad(); toast(scenes[state.at].todo?.() || t('முதல்ல இந்த channel-ஐ முடி!', 'Finish this channel first!')); }
  function chrome() {
    const s = scenes[state.at], stage = $('#stage');
    document.documentElement.lang = state.lang;
    stage.dataset.mood = s.mood || 'day';
    document.body.dataset.mood = s.mood || 'day';
    $('#progress').innerHTML = scenes.map((_, i) => `<i class="${i < state.at ? 'done' : i === state.at ? 'now' : ''}"></i>`).join('');
    $('#progress').setAttribute('aria-label', t(`${scenes.length}-ல் ${state.at + 1}`, `${state.at + 1} of ${scenes.length}`));
    $('#channel').innerHTML = `<small>CH ${String(state.at + 1).padStart(2, '0')} ${state.finished ? '☰' : ''}</small>${s.title()}`;
    $('#lang').textContent = t('English', 'தமிழ்');
    $('#sound').textContent = state.sound ? '🔊' : '🔇';
    $('#sound').setAttribute('aria-label', state.sound ? t('சத்தத்தை நிறுத்து', 'Turn sound off') : t('சத்தத்தை போடு', 'Turn sound on'));
    $('#prev').setAttribute('aria-label', t('முந்தைய channel', 'Previous channel'));
    $('#next').setAttribute('aria-label', t('அடுத்த channel', 'Next channel'));
    $('#prev').classList.toggle('gone', state.at === 0);
    const open = passed(state.at), next = $('#next');
    next.classList.toggle('gone', (state.at === 0 && !state.on) || state.at === scenes.length - 1);
    next.classList.toggle('shutted', !open); next.classList.toggle('ready', open && !state.finished); next.textContent = open ? '▶' : '🔒';
    $('#hexes').hidden = !state.on; $('#hexes').innerHTML = `<i class="hexa"></i> ${state.hexes.size}/${HEXES}`; $('#hexes').setAttribute('aria-label', t('ரகசிய hexagon', 'Secret hexagons'));
    clicker.paint();
    $('.remote').classList.toggle('gone', state.at === 0 && !state.on);
    $('#channel').setAttribute('aria-label', `CH ${state.at + 1} ${s.title()}. ${t('எல்லா channel-உம்', 'All channels')}`);
  }
  /* No scrolling: shrink a channel until it fits its space. It only shrinks while a channel is open, so buttons do not jump about.
     Phones stop at 80%, where small text and buttons are still easy to use, and scroll the little that is left. */
  let fitted = 1, fitSoon;
  function fit(fresh) {
    const el = $('#scene'), least = matchMedia('(min-width:700px)').matches ? 0.5 : 0.8;
    const use = z => { fitted = z; el.style.zoom = z; el.style.setProperty('--fit', z); };
    const over = () => el.scrollHeight > el.clientHeight;
    if (fresh) use(1);
    while (over() && fitted > least) use(Math.max(least, +(fitted - 0.02).toFixed(2)));
  }
  // Ticket halves swing and fly past the edge while torn, which would count as overflow. That channel calls fit itself.
  const refit = () => { fitSoon ??= setTimeout(() => { fitSoon = null; if (!$('#scene .ticket')) fit(); }, 60); };

  function render() {
    cleanup?.(); cleanup = null; $('.player .shut')?.click();
    const el = $('#scene'), s = scenes[state.at];
    el.className = `scene s-${s.id}`; el.scrollTop = 0;
    // Word joiner keeps Tamil endings on the same line as the English word: "remote-ஐ".
    el.innerHTML = s.html().replace(/-(?=[\u0b80-\u0bff])/g, '-\u2060');
    cleanup = s.run?.(el) || null;
    fit(true);
    if (state.at === scenes.length - 1 && !state.finished) {
      state.finished = true; store.set('finished', true);
      toast(t('எல்லா channel-உம் திறந்தாச்சு! கீழ பேரை தட்டி எங்க வேணா போ', 'All channels unlocked! Tap the name below to jump anywhere'));
    }
    chrome();
  }
  // First visit goes channel by channel. After the last one, the guide opens and any channel can be picked.
  function guide() {
    if ($('.guide')) { $('.guide').remove(); return; }
    if (!state.finished) { toast(t('முதல் தடவ வரிசையா பாரு. முடிச்சா எல்லா channel-உம் திறக்கும் 🔒', 'First time, go in order. Finish once to unlock every channel 🔒')); return; }
    if (!state.on) return;
    const el = document.createElement('div');
    el.className = 'guide';
    el.innerHTML = scenes.map((s, i) => `<button type="button" data-to="${i}" ${i === state.at ? 'aria-current="true"' : ''}><small>${String(i + 1).padStart(2, '0')}</small>${s.title()}</button>`).join('');
    el.onclick = e => { const b = e.target.closest('[data-to]'); if (b) { el.remove(); go(+b.dataset.to); } };
    $('#stage').append(el); $('[aria-current]', el).focus();
  }
  function go(to) {
    if (to < 0 || to >= scenes.length || to === state.at || !state.on || $('.notice')) return;
    for (let i = state.at; i < to; i++) {
      if (passed(i)) continue;
      if (i === state.at) nag(); else toast(t(`முதல்ல CH ${i + 1}-ஐ முடி! குறுக்கு வழி கிடையாது 🔒`, `Finish CH ${i + 1} first! No short cuts 🔒`));
      return;
    }
    change(() => { state.at = to; render(); clicker.osd(`CH ${String(to + 1).padStart(2, '0')}`); $('#scene').focus({ preventScroll: true }); });
  }

  /* The TV remote. It sits beside the TV when there is room, and opens over it when there is not. */
  const clicker = (() => {
    let el, typed = '', wait, open = false, docked = false;
    const osd = text => { const o = $('#osd'); o.textContent = text; o.classList.remove('show'); void o.offsetWidth; o.classList.add('show'); };
    const gone = () => { if (stolen()) { sfx.bad(); toast(t('Remote-ஆ? அது ரவுடி கிட்ட இருக்கு! முதல்ல அவனை பிடி 🏃', 'The remote? The rowdy has it! Catch him first 🏃')); } return stolen(); };
    const tune = () => {
      const n = +typed; typed = ''; clearTimeout(wait);
      if (n < 1 || n > scenes.length) { sfx.bad(); toast(t(`CH ${n}? அப்படி ஒரு channel-ஏ இல்ல! மொத்தமே ${scenes.length} தான்`, `CH ${n}? No such channel! There are only ${scenes.length}`)); return; }
      if (n - 1 === state.at) { toast(t('அதே channel-ல தான் இருக்க!', 'You are already on it!')); return; }
      go(n - 1); if (!docked) show(false);
    };
    const digit = d => {
      if (!state.on || $('.notice') || gone()) return;
      typed += d; sfx.tap(); osd(`CH ${typed.padEnd(2, '-')}`); clearTimeout(wait);
      if (typed.length === 2) tune(); else wait = setTimeout(tune, 1300);
    };
    const keys = {
      power: () => { if (!state.on) $('.power')?.click(); else change(() => { state.on = false; state.at = 0; render(); }); },
      up: () => go(state.at + 1), down: () => go(state.at - 1), mute: () => $('#sound').click(), lang: () => $('#lang').click(), list: () => guide(),
    };
    function show(on) { open = on; paint(); }
    function paint() {
      if (!el) return;
      el.hidden = !open || (!docked && !state.on); el.classList.toggle('stolen', stolen()); el.inert = stolen(); el.classList.toggle('off', !state.on);
      $('[data-key=mute]', el).textContent = state.sound ? '🔊' : '🔇'; $('[data-key=lang]', el).textContent = t('EN', 'த');
      $('.brandline', el).textContent = t('TG ரிமோட்', 'TG REMOTE'); $('#clickbtn').setAttribute('aria-label', t('TV remote', 'TV remote')); $('#clickbtn').setAttribute('aria-expanded', !el.hidden);
      const names = { power: t('TV on / off', 'TV on / off'), up: t('அடுத்த channel', 'Next channel'), down: t('முந்தைய channel', 'Previous channel'), mute: t('சத்தம்', 'Sound'), lang: t('மொழி', 'Language'), list: t('எல்லா channel-உம்', 'All channels') };
      Object.entries(names).forEach(([k, v]) => $(`[data-key=${k}]`, el).setAttribute('aria-label', v));
    }
    function dock() {
      const box = $('#stage').getBoundingClientRect(), z = +getComputedStyle($('#stage')).zoom || 1, room = innerWidth - box.right, was = docked;
      docked = room >= 176 * z; el.classList.toggle('docked', docked); el.style.zoom = docked ? z : 1;
      el.style.left = docked ? `${(box.right + (room - 160 * z) / 2) / z}px` : '';
      if (docked !== was) open = docked && store.get('remote', true);
      paint();
    }
    function build() {
      el = document.createElement('aside'); el.id = 'clicker'; el.hidden = true;
      el.innerHTML = `<i class="led"></i><button type="button" class="pw" data-key="power">⏻</button><button type="button" data-key="mute"></button><button type="button" data-key="lang"></button>
        <div class="rocker"><button type="button" data-key="down">◀</button><b>CH</b><button type="button" data-key="up">▶</button></div>
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}<button type="button" data-key="list">☰</button><button type="button" data-n="0">0</button><button type="button" class="x" data-x>✕</button><small class="brandline"></small>`;
      document.body.append(el);
      el.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        el.classList.remove('blink'); void el.offsetWidth; el.classList.add('blink');
        if ('x' in b.dataset) { show(false); if (docked) store.set('remote', false); return; }
        if (b.dataset.n) return digit(b.dataset.n);
        if (b.dataset.key !== 'power' && !state.on) { toast(t('முதல்ல TV-ஐ போடு! சிவப்பு button ⏻', 'Switch on the TV first! The red button ⏻')); return; }
        if (!$('.notice')) keys[b.dataset.key]();
      };
      $('#clickbtn').onclick = () => { if (gone()) return; show(!open); if (docked) store.set('remote', open); };
      window.addEventListener('resize', dock); dock();
    }
    return { build, paint, digit, osd };
  })();

  function countUp(el, to, format = num) {
    if (calm.matches) { el.textContent = format(to); return; }
    const t0 = performance.now(), len = 1300;
    (function step(now) {
      const p = Math.min(1, Math.max(0, now - t0) / len);
      el.textContent = format(to * (1 - (1 - p) ** 3));
      if (p < 1 && el.isConnected) requestAnimationFrame(step);
    })(t0);
  }

  function start() {
    clicker.build(); $('#hexes').onclick = () => secret();
    $('#next').onclick = () => go(state.at + 1);
    $('#prev').onclick = () => go(state.at - 1);
    new MutationObserver(refit).observe($('#scene'), { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    $('#scene').addEventListener('load', refit, true); document.fonts?.ready.then(() => fit(true));
    window.addEventListener('resize', () => fit(true));
    youtube().catch(() => {}); // fetch the player early, so the first clip does not keep people waiting
    $('#channel').onclick = $('#progress').onclick = guide;
    $('#lang').onclick = () => { state.lang = t('en', 'ta'); store.set('lang', state.lang); render(); };
    $('#sound').onclick = () => { state.sound = !state.sound; store.set('sound', state.sound); chrome(); sfx.tap(); };
    document.addEventListener('keydown', e => {
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'range') return;
      if (/^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) return clicker.digit(e.key);
      if (e.target.type === 'range') return;
      if (e.key === 'ArrowRight') go(state.at + 1);
      if (e.key === 'ArrowLeft') go(state.at - 1);
      if (e.key === 'Escape') { $('.notice .cta')?.click(); $('.guide')?.remove(); $('.player .shut')?.click(); }
    });
    $('#stage').addEventListener('click', e => {
      const h = e.target.closest('[data-hex]'); if (h) findHex(h);
      const c = e.target.closest('[data-clip]'); if (c) { const [id, from, to] = c.dataset.clip.split('|'); clip(id, +from || 0, +to || 0, c.dataset.note || ''); }
    });
    // Swipe between channels, except where dragging already means something.
    let x0 = null, y0 = 0;
    $('#stage').addEventListener('touchstart', e => { x0 = e.target.closest('[data-drag],input,select') ? null : e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    $('#stage').addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) go(state.at + (dx < 0 ? 1 : -1));
    }, { passive: true });
    render();
  }

  return { $, state, store, scenes, HEXES, calm, t, esc, num, views, month, day, sfx, toast, burst, hexSpot, screen, clip, change, chrome, render, go, countUp, complete, secretOnce, popup, fit, start };
})();
