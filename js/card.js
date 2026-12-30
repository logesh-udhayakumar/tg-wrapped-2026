// The shareable 1080 x 1920 fan card, drawn on a canvas in the browser.
window.FanCard = (() => {
  const { state, HEXES, t, num, toast, sfx } = TGApp;
  const D = window.TG;
  const GROUPS = {
    vice: ['gta6'], ghost: ['horrornight', 're9', 'halloween'], coop: ['bigwalk', 'supersus', 'scam', 'moon', 'roblox'],
    job: ['murugesan'], old: ['nostalgia', 'wwe'], story: ['crimson', 'phantom', 'aot', 'kcd', 'acbf', 'onimusha', 'wolverine'], world: ['ark', 'palworld', 'forza'],
  };
  const TYPES = {
    none: ['புது வரவு', 'The Newcomer', 'உள்ள வா, இடம் இருக்கு!', 'Come in, there is room!', '#8c7a6b'],
    all: ['Daily Attendance', 'Daily Attendance', 'Leave-ஏ போடாத ரசிகன்', 'Never took a day off', '#ff5c00'],
    vice: ['Vice City Veteran', 'Vice City Veteran', '6 star வந்தாலும் ஓடுற ஆளு', 'Still running at six stars', '#e0408a'],
    ghost: ['பேய் Squad', 'Ghost Squad', 'Light போட்டுட்டு பேய் game பாக்குறவர்', 'Watches horror with the lights on', '#5b6f63'],
    coop: ['Co-op கூட்டாளி', 'Co-op Partner', 'நண்பனை முதல்ல தள்ளி விடுறவர்', 'First to push a friend off', '#2e86c9'],
    job: ['முருகேசன் மன்றம்', 'Murugesan Fan Club', '11 வேலைக்கும் கூட நின்னவர்', 'Stood by him through 11 jobs', '#2f8f4e'],
    old: ['Nostalgia தம்பி', 'Nostalgia Thambi', '"அந்த காலத்துல..." னு ஆரம்பிப்பவர்', 'Starts with "back in the day..."', '#8a5bd1'],
    story: ['கதை விரும்பி', 'Story Lover', 'Cutscene-ஐ skip பண்ணாதவர்', 'Never skips a cutscene', '#c0392b'],
    world: ['உலகம் சுற்றுபவர்', 'World Wanderer', 'Main mission-ஐ மறந்தவர்', 'Forgot the main mission', '#1f9e8f'],
  };
  function kind() {
    const p = state.picks, total = Object.values(GROUPS).flat().length;
    if (!p.size) return 'none';
    if (p.size >= total - 3) return 'all';
    // Share of each group watched. One-item groups count a little less, so one tick cannot beat a full set.
    return Object.entries(GROUPS).map(([k, list]) => [k, list.filter(x => p.has(x)).length / list.length * (list.length === 1 ? 0.6 : 1)])
      .sort((a, b) => b[1] - a[1])[0][0];
  }
  const hours = () => [...state.picks].reduce((n, k) => n + (D.series[k]?.h || 0), 0);
  const picture = svg => new Promise((ok, bad) => {
    const i = new Image(); i.onload = () => ok(i); i.onerror = bad;
    i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="960" height="990" '));
  });
  function hexPath(g, x, y, r) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i - Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); }

  // Centred text that shrinks until it fits.
  const writer = (g, W) => (s, y, size, fill, font = '"Baloo Thambi 2"', weight = 800, max = 940) => {
    do { g.font = `${weight} ${size}px ${font}, sans-serif`; } while (g.measureText(s).width > max && (size -= 4) > 24);
    if (weight === 800) { g.lineJoin = 'round'; g.lineWidth = size / 5; g.strokeStyle = '#1b1310'; g.strokeText(s, W / 2, y); }
    g.fillStyle = fill; g.fillText(s, W / 2, y);
  };

  // The Lucky King's certificate, 1080 x 1350.
  async function luck(c, line, win) {
    const [art] = await Promise.all([picture(Art.raja(win ? 'win' : 'sad')), document.fonts.load('800 80px "Baloo Thambi 2"', 'அA'), document.fonts.load('700 40px "Anek Tamil"', 'அA')]);
    const g = c.getContext('2d'), W = 1080, H = 1350;
    g.fillStyle = '#fff3c4'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(W / 2, 560); g.fillStyle = '#ffb347'; g.globalAlpha = 0.35; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(1300, -160); g.lineTo(1300, 160); g.fill(); } g.restore();
    g.lineWidth = 26; g.strokeStyle = '#8a1c3c'; g.strokeRect(34, 34, W - 68, H - 68); g.lineWidth = 6; g.strokeRect(66, 66, W - 132, H - 132);
    g.textAlign = 'center'; const write = writer(g, W), body = '"Anek Tamil"';
    write('TG WRAPPED 2026', 165, 54, '#ff9a52');
    write(t('அதிர்ஷ்ட சான்றிதழ்', 'CERTIFICATE OF LUCK'), 275, 96, '#ffc527', undefined, 800, 860);
    g.drawImage(art, W / 2 - 250, 315, 500, 516);
    write(t('இதனால் சகலருக்கும் அறிவிப்பது என்னவென்றால்', 'Let it be known to one and all that'), 890, 36, '#5a3a20', body, 700, 860);
    write(state.name || t('இந்த நபர்', 'this person'), 985, 88, '#ffffff', undefined, 800, 860);
    write(win ? t('1% அதிர்ஷ்டசாலி', 'is the lucky 1%') : t('99% அதிர்ஷ்டம் கெட்டவர்', 'is 99% unlucky'), 1085, 76, '#ff5c00', undefined, 800, 860);
    write(line, 1165, 40, '#1b1310', body, 700, 860);
    write(t('கையொப்பம்: அதிர்ஷ்ட ராஜா 👑', 'Signed: The Lucky King 👑'), 1245, 34, '#8a1c3c', body, 700, 860);
    c.setAttribute('aria-label', `${state.name} ${line}`);
  }

  let turn = 0;
  async function draw(c) {
    const mine = ++turn, gold = state.hexes.size === HEXES, key = kind(), [ta, en, lineTa, lineEn, colour] = TYPES[key];
    const [art] = await Promise.all([picture(Art.samiyar(gold)), document.fonts.load('800 80px "Baloo Thambi 2"', 'அA'), document.fonts.load('700 40px "Anek Tamil"', 'அA')]);
    if (mine !== turn) return; // a newer tick came in while loading
    const g = c.getContext('2d'), W = 1080, H = 1920, main = gold ? '#ffc527' : '#ff5c00';
    g.fillStyle = '#24160d'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(W / 2, 800); g.fillStyle = main; g.globalAlpha = 0.32;
    for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(1700, -210); g.lineTo(1700, 210); g.fill(); }
    g.restore();
    hexPath(g, W / 2, 740, 440); g.fillStyle = colour; g.fill(); g.lineWidth = 22; g.strokeStyle = '#1b1310'; g.stroke();
    g.save(); hexPath(g, W / 2, 740, 429); g.clip(); g.drawImage(art, W / 2 - 360, 440, 720, 742); g.restore();
    g.textAlign = 'center';
    const write = writer(g, W);
    write('TG WRAPPED 2026', 190, 92, '#fff3c4');
    if (gold) write(t('தங்க CARD', 'GOLDEN CARD'), 262, 46, main);
    if (state.name) write(state.name, 1262, 76, '#fff');
    write(t(ta, en), 1385, 124, gold ? main : '#fff3c4');
    write(t(lineTa, lineEn), 1462, 46, '#fff', '"Anek Tamil"', 700);
    if (state.picks.size) {
      write(num(hours()), 1640, 150, '#fff');
      write(t(`மணி நேரம் வரை, ${state.picks.size} series`, `hours, at most, across ${state.picks.size} series`), 1704, 44, '#fff3c4', '"Anek Tamil"', 700);
    }
    c.setAttribute('aria-label', `${state.name} ${t(ta, en)}. ${t(lineTa, lineEn)}`);
    c.dataset.type = key;
  }
  const file = c => new Promise(ok => c.toBlob(b => ok(new File([b], 'tg-wrapped-2026.png', { type: 'image/png' })), 'image/png'));
  function wire(c, save, share) {
    save.onclick = async () => {
      const url = URL.createObjectURL(await file(c)), a = document.createElement('a');
      a.href = url; a.download = 'tg-wrapped-2026.png'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
      sfx.good(); toast(t('Card save ஆகுது!', 'Saving your card!'));
    };
    if (navigator.canShare?.({ files: [new File([''], 'x.png', { type: 'image/png' })] })) {
      share.hidden = false;
      share.onclick = async () => { try { await navigator.share({ files: [await file(c)], title: 'TG Wrapped 2026' }); } catch { /* closed the share sheet */ } };
    }
  }
  return { draw, wire, kind, luck };
})();
