// The channels, in order. Each has a title, html(), and an optional run(el) that may return a cleanup.
(() => {
  const { $, state, store, scenes, HEXES, calm, t, esc, num, views, month, day, sfx, toast, burst, hexSpot, screen, clip, change, render, go, chrome, countUp, complete, secretOnce, popup, fit } = TGApp;
  const mix = list => [...list].map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const D = window.TG;
  const add = s => scenes.push(s);
  const yt = id => `https://www.youtube.com/watch?v=${id}`;
  const link = (id, label) => `<a class="yt" href="${yt(id)}" target="_blank" rel="noopener">▶ ${label}</a>`;
  const play = (id, from, to, label, note = label) => `<button class="yt" type="button" data-clip="${id}|${from}|${to}" data-note="${esc(note)}">▶ ${label}</button>`;
  const stat = (value, label) => `<div class="stat"><b>${value}</b><span>${label}</span></div>`;
  const HEX_IN = ['time', 'horror', 'job', 'gta', 'long']; // scenes that hold a hidden hexagon
  const all = (el, sel, fn) => el.querySelectorAll(sel).forEach(fn);

  // Real TV Samiyar lines: [Tamil, English (from the channel's own subtitles where it has them), video, from, to].
  const WAKE = ['நான் vibe-ல இருக்கும்போது current-ஐ நிறுத்தியது யார்?!', 'Who turned off the power while I was vibing?!', 'F3Ivn_3Yu4w', 455, 464];
  const SAMIYAR = [
    WAKE,
    ['என் தியானத்தை கலைத்தது யார்?!', 'Who disturbed my meditation?!', 'F3Ivn_3Yu4w', 394, 403],
    ['குழந்தைகளே! எனது வீடியோக்களை shakeness உடன் பார்த்து வருத்தப்பட்டிருக்கிறீர்களா? இனிமேல் ஒருபோதும் வருத்தப்பட வேண்டாம்!', 'Children! Did my shaky videos make you sad? Never be sad again!', '325d94KWCqc', 3, 12],
    ['யாரப்பா நீ... மகனே?', 'Who are you, my son?', 'F3Ivn_3Yu4w', 465, 473],
    ['குழந்தைகளே, இந்த இடம் எனக்கென்னமோ ஆபத்தாக உள்ளது...', 'Children, something about this place feels dangerous...', '325d94KWCqc', 28, 37],
    ['உன் வேலையை காட்டிவிட்டாயா!', 'So you have shown your true colours!', '325d94KWCqc', 50, 57],
    ['ஊஊஊ... ஊஊ!', 'Ooooh... oooh!', 'RpvuzEbkkt0', 155, 162],
  ];
  const BYE = ['Cool! Cool! குழந்தாய், நான் இந்த இடத்தை விட்டு செல்கிறேன்!', 'Cool! Cool! My child, I will leave this place!', 'bi5ESw8a7y4', 33, 42];
  const DANCE = ['ஊ ஊ! 2026-க்கு கடைசி ஆட்டம்! 🕺', 'Ooh ooh! The last dance of 2026! 🕺', '325d94KWCqc', 56, 76];
  const samiyarTV = gold => `<div class="tv lit"><div class="screen clipbox"><button class="host" type="button" aria-label="${t('சாமியாரை தட்டு', 'Tap Samiyar')}">${Art.samiyar(gold)}</button></div><i class="knob"></i><i class="knob two"></i></div>`;
  // Tapping Samiyar plays the real man in the same TV, then the drawing comes back.
  function bless(el, lines, first) {
    let i = 0;
    const tv = screen($('.screen', el), (first || lines[0])[2]), bubble = $('.bubble', el), more = $('.more', el);
    const speak = ([ta, en, id, from, to]) => { bubble.textContent = t(ta, en); sfx.noise(); tv.play(id, from, to); };
    more.onclick = () => speak(lines[i++ % lines.length]);
    $('.host', el).onclick = () => (first ? speak(first) : more.onclick());
    if (first) speak(first); // only the last channel starts by itself, with the dance
    return tv.close;
  }

  /* TV on. Nobody gets past Samiyar without a name. */
  const NO_NAME = [
    ['பேர் சொல்லாம உள்ள விடமாட்டேன் மகனே!', 'No name, no entry, my child!'],
    ['Aadhaar-ஆ கேட்டேன்? பேர் மட்டும் தானே கேட்டேன்!', 'Did I ask for your Aadhaar? I only asked your name!'],
    ['பேரே இல்லையா? அப்போ உன்னை "NOTU"-னு கூப்பிடவா?', 'No name at all? Shall I call you "NOTU" then?'],
    ['பேர் போடாம போனா current-ஐ நிறுத்திடுவேன்!', 'Skip your name and I will cut the power!'],
    ['நீ யாருன்னே தெரியாம எப்படி ஆசீர்வாதம் பண்றது?', 'How do I bless you if I do not know who you are?'],
  ];
  const HELLO = [
    [n => `வா வா ${n}! உனக்காக தான் TV-ஐ போட்டு வெச்சிருக்கேன்!`, n => `Come in, ${n}! I kept the TV on just for you!`],
    [n => `${n}! தியானத்துல உன் பேரு தான் வந்துச்சு!`, n => `${n}! Your name came to me in my meditation!`],
    [n => `${n}... நல்ல பேரு. ஊஊஊ... ஆசீர்வாதம்!`, n => `${n}... a fine name. Ooooh... bless you!`],
  ];
  let hello = Math.floor(Math.random() * HELLO.length);
  const greet = () => t(...HELLO[hello++ % HELLO.length].map(f => f(state.name)));
  let noName = 0;
  const askName = () => {
    const box = $('#name'), line = t(...NO_NAME[noName++ % NO_NAME.length]);
    if (box) { box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); box.focus(); }
    return line;
  };
  add({
    id: 'tv', todo: askName, title: () => t('TV சாமியார்', 'TV Samiyar'),
    html: () => (state.on ? `
      ${samiyarTV()}
      <p class="bubble" role="status">${state.name ? esc(greet()) : t('என்னை தட்டுங்கள் குழந்தைகளே!', 'Tap me, children!')}</p>
      <button class="plain more" type="button">${t('சாமி, இன்னொன்னு சொல்லுங்க', 'One more, Samiyar')}</button>
      <form class="name"><label for="name">${t('உன் பேரு என்ன?', 'What is your name?')}</label>
        <div class="row"><input id="name" maxlength="18" autocomplete="off" value="${esc(state.name)}" placeholder="${t('பேர்', 'Name')}"><button class="cta">${t('போலாம்', "Let's go")}</button></div></form>` : `
      <h1 class="logo"><span>TG</span> WRAPPED<b>2026</b></h1>
      <div class="tv"><span class="screen"><em>${t('TV off-ல இருக்கு', 'The TV is off')}</em></span><i class="knob"></i><i class="knob two"></i></div>
      <button class="cta big power" type="button">⏻ ${t('TV-ஐ போடு', 'Switch on the TV')}</button>
      <p class="fine">${t('சத்தத்தோட பார்த்தா தான் மஜா 🔊', 'Best with the sound on 🔊')}</p>`),
    run(el) {
      if (!state.on) { $('.power', el).onclick = () => change(() => { state.on = true; render(); }); return; }
      let off = 0;
      $('form', el).onsubmit = e => {
        e.preventDefault();
        state.name = $('#name', el).value.trim(); store.set('name', state.name);
        if (!state.name) { sfx.bad(); $('.bubble', el).textContent = askName(); chrome(); return; }
        if (off) return;
        complete('tv', true); $('.bubble', el).textContent = greet(); sfx.good(); $('.host', el).classList.add('hop');
        off = setTimeout(() => { off = 0; secretOnce(() => go(1)); }, 1700); // long enough to read the greeting
      };
      $('#name', el).oninput = e => { state.name = e.target.value.trim(); store.set('name', state.name); if (state.name) complete('tv', true); chrome(); };
      if (state.name) complete('tv', true);
      const close = bless(el, SAMIYAR);
      return () => { clearTimeout(off); close(); };
    },
  });

  /* Time live */
  const lastLive = D.calendar[D.to.slice(5)].at(-1); // [title, hours, id] of the newest stream in the numbers
  add({
    id: 'time', todo: () => t('"வேற மாதிரி சொல்லு"-ஐ தட்டு, இன்னும் கணக்கு முடியல!', 'Tap "Say it another way". The maths is not over!'), title: () => t('மொத்த நேரம்', 'Time live'),
    html: () => `
      <h2>${state.name ? `${esc(state.name)}, ` : ''}${t('2026-ல அவங்க live-ல இருந்தது', 'in 2026 they were live for')}</h2>
      <p class="huge"><span id="n">0</span></p><p class="unit"></p>
      <button class="cta alt" type="button">${t('வேற மாதிரி சொல்லு', 'Say it another way')}</button>
      <div class="stats">${stat(num(D.total.n), t('live streams', 'live streams'))}${stat(views(D.total.v), t('பார்வைகள்', 'views'))}</div>
      <p class="fine">${t(`${day(D.to)} வரை கணக்கு. கடைசியா ஓடுனது:`, `Counted up to ${day(D.to)}. The latest one:`)} <a class="yt" href="${yt(lastLive[2])}" target="_blank" rel="noopener">▶ ${esc(lastLive[0])}</a></p>
      ${hexSpot('time')}`,
    run(el) {
      const h = D.total.h, ways = [
        [h, t('மணி நேரம்', 'hours')],
        [h / 24, t('முழு நாட்கள், தூங்காம!', 'full days, with no sleep!')],
        [h / 3, t('மூணு மணி நேர படங்கள். Interval தனி!', 'three-hour movies, intervals not included!')],
        [h / 8, t('நாள் office வேலை. Leave எங்க?', 'eight-hour office days. Where is the leave?')],
      ];
      let i = -1, seen = 0;
      const show = () => { i = (i + 1) % ways.length; if (++seen === ways.length) complete('time'); $('.unit', el).textContent = ways[i][1]; countUp($('#n', el), ways[i][0]); sfx.tap(); };
      $('.alt', el).onclick = show; show();
    },
  });

  /* Every day, with the big days of the year marked: [icon, Tamil, English, a video if it was not a live] */
  const BIG = {
    '01-23': ['🤝', 'கோயம்புத்தூர் Meetup #8', 'Coimbatore Meetup #8', '41rucpn4hHI'], '03-14': ['🤝', 'சென்னை Turf Meetup #9', 'Chennai Turf Meetup #9', 'NI_mcYsgMDo'], '03-29': ['🤝', 'போரூர் Meetup #10', 'Porur Meetup #10', 'cQtHi2RyoLM'],
    '05-04': ['🗳️', 'தேர்தல் நாள்! 11 மணி நேர live', 'Election day! An 11-hour live'], '07-08': ['🎂', '16-ஆம் ஆண்டு தொடக்கம்', 'The 16th year begins'],
    '11-18': ['🌴', 'GTA 6 வந்துருச்சு!!', 'GTA 6 IS HERE!!'], '12-09': ['🏆', '2026 Gaming Rewind', '2026 Gaming Rewind'], '12-29': ['🔥', 'கருப்பசாமி வந்த நாள்', 'The day Karuppasamy came'], '12-31': ['🎙️', '2026-ன் மிகப்பெரிய சம்பவங்கள்', '2026 Major Wrap-Up'],
  };
  // The 31 Dec podcast, linked by hand until tools/refresh_data.py puts it in the calendar: [title, id]
  const YEAR_END = ['2026 Major Wrap-Up: Gaming தாண்டி Cinema, Politics, Sports & More! | Live Podcast', 'PfldujZlsUU'];
  add({
    id: 'days', title: () => t('தினமும் live', 'Every day'),
    html: () => `
      <h2>${t(`${D.daysLive} நாள் live வந்தாங்க`, `Live on ${D.daysLive} days`)}</h2>
      <p class="lead">${t(`அதுல <b>${D.streak.n} நாள்</b> ஒரு நாள் கூட விடாம! (${day(D.streak.from)} முதல் ${day(D.streak.to)} வரை)`, `Including <b>${D.streak.n} days in a row</b>, from ${day(D.streak.from)} to ${day(D.streak.to)}`)}</p>
      <div class="cal" data-drag>${Array.from({ length: 12 }, (_, m) => `<span class="m">${month(m)}</span>${Array.from({ length: 31 }, (_, d) => {
        const k = `${String(m + 1).padStart(2, '0')}-${String(d + 1).padStart(2, '0')}`;
        if (d >= new Date(2026, m + 1, 0).getDate()) return '<i class="none"></i>';
        const iso = `2026-${k}`;
        return `<i data-k="${k}" class="${k === '12-31' && !D.calendar[k] ? 'live' : iso > D.to ? 'later' : D.calendar[k] ? (iso >= D.streak.from && iso <= D.streak.to ? 'streak' : 'live') : ''}${BIG[k] ? ' big' : ''}">${BIG[k]?.[0] || ''}</i>`;
      }).join('')}`).join('')}</div>
      <p class="key"><i class="live"></i>${t('live', 'live')} <i class="streak"></i>${t('விடாத streak', 'the streak')} <i></i>${t('ஓய்வு', 'rest')} 🌴 ${t('பெரிய நாள்', 'big day')}</p>
      <div class="daybox" role="status">${t('ஒரு நாளை click பண்ணு. 🌴 🗳️ 🤝 எல்லாம் மறக்க முடியாத நாள்!', 'Click a day. 🌴 🗳️ 🤝 mark the days nobody forgets!')}</div>
      <div class="pick"><label for="mm">${t('உன் பிறந்தநாள் அன்னைக்கு என்ன ஓடுச்சு?', 'What was on for your birthday?')}</label>
        <div class="row"><select id="mm">${Array.from({ length: 12 }, (_, m) => `<option value="${m + 1}">${month(m)}</option>`).join('')}</select><select id="dd" aria-label="${t('நாள்', 'Day')}">${Array.from({ length: 31 }, (_, d) => `<option>${d + 1}</option>`).join('')}</select></div></div>`,
    run(el) {
      complete('days', true); // nothing to finish here, just look around
      const cal = $('.cal', el), mm = $('#mm', el), dd = $('#dd', el);
      const pick = k => {
        const cell = $(`[data-k="${k}"]`, cal); $('.on', cal)?.classList.remove('on'); cell?.classList.add('on');
        const list = D.calendar[k] || (k === '12-31' ? [[YEAR_END[0], 0, YEAR_END[1]]] : null), [m, d] = k.split('-').map(Number);
        const note = !cell ? t('அப்படி ஒரு நாளே இல்ல!', 'That day does not exist!')
          : `2026-${k}` > D.to && !list ? t('இந்த நாள் இன்னும் கணக்குல வரல', 'Not counted yet')
          : !list ? t('அன்னைக்கு stream இல்ல. அவங்களுக்கும் ஓய்வு வேணும்ல!', 'No stream. They need rest too!') : '';
        const big = BIG[k], extra = big ? `<strong class="bigday">${big[0]} ${t(big[1], big[2])}</strong>${big[3] ? link(big[3], t('Meetup video', 'Meetup video')) : ''}` : '';
        $('.daybox', el).innerHTML = `<b>${month(m - 1)} ${d}</b>${extra}${big?.[3] && !list ? '' : note || list.map(([title, h, id]) => `<a href="${yt(id)}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" width="320" height="180" alt=""><span>${esc(title)} <small>▶ ${h ? `${h} ${t('மணி', 'h')}` : t('Live-ஐ பாரு', 'Watch the live')}</small></span></a>`).join('')}`;
      };
      const scrub = e => { const c = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-k]'); if (c && !c.classList.contains('on')) { pick(c.dataset.k); [mm.value, dd.value] = c.dataset.k.split('-').map(Number); } };
      cal.onpointerdown = scrub; cal.onpointermove = e => { if (e.buttons) scrub(e); };
      mm.onchange = dd.onchange = () => pick(`${mm.value.padStart(2, '0')}-${dd.value.padStart(2, '0')}`);
    },
  });

  /* Real fan test: odd nicknames from stream titles, real lines, and "which live was it?" */
  const NICK = ['இந்த பேர் எந்த game?', 'Which game got this name?'], WHO = ['இதை யாரு சொன்னது / யாரை சொன்னது?', 'Who said it, or who was it said to?'], WHERE = ['இது எந்த live-ல நடந்துச்சு?', 'Which live did this happen in?'];
  const ROUNDS = [
    { ask: NICK, clue: ['மூக்கன்', 'மூக்கன்'], right: 'Big Walk', wrong: ['Pico Park 2', 'Peak'], see: ['lY1kkRaUBtU'] },
    { ask: NICK, clue: ['அப்பா', 'அப்பா'], right: 'Pragmata', wrong: ['God of War', 'Resident Evil 9'], see: ['tAnfnfWJPjg'] },
    { ask: WHO, clue: ['"எப்ப ஜெயில்ல இருந்து வந்தீங்க ப்ரோ?"', '"When did you get out of jail, bro?"'], right: 'Ni8hawk', wrong: ['Dokku', 'White Devil'], see: ['CDHa48mc6vE', 1, 26], },
    { ask: WHERE, clue: ['ஒரே நேரத்துல 18,075 பேர் பாத்தாங்க', '18,075 people watched at the same moment'], right: 'GTA 6 Part 1', wrong: ['The Game Awards 2026', 'Resident Evil 9 Part 1'], see: ['nhz8xQ8f5uk'] },
    { ask: NICK, clue: ['பங்காளி', 'பங்காளி'], right: 'Palworld', wrong: ['Party Animals', 'Raft 101'], see: ['oNsvogYqLAw'] },
    { ask: WHO, clue: ['"தேங்க்யூ கிழவா!"', '"Thank you, old man!"'], right: ['Local ரவுடி', 'The local rowdy'], wrong: ['Prem', 'Nandhish'], see: ['325d94KWCqc', 39, 50] },
    { ask: ['பாட்டை முடி!', 'Finish the song!'], clue: ['"சுனில் ராஜு வந்தா ______ மச்சான்!"', '"When Sunnil Raju comes, it is ______, machan!"'], right: ['திருவிழா', 'a festival'], wrong: [['கலவரம்', 'chaos'], ['தலைவலி', 'a headache']], see: ['bvyso_khhwI', 0, 11] },
    { ask: ['இதுல எது TV சாமியாரோட WWE அடி?', "Which of these is TV Samiyar's WWE move?"], clue: ['🥊 சாமியார் ring-ல இறங்குனா...', '🥊 When Samiyar enters the ring...'], right: ['தூக்கணாங்கூடு attack', 'Weaver-nest attack'], wrong: ['RKO', 'Tombstone'], see: ['oOl8W7_qRik', 0, 20] },
    { ask: ['யாரு அது?', 'Who was it?'], clue: ['TV சாமியாரோட தியானத்தை கலைச்ச வில்லன்', "The villain who disturbed TV Samiyar's meditation"], right: 'Jason', wrong: ['Freddy', ['பறக்கும் கிழவி', 'Flying Granny']], see: ['F3Ivn_3Yu4w', 394, 412] },
    { ask: WHO, clue: ['"இசையை மாற்றி அமைப்பதில் நான் இன்னும் கற்றுக்கொண்டிருக்கிறேன்"', '"I am still learning how to change the music"'], right: ['சுனில் ராஜுக்கு பாட்டு போட்ட AI', "The AI that made Sunnil Raju's song"], wrong: ['Prem', 'Singer G'], see: ['bvyso_khhwI', 107, 116] },
  ];
  add({
    id: 'guess', todo: () => t('கேள்வி இன்னும் பாக்கி இருக்கு! ஓடலாம்னு பாக்குறியா? 😏', 'There are questions left! Trying to run? 😏'), title: () => t('பாப்போமா?', 'Real viewer?'),
    html: () => `<h2>${t('உண்மையாவே stream பாக்குற ஆளா நீ? பாப்போமா! 😏', 'Do you REALLY watch the streams? Let us see! 😏')}</h2><div class="quiz"></div>`,
    run(el) {
      let i = 0, score = 0, tv;
      const box = $('.quiz', el), say = x => (Array.isArray(x) ? t(...x) : x);
      const show = () => {
        tv?.close(); tv = null;
        if (i === ROUNDS.length) {
          complete('guess');
          const verdict = score === ROUNDS.length ? t('நீ சாதாரண ஆள் இல்ல! TG வெறியன்!', 'You are no ordinary viewer!') : score > 5 ? t('Super bro! Live-ல தான் குடியிருக்க போல!', 'Super, bro! You practically live in the stream!') : t('Ada Aandava! இன்னும் நிறைய live பாரு!', 'Ada Aandava! More streams for you!');
          box.innerHTML = `<p class="huge">${score}/${ROUNDS.length}</p><p class="lead">${verdict}</p><button class="cta" type="button">${t('மறுபடியும்', 'Play again')}</button>`;
          if (score > 5) { burst(['👑', '🧡']); sfx.win(); } else sfx.bad();
          $('.cta', box).onclick = () => { i = score = 0; show(); };
          return;
        }
        const { ask, clue, right, wrong, see } = ROUNDS[i], good = say(right), short = say(clue).length < 12;
        const options = [good, ...wrong.map(say)].sort(() => Math.random() - 0.5);
        box.innerHTML = `<small>${i + 1}/${ROUNDS.length}</small><h3>${t(...ask)}</h3><p class="${short ? 'nick' : 'quote'}">${say(clue)}</p>${options.map(o => `<button class="opt" type="button">${o}</button>`).join('')}<div class="verdict" role="status"></div>`;
        all(box, '.opt', b => { b.onclick = () => {
          const ok = b.textContent === good; score += ok;
          all(box, '.opt', x => { x.disabled = true; if (x.textContent === good) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          $('.verdict', box).innerHTML = `<p>${ok ? t('சரி!', 'Correct!') : 'Ada Aandava!'}</p>${see.length > 1 ? '<div class="frame clipbox"></div>' : ''}<div class="row center">${link(see[0], see.length > 1 ? 'YouTube' : t('Stream', 'Stream'))}<button class="cta more" type="button">${t('அடுத்தது', 'Next')}</button></div>`;
          ok ? sfx.good() : sfx.bad();
          if (see.length > 1) { tv = screen($('.clipbox', box), see[0]); tv.play(...see); }
          $('.more', box).onclick = () => { i++; show(); };
          $('.more', box).focus({ preventScroll: true }); $('.verdict', box).scrollIntoView({ block: 'nearest' });
        }; });
      };
      show();
      return () => tv?.close();
    },
  });

  /* Horror: open the creaking door while the ghost sleeps. Hold to push, let go when it stirs. */
  const CAUGHT = [['Ada Aandava!', 'Ada Aandava!'], ['ஐயய்யோ, எல்லாம் ஓடிருங்க ப்ரோ!', 'Aiyayyo, everybody run, bro!'], ['பொறுமையே பெருமை ப்ரோ!', 'Patience is pride, bro!'], ['பைத்தியம்பிடிக்குது!', 'This is driving me mad!']];
  add({
    id: 'horror', mood: 'dark', todo: () => t('3 கதவையும் திறக்காம பேய் விடாது 👻', 'The ghost will not let you go until all 3 doors are open 👻'), title: () => t('திகில் இரவு', 'Horror night'),
    html: () => `
      <h2>${t('பேய் தூங்குது. சத்தம் போடாம கதவை திற!', 'The ghost is asleep. Open the door quietly!')}</h2>
      <div class="haunt" data-drag><div class="beyond">${Art.ghost()}</div><div class="door"><i></i></div><b class="zzz">Zzz</b><p class="shout" aria-hidden="true"></p>${hexSpot('horror')}</div>
      <p class="lead state" role="status">${t('கதவு', 'Door')} <b>1/3</b></p>
      <button class="cta big hold" type="button" data-drag>${t('அழுத்தி பிடி', 'Press and hold')}</button>
      <p class="lead tip" role="status">${t('பேய் கண்ணை திறந்தா உடனே கையை எடு!', 'Let go the moment it opens its eyes!')}</p>
      <button class="plain beg" type="button" hidden>${t('பேய் கிட்ட கெஞ்சி கேளு', 'Beg the ghost')}</button>`,
    run(el) {
      const box = $('.haunt', el), btn = $('.hold', el), state3 = $('.state', el);
      let door = 1, open = 0, held = false, awake = false, frozen = false, falls = 0, wakeAt = 0, last = 0, frame, pause, creakAt = 0, idleAt = performance.now() + 3500, heldAt = 0;
      const tip = $('.tip', el), rule = tip.textContent;
      const hint = text => { tip.textContent = text; btn.classList.add('hinting'); };
      const nap = now => { wakeAt = now + 900 + Math.random() * 1500; };
      const paint = () => box.style.setProperty('--open', open);
      const label = () => { state3.innerHTML = `${t('கதவு', 'Door')} <b>${door}/3</b>`; };
      const caught = () => {
        frozen = true; held = false; open = 0; box.classList.add('boo'); sfx.scream(); navigator.vibrate?.(120);
        $('.shout', box).textContent = state3.textContent = t(...CAUGHT[falls++ % CAUGHT.length]);
        if (falls >= 4) $('.beg', el).hidden = false;
        pause = setTimeout(() => { box.classList.remove('boo', 'awake'); awake = frozen = false; label(); paint(); nap(performance.now()); }, 1500);
      };
      // Karuppasamy, as in the Patima stream: caught at the last door, he comes and ends it.
      const guard = () => { $('.beyond', box).innerHTML = Art.karuppu(); box.classList.remove('awake', 'stir', 'boo'); box.classList.add('guarded'); };
      const rescue = () => {
        frozen = true; held = false; open = 1; guard(); paint(); btn.style.visibility = tip.style.visibility = 'hidden'; $('h2', el).textContent = t('யாரோ வர்றாங்க...', 'Someone is coming...'); sfx.drum(); navigator.vibrate?.([80, 60, 80, 60, 200]);
        $('.shout', box).textContent = state3.textContent = t('கருப்பசாமி வந்துட்டாரு! 🔥', 'Karuppasamy is here! 🔥'); burst(['🔥', '🙏']);
        pause = setTimeout(() => finish('saved'), 2000);
      };
      const finish = how => {
        if (how) guard();
        cancelAnimationFrame(frame); clearTimeout(pause); frozen = true; box.classList.remove('boo', 'awake', 'stir'); complete('horror'); sfx.win(); burst(['👻', '💡']);
        $('h2', el).textContent = how === 'saved' ? t('பேய் ஓடிப்போச்சு! கருப்பசாமி காப்பாத்திட்டாரு 🙏', 'The ghost ran! Karuppasamy saved you 🙏') : how ? t('தனியாவே ஜெயிச்சுட்ட! கருப்பசாமியே பாராட்ட வந்துட்டாரு 🙏', 'You did it alone! Karuppasamy himself came to praise you 🙏') : t('அழுது ஜெயிச்ச ஒரே ஆள் நீ தான்!', 'The only one who ever won by crying!');
        box.classList.add('won'); btn.remove(); $('.tip', el).remove(); $('.beg', el).remove();
        state3.outerHTML = `<p class="huge">${num(D.horror.h)}</p><p class="unit">${t('மணி நேரம் பேய் game', 'hours of horror')}</p><p class="lead">${t(`${D.horror.n} horror streams, அதுல ${D.series.horrornight.n} திகில் இரவு`, `${D.horror.n} horror streams, ${D.series.horrornight.n} of them திகில் இரவு nights`)}</p>${how ? play('oeUbeMB8sQY', 4658, 4682, t('Live-ல கருப்பசாமி entry-ஐ பாரு', 'See his entry in the live')) : ''}`;
      };
      const step = now => {
        const dt = Math.min(50, now - (last || now)); last = now; frame = requestAnimationFrame(step);
        if (frozen) return;
        if (now > wakeAt) {
          if (awake) { awake = false; box.classList.remove('awake'); nap(now); }
          else if (!box.classList.contains('stir')) { box.classList.add('stir'); wakeAt = now + (calm.matches ? 900 : 620 - door * 90); }
          else { box.classList.remove('stir'); box.classList.add('awake'); awake = true; wakeAt = now + 700 + Math.random() * 900; }
        }
        if (!held) { if (now > idleAt) { idleAt = Infinity; hint(t('👆 Button-ஐ அழுத்தி, கையை எடுக்காம பிடிச்சுட்டே இரு. கதவு மெதுவா திறக்கும்!', '👆 Press the button and KEEP holding. The door opens slowly!')); } return; }
        if (awake) return door === 3 ? rescue() : caught();
        open += dt / (2000 + door * 400); paint();
        if (now > creakAt) { sfx.creak(); creakAt = now + 1500; }
        if (open < 1) return;
        held = false; open = 0; sfx.good();
        if (door === 3) { open = 1; paint(); return finish('alone'); }
        door++; label(); paint(); nap(now);
      };
      const down = e => { e.preventDefault(); if (frozen) return; held = true; heldAt = performance.now(); idleAt = Infinity; tip.textContent = rule; btn.classList.remove('hinting'); };
      const up = () => {
        if (!held) return;
        held = false; idleAt = performance.now() + 4000;
        if (performance.now() - heldAt < 300 && !awake) hint(t('தட்டினா பத்தாது bro, அழுத்தி பிடிச்சுட்டே இரு!', 'A tap is not enough, bro. Keep holding!'));
      };
      btn.onpointerdown = $('.door', el).onpointerdown = down; window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      btn.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) down(e); }; btn.onkeyup = up; btn.onblur = up; btn.oncontextmenu = e => e.preventDefault();
      $('.beg', el).onclick = () => { toast(t('பேய்: "சரி சரி, அழாத. போ!"', 'Ghost: "Fine, stop crying. Go!"')); open = 1; paint(); finish(); };
      nap(performance.now()); frame = requestAnimationFrame(step); paint();
      return () => { cancelAnimationFrame(frame); clearTimeout(pause); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
    },
  });

  /* The rowdy steals the remote */
  const NEED = 3;
  add({
    id: 'rowdy', todo: () => t('Remote இல்லாம channel எப்படி மாத்துவ? ரவுடியை பிடி!', 'How will you change channels with no remote? Catch the rowdy!'), title: () => t('Remote திருட்டு!', 'Remote stolen!'),
    html: () => (state.freed ? `
      <h2>${t('Remote திரும்ப கிடைச்சாச்சு!', 'You got the remote back!')}</h2><div class="calmrowdy">${Art.rowdy()}</div><p class="lead">${t('ரவுடி: "கிழவன் சொன்னது உண்மைதான் போல... தேங்க்யூ கிழவா!"', 'Rowdy: "Looks like the old man was right... thank you, old man!"')}</p>` : `
      <h2>${t('Local ரவுடி remote-ஐ தூக்கிட்டான்!', 'The local rowdy took the remote!')}</h2>
      <p class="lead">${t(`${NEED} தடவ பிடி. சாமியாரை தொட்டா ஒன்னு போயிடும்!`, `Catch him ${NEED} times. Hit Samiyar and you lose one!`)} <b id="hits">0/${NEED}</b></p>
      <div class="street"><b class="chan" aria-hidden="true"></b><button class="runner monk" type="button" aria-label="${t('சாமியார்: தொடாதே', 'Samiyar: do not tap')}">${Art.samiyar()}</button><button class="runner thief" type="button" aria-label="${t('ரவுடியை பிடி', 'Catch the rowdy')}">${Art.rowdy()}</button></div>
      <p class="bubble taunt" role="status">${t('கொஞ்சம் கூட shakeness-ஏ தெரியல!', 'Not a bit of shakiness!')}</p>
      <button class="plain beg" type="button" hidden>${t('கெஞ்சி கேட்டு வாங்கு', 'Just beg for it')}</button>`),
    run(el) {
      if (state.freed) return;
      let hits = 0, misses = 0, roam;
      const thief = $('.thief', el), monk = $('.monk', el), taunt = $('.taunt', el);
      const put = r => { r.style.left = `${Math.random() * 74}%`; r.style.top = `${Math.random() * 68}%`; };
      // He has the remote, so he plays with it: the street turns into other channels as he runs.
      const SHOWS = [['👻', 'dark', 5], ['🔧', 'day', 8], ['👑', 'day', 9], ['🌴', 'sunset', 10], ['🌙', 'sky', 11], ['📻', 'day', 12], ['🎟️', 'warm', 13]];
      let steps = 0, shown = 0;
      const zap = () => {
        const [icon, mood, ch] = SHOWS[shown++ % SHOWS.length], street = $('.street', el);
        street.dataset.show = mood; $('#stage').dataset.mood = mood; $('.chan', el).textContent = `${icon} CH ${String(ch).padStart(2, '0')}`; sfx.noise();
        street.classList.remove('zap'); void street.offsetWidth; street.classList.add('zap');
      };
      const move = () => { if (steps++ % 3 === 2) zap(); put(thief); put(monk); clearTimeout(roam); roam = setTimeout(move, calm.matches ? 2200 : [780, 620, 500][hits] + Math.random() * 260); };
      const count = () => { $('#hits', el).textContent = `${hits}/${NEED}`; };
      const free = () => { state.freed = true; complete('rowdy'); sfx.win(); burst(['📺', '🧡']); render(); };
      const miss = text => { taunt.textContent = text; if (++misses >= 6) $('.beg', el).hidden = false; };
      $('.street', el).onpointerdown = e => {
        if (e.target.closest('.thief')) { hits++; sfx.good(); count(); if (hits >= NEED) return free(); taunt.textContent = t('ஐயோ! இப்போ பாரு வேகத்தை!', 'Ouch! Now watch my speed!'); move(); }
        else if (e.target.closest('.monk')) { hits = Math.max(0, hits - 1); count(); sfx.boing(); miss(t('சாமியார்: "உன் வேலையை காட்டிவிட்டாயா!"', 'Samiyar: "So you have shown your true colours!"')); }
        else { sfx.whoosh(); miss(t('ரவுடி: "யோ, சிரிக்காதயா! இங்க இருக்கேன்!"', 'Rowdy: "Hey, stop laughing! I am over here!"')); }
      };
      // Keyboard presses arrive as clicks with no pointer behind them.
      thief.onclick = e => { if (e.detail === 0) { hits++; sfx.good(); count(); hits >= NEED ? free() : move(); } };
      $('.beg', el).onclick = () => { toast(t('ரவுடி மனசு இளகிடுச்சு!', 'The rowdy felt sorry for you!')); free(); };
      move();
      return () => clearTimeout(roam);
    },
  });

  /* Co-op lobby: [name, hue, line] */
  // Pictures: img/gang.jpg, one square each in this same order. Everyone has a real face.
  const GANG = [
    ['TG', ['Lobby-க்கு ராஜாக்கள்!', 'The kings of the lobby!']], ['Ni8hawk', ['"எப்ப ஜெயில்ல இருந்து வந்தீங்க ப்ரோ?" 😂', '"When did you get out of jail, bro?" 😂']], ['DanDan', ['"என்னங்க, வீட்ல அடிக்குறீங்க?" 😭', '"Why do you hit me at home?" 😭']],
    ['Nandhish', ['கதறல்னா இவர் தான், god tier!', 'God tier at screaming!']], ['Selva', ['சிறுகதை சொல்லியே கொல்லுவாரு 📖', 'Will finish you with a short story 📖']], ['Dokku', ['Dokku Bro-வோட பழிவாங்கல் ஆரம்பம் 👺', "Dokku Bro's revenge begins 👺"]],
    ['Mr IG', ['"எனக்கு நானே வெச்சுக்கிட்ட சூனியம்!" 😭', '"I put this curse on myself!" 😭']], ['White Devil', ['Pico Park-ல peak-க்கே போயிட்டாரு', 'Peaked in Pico Park']], ['Bumble Babu', ['Bumble Babu ❌ Diamond Babu ✅', 'Bumble Babu ❌ Diamond Babu ✅']],
    ['Thanjai Gaming', ['சிவனாண்டிஈஈஈ!', 'Sivanaandiiii!']],
  ];
  add({
    id: 'coop', todo: () => t('Lobby இன்னும் full ஆகல! எல்லாரையும் ready பண்ணு', 'The lobby is not full! Get everyone ready'), title: () => t('கூட்டாளிகள்', 'The gang'),
    html: () => `
      <h2>${t('Lobby full ஆகணும்! எல்லாரையும் ready பண்ணு', 'Fill the lobby! Get everyone ready')}</h2>
      <div class="lobby">${GANG.map(([n], i) => `<button type="button" data-i="${i}" aria-pressed="false"><b style="background-position:${i * 100 / (GANG.length - 1)}% 0"></b><span>${esc(n)}</span><em>READY</em></button>`).join('')}</div>
      <p class="who" role="status">${t('ஒவ்வொருத்தரையா தட்டு!', 'Tap them one by one!')}</p>
      <div class="after" hidden><div class="stats">${stat(num(D.coop.n), t('co-op streams', 'co-op streams'))}${stat(num(D.coop.h), t('மணி நேர கலவரம்', 'hours of chaos'))}</div></div>`,
    run(el) {
      all(el, '.lobby button', b => { b.onclick = () => {
        const [name, line] = GANG[b.dataset.i];
        $('.who', el).innerHTML = `<b>${name}:</b> ${t(...line)}`;
        if (b.getAttribute('aria-pressed') === 'true') { sfx.tap(); return; }
        b.setAttribute('aria-pressed', 'true'); sfx.chime(el.querySelectorAll('.lobby [aria-pressed=true]').length * 2);
        if (!$('.lobby [aria-pressed=false]', el)) { complete('coop'); $('.after', el).hidden = false; burst(['🎮', '🧡', '😂']); sfx.win(); $('.after', el).scrollIntoView({ block: 'nearest' }); }
      }; });
    },
  });

  /* Murugesan's many jobs */
  const JOBS = [
    ['Fraud-u முருகேசன்', 'Cheap Car Repair', '🔧', '#d8262c', 'YJUMammGT_o'], ['முருகேசன் லெமன் சோடா', 'I Sell Lemonade', '🍋', '#d9b400', 'lGneWYwEHk0'],
    ['முருகேசன் கேம் கடை', 'Gamer Stop Simulator', '🎮', '#6b3fd1', 'LqpnoJUOldo'], ['முருகேசன் சாமான் Shifting', 'Moving Simulator', '📦', '#a9683c', 'ut-nOpt1dMs'],
    ['மளிகை கடை முருகேசன்', 'Hellmart', '🥬', '#2f8f4e', '2xew5vlFRHU'], ['சலவை முருகேசன்', 'Laundering Simulator', '🧺', '#2e86c9', 'En_WK6QlqiY'],
    ['கைதி முருகேசன்', 'Prison Escape Simulator', '⛓️', '#ff7a1a', 'dR1xNadszxI'], ['முருகேசன் தொழிற்சாலை', 'Ore Factory Squad', '🏭', '#59616b', 'LxvRGQ29rnU'],
    ['சில்லறை முருகேசன்', 'Low-Budget Repairs', '🪛', '#c04a8b', 'W92XjNesAuo'], ['குடிகார முருகேசன்', 'Roadhouse Simulator', '🍻', '#7a4a1d', 'yDUmq_i3Pwc'],
    ['வண்டலூர் முருகேசன்', 'Planet Zoo 2', '🦁', '#4d7c1f', 'oUUyb4imW6M'],
  ];
  // The payslip joke for each job, in the same order.
  const PAY = [
    ['சரி பண்ண car: 0. உடைச்ச car: எண்ணல', 'Cars fixed: 0. Cars broken: lost count'], ['வித்த சோடாவை விட குடிச்ச சோடா அதிகம்', 'Drank more soda than was sold'], ['கடையில இருந்த game எல்லாத்தையும் இவரே விளையாடிட்டாரு', 'Played every game in the shop himself'],
    ['Fragile-னு எழுதிருந்துச்சு. படிக்கல', 'It said Fragile. He did not read it'], ['காய்கறி வாங்க வந்தது customer இல்ல, பேய்', 'That was no customer. That was a ghost'], ['வெள்ளை சட்டை pink ஆனதுக்கு சங்கம் பொறுப்பில்ல', 'Not responsible for shirts that turned pink'],
    ['Overtime பாத்தாரு, வெளிய வர!', 'Did overtime, just to get out!'], ['தோண்டுனது நிறைய. கிடைச்சது NOTU', 'Dug a lot. Found NOTU'], ['சில்லறை இல்லைன்னு சம்பளம் தரல', 'No change, so no salary'],
    ['Customer-க்கு ஒன்னு, எனக்கு ரெண்டு', 'One for the customer, two for me'], ['சிங்கம் கூண்டுக்குள்ள. முருகேசனும் கூண்டுக்குள்ள', 'The lion is in the cage. So is Murugesan'],
  ];
  // His 2027 job, picked by the fan: [name, workplace, icon, colour, first-day joke].
  const NEXT = [
    [['Podcast முருகேசன்', 'Podcast Murugesan'], ['TG Podcast', 'TG Podcast'], '🎙️', '#6b3fd1', ['Mic-ஐ தலைகீழா பிடிச்சுட்டு 4 மணி நேரம் பேசிட்டாரு', 'Talked for 4 hours holding the mic upside down']],
    [['Taxi முருகேசன்', 'Taxi Murugesan'], ['Vice City', 'Vice City'], '🚕', '#d9a400', ['Meter ஓடுது. Car ஓடல', 'The meter is running. The car is not']],
    [['நிலா முருகேசன்', 'Moon Murugesan'], ['Moon Sweepers', 'Moon Sweepers'], '🌕', '#59616b', ['ஒரே brush. மொத்த நிலாவும் பாக்கி', 'One brush. The whole moon left to clean']],
    [['பேய் ஓட்டும் முருகேசன்', 'Ghostbuster Murugesan'], ['திகில் இரவு', 'Horror Night'], '👻', '#2f6f5a', ['பேயை பாத்ததும் முதல்ல ஓடுனது இவர் தான்', 'First to run when the ghost came']],
    [['வேட்பாளர் முருகேசன்', 'Candidate Murugesan'], ['TN Election live', 'TN Election live'], '🗳️', '#c04a8b', ['வாக்குறுதி: எல்லாருக்கும் லெமன் சோடா', 'His promise: lemon soda for all']],
    [['Streamer முருகேசன்', 'Streamer Murugesan'], ['YouTube', 'YouTube'], '📹', '#d8262c', ['முதல் live. Mic on பண்ண மறந்துட்டாரு', 'First live. Forgot to turn on the mic']],
  ];
  add({
    id: 'job', todo: () => t('முருகேசனுக்கு இன்னும் வேலை பாக்கி இருக்கு! "வேலைய விடு"-ஐ தட்டு', 'Murugesan still has jobs left! Tap "Quit this job"'), title: () => t('முருகேசன்', 'Murugesan'),
    html: () => `
      <h2>${t(`ஒரே வருஷம், ${JOBS.length} வேலை!`, `One year, ${JOBS.length} jobs!`)}</h2><div class="idcard"></div>
      <div class="next27" hidden><p class="lead">${t('2027-ல இவருக்கு என்ன வேலை? நீயே முடிவு பண்ணு!', 'What is his job in 2027? You decide!')}</p><div class="chips">${NEXT.map((x, i) => `<button type="button" data-j="${i}" aria-pressed="false">${x[2]} ${t(...x[0]).replace(/ (முருகேசன்|Murugesan)$/, '')}</button>`).join('')}</div></div>
      <button class="cta quit" type="button">${t('வேலைய விடு', 'Quit this job')}</button>
      <p class="fine">${t(`முருகேசன் ${D.murugesan.n} streams, ${num(D.murugesan.h)} மணி நேரம் உழைச்சார்`, `Murugesan worked ${D.murugesan.n} streams and ${num(D.murugesan.h)} hours`)}</p>${hexSpot('job')}`,
    run(el) {
      let i = 0;
      const hire = n => {
        all(el, '[data-j]', b => b.setAttribute('aria-pressed', +b.dataset.j === n));
        const x = NEXT[n]; if (!x) return;
        const card = $('.idcard', el); card.style.setProperty('--c', x[3]);
        card.innerHTML = `<header>${t('ஊழியர் அட்டை', 'EMPLOYEE CARD')} <small>2027</small></header><div class="photo">${Art.murugesan(x[3])}<i>${x[2]}</i></div><strong>${t(...x[0])}</strong><span>${t(...x[1])}</span><p class="slip"><b>${t('முதல் நாள் report', 'First-day report')}</b>${t(...x[4])}<b>${t('வேலை வாங்கி கொடுத்தவர்', 'Hired by')}: ${esc(state.name || 'TG fan')}</b></p>`;
      };
      all(el, '[data-j]', b => { b.onclick = () => { const n = +b.dataset.j; store.set('job27', n); hire(n); sfx.good(); burst([NEXT[n][2], '🧡']); }; });
      const show = () => {
        const done = i === JOBS.length, [who, game, icon, colour, id] = JOBS[Math.min(i, JOBS.length - 1)];
        $('.idcard', el).style.setProperty('--c', done ? '#ff5c00' : colour);
        $('.idcard', el).innerHTML = done
          ? `<header>${t('ஓய்வு பெற்றார்', 'RETIRED')}</header><div class="photo">${Art.murugesan()}<i>🏖️</i></div><strong>${t('2027-ல வேற வேலை தேடலாம்', 'Job hunting again in 2027')}</strong>`
          : `<header>${t('ஊழியர் அட்டை', 'EMPLOYEE CARD')} <small>${i + 1}/${JOBS.length}</small></header><div class="photo">${Art.murugesan(colour)}<i>${icon}</i></div><strong>${who}</strong><span>${game}</span><p class="slip"><b>⏱ ${D.jobs[i].h} ${t('மணி நேரம்', 'hours')} · ${D.jobs[i].n} shift</b>${t(...PAY[i])}<b>${t('சம்பளம்: NOTU', 'Salary: NOTU')}</b></p>${link(id, t('Stream', 'Stream'))}`;
        el.classList.toggle('hiring', done); $('.next27', el).hidden = !done; if (done) hire(store.get('job27', -1));
        $('.quit', el).textContent = done ? t('மறுபடியும் சேரு', 'Hire him again') : t('வேலைய விடு', 'Quit this job');
      };
      $('.quit', el).onclick = () => {
        const card = $('.idcard', el); i = i === JOBS.length ? 0 : i + 1; sfx.tap(); show();
        card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
        if (i === JOBS.length) { complete('job'); burst(['🏖️', '🧡']); sfx.win(); }
      };
      show();
    },
  });

  /* Lucky king: three pulls with a real 1% chance each, then a bonus round that only pretends to help. */
  const FAILS = [['அட ஆண்டவா!', 'Ada Aandava!'], ['சரி, சாவட்டும் விடுங்க!', 'Fine, let it die!'], ['பொறுமையே பெருமை ப்ரோ!', 'Patience is pride, bro!'], ['பைத்தியம் பிடிக்குது ப்ரோ!', 'I am going mad, bro!'], ['ஐயய்யோ! எல்லாம் போச்சு!', 'Aiyayyo! All gone!'], ['கிட்ட வந்துச்சு... ஆனா இல்ல!', 'So close... but no!']];
  // Bonus endings: [last reel, Tamil, English]. Each visit takes the next one, so nobody sees the same line twice in a row.
  const BONUS = [
    ['💀', 'NOTTU! நீ ஒரு அதிர்ஷ்டம் கெட்டவன்! 😂', 'NOTTU! You are one unlucky soul! 😂'],
    ['🎁', 'Bonus-னு சொன்னதும் நம்பிட்டியா? NOTTU! 😂', 'You believed the word bonus? NOTTU! 😂'],
    ['🚌', 'உன் அதிர்ஷ்டம் கடைசி bus-ல போயிடுச்சு! NOTTU!', 'Your luck left on the last bus! NOTTU!'],
    ['🏖️', 'ரெண்டு கிரீடம் வந்துச்சு, மூணாவது leave-ல இருக்கு! NOTTU!', 'Two crowns came, the third is on leave! NOTTU!'],
    ['🪬', 'எனக்கு நானே வெச்சுக்கிட்ட சூனியம்! NOTTU! 😭', 'I put this curse on myself! NOTTU! 😭'],
    ['😭', 'நீ தொட்டதும் machine-ஏ அழுதுடுச்சு! NOTTU!', 'You touched it and the machine cried! NOTTU!'],
    ['🤝', 'அதிர்ஷ்ட ராஜாவே உனக்கு ஆறுதல் சொல்றாரு! NOTTU!', 'Even the Lucky King feels sorry for you! NOTTU!'],
    ['🍋', 'முருகேசன் கடையில சோடா குடிச்சிட்டு 2027-ல வா! NOTTU!', "Have a soda at Murugesan's and come back in 2027! NOTTU!"],
    ['🧘', 'சாமியார்: "உன் ஜாதகத்துல jackpot-ஏ இல்ல மகனே!" NOTTU!', 'Samiyar: "There is no jackpot in your stars, my child!" NOTTU!'],
    ['📅', 'ஒரு வருஷ கெட்ட நேரமும் இன்னைக்கே வந்துடுச்சு! NOTTU!', "A whole year's bad luck came today! NOTTU!"],
    ['🔌', 'Jackpot வர்ற நேரத்துல current போயிடுச்சு! NOTTU! ⚡', 'The power went just as the jackpot came! NOTTU! ⚡'],
    ['👻', 'உன் jackpot-ஐ பேய் தூக்கிட்டு ஓடிடுச்சு! NOTTU!', 'A ghost ran off with your jackpot! NOTTU!'],
  ];
  const REEL = ['💀', '🍌', '💣', '🐔', '🧨', '🤡'];
  add({
    id: 'luck', todo: () => t('அதிர்ஷ்டத்தை சோதிக்காம ஓடுறியா? இழு!', 'Running away without testing your luck? Pull!'), title: () => t('அதிர்ஷ்ட ராஜா', 'The Lucky King'),
    html: () => `
      <h2>${t('99% கெட்ட நேரம், 1% Jackpot', '99% bad luck, 1% jackpot')}</h2>
      <div class="king">${Art.raja()}</div>
      <div class="reels" aria-hidden="true"><span>👑</span><span>👑</span><span>👑</span></div>
      <p class="verdict" role="status">${t('மூணே மூணு தடவ தான். தைரியம் இருந்தா இழு!', 'Three pulls only. Go on, if you dare!')}</p>
      <button class="cta big pull" type="button">${t('இழு!', 'Pull!')} 1/3</button>${play('HWPYVoYQDiM', 1, 30, t('நிஜ அதிர்ஷ்ட ராஜாவை பாரு', 'Watch the real Lucky King'))}`,
    run(el) {
      let pulls = 0, spin, stop;
      const btn = $('.pull', el), reels = [...el.querySelectorAll('.reels span')], say = text => { $('.verdict', el).textContent = text; };
      const any = () => REEL[Math.floor(Math.random() * REEL.length)];
      const land = faces => faces.forEach((g, i) => { reels[i].textContent = g; });
      const fails = mix(FAILS), turn = store.get('bonus', Math.floor(Math.random() * BONUS.length)) % BONUS.length;
      const over = (line, win) => {
        complete('luck'); btn.disabled = false; btn.classList.remove('hinting'); btn.classList.add('alt'); btn.textContent = `📜 ${t('Certificate வாங்கிக்கோ', 'Take your certificate')}`;
        btn.onclick = () => {
          popup(`<canvas class="cert" width="1080" height="1350" role="img"></canvas><div class="row center"><button class="pill save" type="button">⬇ Save</button><button class="pill share" type="button" hidden>${t('Share', 'Share')}</button></div>`, t('மூடு', 'Close'));
          const box = $('.notice'), c = $('.cert', box); FanCard.luck(c, line, win); FanCard.wire(c, $('.save', box), $('.share', box));
        };
      };
      btn.onclick = () => {
        const bonus = ++pulls > 3;
        btn.disabled = true; $('.king', el).innerHTML = Art.raja(); say('...');
        spin = setInterval(() => reels.forEach((r, i) => { if (!bonus || i === 2 || r.textContent !== '👑') r.textContent = bonus && Math.random() < 0.12 ? '👑' : any(); }), 70);
        stop = setTimeout(() => {
          clearInterval(spin);
          if (bonus) { const [face, ta, en] = BONUS[turn]; store.set('bonus', turn + 1); land(['👑', '👑', face]); $('.reels', el).classList.add('cursed'); sfx.bad(); say(t(ta, en)); burst([face, '😂']); return over(t(ta, en)); }
          if (Math.random() < 0.01) { land(['👑', '👑', '👑']); $('.king', el).innerHTML = Art.raja('win'); burst(['👑', '🧡', '💰']); sfx.win(); const line = t('JACKPOT! அந்த உண்மையான 1% நீ தான்!', 'JACKPOT! You are the real 1%!'); say(line); return over(line, true); }
          const [a, b] = [any(), any()];
          land([a, b, REEL.find(x => x !== a && x !== b)]); sfx.bad(); btn.disabled = false; say(t(...fails[pulls - 1]));
          if (pulls < 3) { btn.textContent = `${t('இழு!', 'Pull!')} ${pulls + 1}/3`; return; }
          btn.textContent = t('🎁 Bonus round!', '🎁 Bonus round!'); btn.classList.add('hinting');
        }, bonus ? 2200 : 800);
      };
      return () => { clearInterval(spin); clearTimeout(stop); };
    },
  });

  /* GTA 6 */
  add({
    id: 'gta', mood: 'sunset', todo: () => t('6 star வரலையே! போலீஸ் இன்னும் உன்னை கண்டுக்கவே இல்ல', 'Not at 6 stars yet! The police have not even noticed you'), title: () => t('GTA 6 வந்தாச்சு', 'GTA 6 is here'),
    html: () => `
      <i class="sun" aria-hidden="true"></i>${Art.palm()}
      <h2>${t('Wanted level ஏத்து!', 'Raise your wanted level!')}</h2>
      <div class="stars">${Array.from({ length: 6 }, (_, i) => `<button type="button" class="${i ? '' : 'next'}" aria-label="${t('நட்சத்திரம்', 'Star')} ${i + 1}">${Art.star()}</button>`).join('')}</div>
      <div class="facts" role="status"></div>${hexSpot('gta')}`,
    run(el) {
      const max = Math.max(...D.gtaParts.map(p => p[1]));
      const facts = [
        t(`<b>${day(D.top.start)}</b> அன்னைக்கு Part 1 ஆரம்பம்`, `Part 1 went live on <b>${day(D.top.start)}</b>`),
        t(`Part 1-க்கு <b>${views(D.top.views)}</b> பார்வைகள்`, `Part 1 has <b>${views(D.top.views)}</b> views`),
        t('அது தான் 2026-ஓட பெரிய stream!', 'It is their biggest stream of 2026!'),
        t(`மொத்தம் <b>${num(D.gta6.h)} மணி நேரம்</b> GTA 6`, `<b>${num(D.gta6.h)} hours</b> of GTA 6 in all`),
        t(`<b>${D.gta6.n}</b> streams, <b>${views(D.gta6.v)}</b> பார்வைகள்`, `<b>${D.gta6.n}</b> streams, <b>${views(D.gta6.v)}</b> views`),
        `<span class="bars">${D.gtaParts.map(([p, v]) => `<i style="height:${Math.max(4, v / max * 100)}%"><small>${p}</small></i>`).join('')}</span><small>${t('Part 1 முதல் 15 வரை பார்வைகள்', 'Views for parts 1 to 15')}</small>${link(D.top.id, t('Part 1 பாரு', 'Watch part 1'))}`,
      ];
      let level = 0;
      const stars = [...el.querySelectorAll('.stars button')];
      stars.forEach((s, i) => { s.onclick = () => {
        if (i < level) return;
        if (i > level) { sfx.bad(); toast(t(`ஒன்னு ஒன்னா! அடுத்தது star ${level + 1}`, `One at a time! Star ${level + 1} is next`)); return; }
        s.classList.remove('next'); s.classList.add('lit'); stars[i + 1]?.classList.add('next');
        $('.facts', el).insertAdjacentHTML('beforeend', `<p>${facts[level++]}</p>`);
        level === 6 ? sfx.siren() : sfx.chime(level * 2); $('.facts', el).lastElementChild.scrollIntoView({ block: 'nearest' });
        if (level === 6) complete('gta');
        if (level === 6) burst(['🚁', '⭐', '🚓']);
      }; });
    },
  });

  /* The longest stream: drag the sun across the sky until the moon takes over. */
  const HOURS = [ // [hours into the stream, who speaks, Tamil, English]
    [0, '☀️', 'Good morning bro! நானும் duty, நீங்களும் duty', 'Good morning bro! I am on duty, you are on duty'],
    [1.4, '📺', 'Election result-ஆ? Game-ஆ? ரெண்டும் ஒரே live-ல!', 'Election results or games? Both, in one live!'],
    [2.6, '☀️', 'உச்சி வெயில்! சாப்பாட்டுக்கு எந்திரிப்பீங்க தானே?', 'Peak heat! You will get up for lunch, right?'],
    [4, '☀️', '...எந்திரிக்கவே இல்ல 😳', '...they never got up 😳'],
    [5.4, '☕', 'டீ வந்துச்சு. Stream நிக்கல', 'Tea came. The stream did not stop'],
    [6.6, '☀️', 'Bro, என் shift முடிஞ்சுது. நான் கிளம்புறேன். நீங்க?', 'Bro, my shift is over. I am leaving. And you?'],
    [7.4, '🌙', 'வணக்கம்! ...இரு, காலையில இருந்து இன்னுமா live?!', 'Hello! ...wait, still live since morning?!'],
    [9, '🌙', 'எனக்கே தூக்கம் வருது. இவங்களுக்கு வரல!', 'Even I am sleepy. They are not!'],
    [10.4, '🦉', 'ஆந்தை நான், நானே தூங்க போறேன்', 'I am an owl, and I am going to bed'],
    [11.3, '🌙', '11 மணி நேரம்! சாமி, உங்களுக்கு ஒரு கும்பிடு 🙏', '11 hours! I bow to you 🙏'],
  ];
  // What the chat worried about as the hours passed: [hours in, message, English].
  const CHAT = [[1.2, 'Bros, சாப்டீங்களா?', 'Bros, did you eat?'], [2.4, 'Lunch time bros! 🍛', 'Lunch time, bros! 🍛'], [3.6, 'சாப்டீங்களா இல்லையா?!', 'Did you eat or not?!'], [5, 'டீ-யாவது குடிங்க bros ☕', 'At least have some tea, bros ☕'], [6.4, 'உக்காந்தே இருக்கீங்க, முதுகு வலிக்கலையா?', 'Sitting all day, does your back not hurt?'], [7.8, 'Dinner-ஆவது சாப்டீங்களா? 🥺', 'Dinner at least? 🥺'], [9.2, 'போதும் bros, போய் தூங்குங்க!', 'Enough, bros, go and sleep!'], [10.6, '11 hours! Hats off bros 🧡🖤', '11 hours! Hats off, bros 🧡🖤']];
  // Election day: Vivek and Prem stand as candidates, in the poses from that stream's picture. No real parties. [pose, pose], lines.
  const LEADERS = {
    prem: { name: ['பிரேம்', 'Prem'], pose: ['namaste', 'flat'], lines: [
      ['99% தோல்வி, 1% வெற்றி. அந்த 1% நீங்க போடுற ஓட்டு!', '99% defeat, 1% victory. That 1% is your vote!'], ['நான் ஜெயிச்சா தினமும் ராத்திரி 8 மணிக்கு live!', 'If I win: a live every night at 8!'], ['வேலை இல்லாதவங்களுக்கு முருகேசன் கிட்ட வேலை!', 'No job? Murugesan will hire you!']] },
    vivek: { name: ['விவேக்', 'Vivek'], pose: ['high', 'fist'], lines: [
      ['சாப்பாடு கூட வேணாம், உங்க ஓட்டு போதும்!', 'I do not even need lunch, only your vote!'], ['நான் ஜெயிச்சா வீட்டுக்கு ஒரு GTA 6 இலவசம்!', 'If I win: one free GTA 6 for every home!'], ['பேய் வந்தா கூட ஓட்டு கேப்பேன்!', 'I will ask even a ghost for its vote!']] },
  };
  add({
    id: 'long', mood: 'sky', todo: () => t('Live இன்னும் முடியல! சூரியனை கடைசி வரைக்கும் இழு', 'The live is not over! Drag the sun all the way'), title: () => t('நீண்ட நாள்', 'The longest day'),
    html: () => `
      <h2>${t(`${day(D.longest.start)}: வருஷத்தோட நீளமான stream`, `${day(D.longest.start)}: the longest stream of the year`)}</h2>
      <div class="sky" data-drag><i class="twinkle"></i><button class="orb" type="button" tabindex="-1" aria-hidden="true"><b></b></button><div class="ground"></div><div class="house"><i></i><i></i><small>LIVE</small></div><span class="cups"></span><div class="chat" aria-hidden="true"></div>${['vivek', 'prem'].map(k => [k, LEADERS[k]]).map(([k, x]) => `<button class="cand" type="button" data-who="${k}" aria-label="${t(...x.name)}: ${t('ஓட்டு போடு', 'vote')}"><span>${Art.leader(k, x.pose[0])}</span><small>${t(...x.name)} 🗳️ <b>0</b></small></button>`).join('')}</div>
      <p class="huge clock"></p><p class="unit gone-by"></p><p class="bubble say" role="status"></p>
      <label class="fine" for="hours">${t('சூரியனை பிடிச்சு இழு ☀️ 👉 🌙 வேட்பாளரை தட்டி ஓட்டு போடு 🗳️', 'Drag the sun ☀️ 👉 🌙 Tap a candidate to vote 🗳️')}</label>
      <input id="hours" type="range" min="0" max="${D.longest.seconds}" step="60" value="0" data-drag>
      <div class="end" hidden><p class="lead result"></p>${link(D.longest.id, t('அந்த stream-ஐ பாரு', 'Watch that stream'))}</div>${hexSpot('long')}`,
    run(el) {
      const r = $('#hours', el), sky = $('.sky', el), orb = $('.orb', el), total = D.longest.seconds, base = D.longest.start.slice(11, 16).split(':').map(Number), SET = 0.62;
      let line, heard = '', moon = false, won = false;
      const votes = { prem: 0, vivek: 0 };
      const result = () => {
        const gap = votes.vivek - votes.prem, first = t(...LEADERS[gap > 0 ? 'vivek' : 'prem'].name);
        $('.result', el).textContent = !votes.vivek && !votes.prem ? t('ஒரு ஓட்டு கூட விழல! அப்போ ரெண்டு பேரும் deposit காலி 😂', 'Not one vote! Both lose their deposit 😂')
          : gap ? t(`${Math.abs(gap)} ஓட்டு வித்தியாசத்துல ${first} வெற்றி! ஆனா live-ல ஆட்சி ரெண்டு பேரும் தான் 🧡🖤`, `${first} wins by ${Math.abs(gap)}! But the live belongs to both 🧡🖤`)
          : t('ரெண்டு பேருக்கும் சம ஓட்டு! கூட்டணி ஆட்சி தான் 🧡🖤', 'A tie! It has to be a coalition 🧡🖤');
      };
      all(el, '.cand', c => {
        c.onpointerdown = e => e.stopPropagation(); // a vote is not a drag of the sun
        c.onclick = () => {
          const x = LEADERS[c.dataset.who], n = votes[c.dataset.who]++;
          $('span', c).innerHTML = Art.leader(c.dataset.who, x.pose[(n + 1) % 2]); $('b', c).textContent = n + 1; $('.say', el).textContent = `${t(...x.name)}: "${t(...x.lines[n % x.lines.length])}"`;
          c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); sfx.chime(n % 12); if (won) result();
        };
      });
      const show = () => {
        const s = +r.value, m = base[0] * 60 + base[1] + Math.floor(s / 60), h = Math.floor(m / 60), p = s / total, night = p >= SET;
        const arc = night ? (p - SET) / (1 - SET) : p / SET; // one arc for the sun, one for the moon
        orb.style.left = `${night ? 6 + arc * 66 : 12 + arc * 78}%`; orb.style.top = `${night ? 74 - Math.sin(arc * Math.PI * 0.6) * 62 : 12 + (arc < 0.35 ? 0 : ((arc - 0.35) / 0.65) ** 2 * 66)}%`;
        if (night !== moon) { moon = night; orb.classList.toggle('moon', night); sfx.boing(); }
        $('.clock', el).textContent = `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
        $('.gone-by', el).textContent = t(`${(s / 3600).toFixed(1)} மணி நேரம் ஆச்சு`, `${(s / 3600).toFixed(1)} hours in`);
        const now = [...HOURS].reverse().find(x => x[0] <= s / 3600 + 0.01);
        if (now !== line) { line = now; $('.say', el).textContent = `${now[1]} ${t(now[2], now[3])}`; if (s) sfx.tap(); }
        const said = CHAT.filter(x => x[0] <= s / 3600).slice(-2), key = said.map(x => x[0]).join();
        if (key !== heard) { heard = key; $('.chat', el).innerHTML = said.map(x => `<span>${t(x[1], x[2])}</span>`).join(''); }
        $('.cups', el).textContent = '☕'.repeat(Math.floor(s / 5400));
        $('#stage').style.setProperty('--night', Math.min(1, Math.max(0, (p - 0.4) / 0.3)));
        r.setAttribute('aria-valuetext', $('.clock', el).textContent);
        sky.classList.toggle('tired', p > 0.72 && p < 0.995);
        if (p >= 0.995 && !won) { won = true; result(); complete('long'); $('.end', el).hidden = false; burst(['🌙', '⭐', '☕']); sfx.win(); }
      };
      let x0 = null, v0 = 0;
      sky.onpointerdown = e => { x0 = e.clientX; v0 = +r.value; sky.setPointerCapture(e.pointerId); orb.classList.add('held'); };
      sky.onpointermove = e => { if (x0 === null) return; r.value = v0 + (e.clientX - x0) / sky.getBoundingClientRect().width * total * 0.75; show(); };
      sky.onpointerup = sky.onpointercancel = () => { x0 = null; orb.classList.remove('held'); };
      r.oninput = show; show();
      return () => $('#stage').style.removeProperty('--night');
    },
  });

  /* Podcast: turn the dial through the static to find each long talk. */
  const tonight = x => {
    const now = Date.now(), live = now >= WRAP && now < WRAP_END, over = now >= WRAP_END;
    const line = live ? t('🔴 இப்போ தான் signal வருது! Live-க்கு ஓடு!', '🔴 The signal is here! Run to the live!') : over ? t('Live முடிஞ்சுது! Channel-ல முழுசா பாரு', 'The live is over! Watch it all on the channel') : t('ராத்திரி 7 மணிக்கு தான் signal வரும்... அது வரைக்கும் கர்ர்ர்...', 'The signal arrives at 7 PM... until then, krrrr...');
    return `<small>● ${x.tag} · ${day('2026-12-31')} · 7 PM IST</small><strong>${t(...x.name)}</strong><p>${line}</p><div class="row center"><a class="yt" href="https://www.youtube.com/@tamilgaming/${over ? 'streams' : 'live'}" target="_blank" rel="noopener">▶ ${t('Channel-க்கு போ', 'Go to the channel')}</a></div>`;
  };
  const TALKS = [
    { at: 70, id: '1uOlxXi5Muc', name: ['AI: The Good, The Bad, The Ugly', 'AI: The Good, The Bad, The Ugly'], tag: 'PODCAST', line: ['"இங்க இருக்கற ஒருத்தர் AI தான். அது யாரு, கண்டுபிடிங்க பாக்கலாம்!"', '"One of the people here is an AI. Try to find out who!"'], clip: [103, 120] },
    { at: 50, id: '-Ge6945Hx1w', name: ['2026 Gaming Rewind', '2026 Gaming Rewind'], tag: 'PODCAST', line: ['"நீங்கள் கேட்டுக்கொண்டிருப்பது தமிழ் கேமிங்..."', '"You are listening to Tamil Gaming..."'], clip: [0, 16] },
    { at: 10, id: 'ArGuh5E_-JE', name: ['16-ஆம் ஆண்டு Q & A', '16th year Q & A'], tag: 'Q & A', line: ['16-ஆம் வருஷம் ஆரம்பம். கேள்வி கேளு, பதில் வரும்!', 'Year sixteen begins. You ask, they answer!'] },
    { at: 30, id: '31ZosZ7lDvY', name: ['The Game Awards 2026', 'The Game Awards 2026'], tag: 'WATCH PARTY', line: ['விடிய விடிய முழிச்சு எல்லாரும் சேர்ந்து பாத்தது', 'Everyone stayed up to watch it together'] },
    { at: 90, wrap: true, id: D.wrap?.id, name: ['2026-ன் மிகப்பெரிய சம்பவங்கள்', '2026 Major Wrap-Up'], tag: 'PODCAST' }, // tools/refresh_data.py fills D.wrap once the live is over
  ];
  // The year-end podcast, announced on the channel's community page. The text follows the clock in India.
  const WRAP = Date.parse('2026-12-31T19:00:00+05:30'), WRAP_END = Date.parse('2027-01-01T00:00:00+05:30');
  const wrapUp = () => {
    const now = Date.now(), live = now >= WRAP && now < WRAP_END, today = now >= Date.parse('2026-12-31T00:00:00+05:30');
    const when = live ? t('🔴 இப்போ live நேரம்!', '🔴 It is live time!') : now >= WRAP_END ? t('டிச 31-ல நடந்துச்சு', 'It happened on Dec 31') : today ? t('இன்னைக்கு ராத்திரி 7 மணிக்கு!', 'Tonight at 7 PM IST!') : t('டிச 31, ராத்திரி 7 மணிக்கு!', 'Dec 31 at 7 PM IST!');
    return `<a class="wrapup" href="https://www.youtube.com/@tamilgaming/${now >= WRAP_END ? 'streams' : 'live'}" target="_blank" rel="noopener"><small>🎙️ ${when}</small><strong>${t('2026-ன் மிகப்பெரிய சம்பவங்கள்', '2026 Major Wrap-Up')}</strong><span>${t('Gaming, சினிமா, அரசியல், இசை, sports, tech', 'Gaming, cinema, politics, music, sports, tech')}</span></a>`;
  };
  add({
    id: 'pod', todo: () => t('5 station-ஐயும் கண்டுபிடி! Dial-ஐ திருப்பு 📻', 'Find all 5 stations! Turn the dial 📻'), title: () => t('Podcast', 'Podcast'),
    html: () => `
      <h2>${t('Game இல்லாம பேசுனா கூட கேட்டுட்டே இருக்கலாம்', 'No game, only talk, and we still stayed')}</h2>
      ${wrapUp()}
      <div class="radio"><div class="window" role="status"></div><div class="scale" aria-hidden="true">${TALKS.map(x => `<i style="left:${x.at}%"></i>`).join('')}<b></b></div>
        <label for="dial">${t('Station-ஐ தேடு', 'Find the stations')} <em>0/${TALKS.length}</em></label><input id="dial" type="range" min="0" max="100" value="0" data-drag></div>
      <p class="lead">${t(`${['', 'ஒரு', 'ரெண்டு', 'மூணு'][D.podcast.n] || D.podcast.n} podcast மட்டுமே <b>${D.podcast.h} மணி நேரம்</b>`, `${D.podcast.n} podcasts alone ran for <b>${D.podcast.h} hours</b>`)}</p>
      <a class="yt" href="https://www.youtube.com/@tamilgaming/podcasts" target="_blank" rel="noopener">▶ ${t('எல்லா podcast-உம்', 'All their podcasts')}</a>`,
    run(el) {
      const dial = $('#dial', el), win = $('.window', el), heard = new Set();
      let on, fuzzAt = 0;
      const show = () => {
        $('.scale b', el).style.left = `${dial.value}%`;
        const x = TALKS.find(s => Math.abs(s.at - dial.value) <= 3);
        if (!x && performance.now() > fuzzAt) { sfx.noise(); fuzzAt = performance.now() + 180; }
        if (x === on && win.innerHTML) return;
        on = x; win.classList.toggle('tuned', !!x);
        if (!x) { win.innerHTML = `<p class="fuzz">${t('கர்ர்ர்... சிக்னல் இல்ல...', 'Krrrr... no signal...')}</p>`; return; }
        const d = x.wrap ? D.wrap : D.talks[x.id]; heard.add(x.at); sfx.good();
        $('.radio em', el).textContent = `${heard.size}/${TALKS.length}`;
        if (!d) { win.innerHTML = tonight(x); if (heard.size === TALKS.length) { complete('pod'); burst(['🎙️', '🧡']); } return; }
        const line = x.line || ['வருஷத்தோட கடைசி அரட்டை: game, சினிமா, அரசியல், இசை எல்லாமே!', 'The last big talk of the year: games, cinema, politics, music and more!'];
        win.innerHTML = `<small>● ${x.tag} · ${day(d.start)} · ${(d.seconds / 3600).toFixed(1)} ${t('மணி', 'h')} · ${views(d.views)} ${t('பார்வைகள்', 'views')}</small><strong>${t(...x.name)}</strong><p>${t(...line)}</p><div class="row center">${x.clip ? play(x.id, ...x.clip, t('கேளு', 'Listen'), t(...x.line)) : ''}${link(x.id, t('முழு live', 'Full live'))}</div>`;
        if (heard.size === TALKS.length) complete('pod');
        if (heard.size === TALKS.length) burst(['🎙️', '🧡']);
      };
      dial.oninput = show; show();
    },
  });

  /* Meetups: drag along the dotted line to tear each ticket. A tap or Enter tears it for you. */
  const MEETS = [
    ['#8', t => t('கோயம்புத்தூர்', 'Coimbatore'), '2026-01-23', '41rucpn4hHI', t => t('Nvidia RTX AI PC Day', 'Nvidia RTX AI PC Day')],
    ['#9', t => t('சென்னை Turf', 'Chennai Turf'), '2026-03-14', 'NI_mcYsgMDo', t => t('முதல் சொந்த meetup', 'Their first own meetup')],
    ['#10', t => t('போரூர், சென்னை', 'Porur, Chennai'), '2026-03-29', 'cQtHi2RyoLM', t => t('குடும்பத்தோட வந்தாங்க', 'Fans came with family')],
  ];
  // Pictures YouTube itself shows for the three meetup videos: [video, picture].
  const WALL = [['41rucpn4hHI', 'mqdefault'], ['NI_mcYsgMDo', 'mq2'], ['cQtHi2RyoLM', 'mq1'], ['41rucpn4hHI', 'mq2'], ['NI_mcYsgMDo', 'mqdefault'], ['cQtHi2RyoLM', 'mq2'], ['41rucpn4hHI', 'mq3'], ['NI_mcYsgMDo', 'mq3'], ['cQtHi2RyoLM', 'mqdefault']];
  const wall = el => {
    const place = id => MEETS.find(m => m[3] === id)[1](t);
    el.innerHTML = `<h2>${t('நம்ம குடும்ப album 🧡🖤', 'Our family album 🧡🖤')}</h2><div class="wall">${WALL.map(([id, pic], i) => `<button type="button" data-p="${i}" style="--r:${[-4, 3, -2, 4, -3, 2, -4, 3, -2][i]}deg"><img src="https://i.ytimg.com/vi/${id}/${pic}.jpg" width="320" height="180" alt="TG Meetup, ${place(id)}"><span>${place(id)}</span></button>`).join('')}</div><p class="fine">${t('Photo-வை தட்டு, பெருசா பாரு', 'Tap a photo to see it bigger')}</p>`;
    all(el, '[data-p]', b => { b.onclick = () => { const [id, pic] = WALL[b.dataset.p]; popup(`<img class="big" src="https://i.ytimg.com/vi/${id}/${pic}.jpg" alt=""><h3>${place(id)}</h3>${link(id, t('Video பாரு', 'Watch the video'))}`, t('மூடு', 'Close')); }; });
    fit(true);
  };
  // One jagged edge shared by both halves, so the torn paper matches.
  const EDGE = Array.from({ length: 41 }, (_, i) => [i * 2.5, 50 + (i % 2 ? 1 : -1) * (1.5 + Math.random() * 3)]);
  function tearable(ticket) {
    const btn = $('button', ticket), [rest, top, low] = btn.children;
    let p = 0, x0 = null, moved = 0, ripAt = 0, raf;
    const paint = () => {
      const x = p * 100, edge = EDGE.filter(e => e[0] < x).concat([[x, 50]]).map(e => `${e[0]}% ${e[1]}%`);
      rest.style.clipPath = `inset(-2% 0 -2% ${x}%)`;
      top.style.clipPath = `polygon(0 0, ${x}% 0, ${[...edge].reverse().join(', ')})`;
      low.style.clipPath = `polygon(0 100%, ${edge.join(', ')}, ${x}% 100%)`;
      top.style.transformOrigin = low.style.transformOrigin = `${x}% 50%`;
      top.style.transform = `rotate(${p * 9}deg)`; low.style.transform = `rotate(${-p * 9}deg)`;
      btn.style.setProperty('--tip', `${x}%`);
    };
    const scrap = () => {
      if (calm.matches) return;
      const s = document.createElement('i'); s.className = 'scrap'; s.style.cssText = `left:${p * 100}%;--dx:${Math.random() * 60 - 30}px`;
      ticket.append(s); setTimeout(() => s.remove(), 700);
    };
    const pull = by => {
      if (by <= 0 || p >= 1) return;
      p = Math.min(1, p + by); paint();
      if (performance.now() > ripAt) { sfx.rip(); scrap(); ripAt = performance.now() + 55; }
      if (p >= 0.94) done();
    };
    const done = () => {
      p = 1; paint(); cancelAnimationFrame(raf); btn.disabled = true; x0 = null; sfx.rip(4); navigator.vibrate?.(40);
      ticket.classList.add('torn'); setTimeout(() => all(ticket, '.face', f => f.remove()), 800); if (!$('.ticket:not(.torn)', ticket.parentElement)) { complete('meet'); $('.album', ticket.parentElement).hidden = false; setTimeout(fit, 900); } burst(['🎟️', '🧡']);
    };
    const auto = () => { cancelAnimationFrame(raf); const go = () => { pull(0.045); if (p < 1) raf = requestAnimationFrame(go); }; calm.matches ? done() : go(); };
    btn.onpointerdown = e => { x0 = e.clientX; moved = 0; btn.setPointerCapture(e.pointerId); };
    btn.onpointermove = e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = e.clientX; moved += Math.abs(dx); pull(dx / btn.getBoundingClientRect().width); };
    btn.onpointerup = btn.onpointercancel = () => { x0 = null; };
    btn.onclick = e => { if (p < 1 && (e.detail === 0 || moved < 6)) auto(); };
    paint();
    return () => cancelAnimationFrame(raf);
  }
  add({
    id: 'meet', todo: () => t('Ticket கிழிக்காம உள்ள விடமாட்டாங்க! மூணையும் கிழி 🎟️', 'No entry with an untorn ticket! Tear all three 🎟️'), title: () => t('நேர்ல சந்திப்பு', 'Meetups'),
    html: () => `<h2>${t('Screen-க்கு வெளியவும் சந்திச்சோம்', 'We met outside the screen too')}</h2><p class="lead">${t('புள்ளி கோட்டுல இழுத்து கிழி 👉', 'Drag along the dotted line to tear 👉')}</p>
      ${MEETS.map(([n, place, date, id, note]) => { const face = `<b>${n}</b><span>TG MEETUP<small>ADMIT ONE</small></span><u></u>`; return `<div class="ticket" data-drag><div class="in"><strong>${place(t)}</strong><span>${day(date)} · ${note(t)}</span>${link(id, t('Video பாரு', 'Watch'))}</div><button type="button" aria-label="TG Meetup ${n}: ${t('ticket-ஐ கிழி', 'tear the ticket')}"><span class="face">${face}</span><span class="face" aria-hidden="true">${face}</span><span class="face" aria-hidden="true">${face}</span></button></div>`; }).join('')}<button class="cta album" type="button" hidden>📸 ${t('Photo album-ஐ திற', 'Open the photo album')}</button>`,
    run(el) { $('.album', el).onclick = () => { sfx.good(); wall(el); }; const stop = [...el.querySelectorAll('.ticket')].map(tearable); return () => stop.forEach(f => f()); },
  });

  /* Fundraisers: a quiet page. Nothing to win here, no jokes, no details about the people who were helped. */
  add({
    id: 'heart', mood: 'warm', title: () => t('மனசு', 'Heart'),
    html: () => `
      <p class="quiet" aria-hidden="true">🧡</p>
      <h2>${t('ரெண்டு நாள், game கொஞ்சம் வேற காரணத்துக்காக ஓடுச்சு', 'On two days, the games were for something else')}</h2>
      <p class="lead">${t('உதவி தேவைப்பட்ட ரெண்டு குடும்பங்களுக்காக, Tamil Gaming-உம் நண்பர்களும் சேர்ந்து live வந்தாங்க.', 'Tamil Gaming and their friends came live for two families who needed help.')}</p>
      <div class="links">${link(D.charityIds[0], day('2026-02-22'))}${link(D.charityIds[1], day('2026-10-04'))}</div>`,
    run() { complete('heart', true); },
  });

  /* Which TG fan are you? */
  const SERIES = [
    ['gta6', 'GTA 6', 'GTA 6'], ['horrornight', 'திகில் இரவு', 'Horror Night'], ['re9', 'Resident Evil 9', 'Resident Evil 9'], ['halloween', 'Halloween', 'Halloween'],
    ['bigwalk', 'Big Walk', 'Big Walk'], ['supersus', 'Super Sus', 'Super Sus'], ['scam', 'Scam With Your Friends', 'Scam With Your Friends'], ['moon', 'Moon Sweepers', 'Moon Sweepers'], ['roblox', 'Roblox', 'Roblox'],
    ['murugesan', 'முருகேசன் வேலைகள்', "Murugesan's jobs"], ['nostalgia', 'Nostalgia', 'Nostalgia'], ['wwe', 'WWE', 'WWE'],
    ['crimson', 'Crimson Desert', 'Crimson Desert'], ['phantom', 'Phantom Blade Zero', 'Phantom Blade Zero'], ['aot', 'Attack on Titan 3', 'Attack on Titan 3'], ['kcd', 'Kingdom Come 2', 'Kingdom Come 2'], ['acbf', 'AC Black Flag', 'AC Black Flag'], ['onimusha', 'Onimusha', 'Onimusha'], ['wolverine', 'Wolverine', 'Wolverine'],
    ['ark', 'ARK', 'ARK'], ['palworld', 'Palworld', 'Palworld'], ['forza', 'Forza Horizon 6', 'Forza Horizon 6'],
  ];
  add({
    id: 'fan', todo: () => t('ஒன்னு கூடவா பாக்கல?! ஏதாவது ஒன்னை tick பண்ணு', 'You watched nothing at all?! Tick at least one'), title: () => t('நீ எந்த ரசிகன்?', 'Which fan are you?'),
    html: () => `
      <h2>${t('நீ பார்த்ததை tick பண்ணு', 'Tick what you watched')}</h2>
      <div class="chips">${SERIES.map(([k, ta, en]) => `<button type="button" data-k="${k}" aria-pressed="${state.picks.has(k)}">${t(ta, en)}</button>`).join('')}</div>
      <div class="cardwrap"><canvas id="card" width="1080" height="1920" role="img"></canvas></div>
      <div class="row center"><button class="cta save" type="button">⬇ ${t('Card-ஐ save பண்ணு', 'Save the card')}</button><button class="cta share" type="button" hidden>${t('Share', 'Share')}</button></div>
      <p class="fine">${t('நீ தேர்ந்தெடுக்குறது உன் phone-லயே இருக்கும்.', 'Your choices stay on this device.')}</p>`,
    run(el) {
      const draw = () => FanCard.draw($('#card', el));
      all(el, '.chips button', b => { b.onclick = () => {
        const k = b.dataset.k; state.picks.has(k) ? state.picks.delete(k) : state.picks.add(k);
        b.setAttribute('aria-pressed', state.picks.has(k)); store.set('picks', [...state.picks]); sfx.tap(); if (state.picks.size) complete('fan'); draw();
      }; });
      FanCard.wire($('#card', el), $('.save', el), $('.share', el)); draw(); if (state.picks.size) complete('fan', true);
    },
  });

  /* Thank you */
  async function tell() {
    const url = 'https://logesh-udhayakumar.github.io/tg-wrapped-2026/';
    try {
      if (navigator.share) return await navigator.share({ title: 'TG Wrapped 2026', url });
      await navigator.clipboard.writeText(url); toast(t('Link copy ஆயிடுச்சு! நண்பனுக்கு paste பண்ணு', 'Link copied! Paste it to a friend'));
    } catch (e) { if (e.name !== 'AbortError') toast(url); }
  }
  add({
    id: 'bye', title: () => t('நன்றி', 'Thank you'),
    html: () => {
      const left = scenes.map((s, i) => [s, i]).filter(([s]) => HEX_IN.includes(s.id) && !state.hexes.has(s.id));
      return `
      ${left.length ? '' : `<p class="goldbar">${t('👑 அஞ்சு hexagon-உம் கிடைச்சாச்சு! உன் card இப்போ தங்கம்', '👑 You found all five hexagons! Your card is gold now')}</p>`}
      ${samiyarTV(!left.length)}
      <p class="bubble" role="status">${t(DANCE[0], DANCE[1])}</p><button class="plain more" type="button">${t('சாமி, ஒரு தடவ சொல்லிட்டு போங்க', 'Say it once before you go')}</button>
      <h2>${t('விவேக், பிரேம்: நன்றி 🧡🖤', 'Vivek and Prem: thank you 🧡🖤')}</h2>
      <p class="lead">${t('2011-ல இருந்து எங்க வீட்டு TV-யா இருக்கீங்க. கஷ்டமான நாள்ல சிரிக்க வெச்சீங்க. 2027-லயும் கூட இருப்போம்.', 'Since 2011 you have been our home TV. You made us laugh on hard days. We will be here in 2027 too.')}</p>
      ${left.length ? `<div class="hunt"><p><b>${t('குட்டி விளையாட்டு:', 'A small bonus game:')}</b> ${t(`${HEXES} channel-ல இந்த மாதிரி ஒரு மங்கலான <i class="hexa"></i> மறைஞ்சிருக்கு. அஞ்சையும் தட்டினா உன் ரசிகர் card தங்கமா மாறும்!`, `${HEXES} channels each hide a faint <i class="hexa"></i> like this. Tap all five and your fan card turns gold!`)}</p><p>${t('இன்னும் பாக்கி:', 'Still to find:')}</p><div class="row center">${left.map(([s, i]) => `<button class="pill" type="button" data-go="${i}">CH ${String(i + 1).padStart(2, '0')} ${s.title()}</button>`).join('')}</div></div>` : ''}
      <div class="row center"><a class="cta" href="https://www.youtube.com/@tamilgaming" target="_blank" rel="noopener">${t('Channel-க்கு போ', 'Visit the channel')}</a><button class="cta alt tell" type="button">${t('நண்பனுக்கு அனுப்பு', 'Send to a friend')}</button><button class="cta again" type="button">↺ ${t('முதல்ல இருந்து', 'Start over')}</button></div>`;
    },
    run(el) { all(el, '[data-go]', b => { b.onclick = () => go(+b.dataset.go); }); $('.tell', el).onclick = tell; $('.again', el).onclick = () => { state.freed = false; go(0); }; $('.host', el).classList.add('dancing'); return bless(el, [BYE], DANCE); },
  });
})();
