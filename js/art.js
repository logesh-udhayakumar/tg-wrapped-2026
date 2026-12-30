// Original artwork, drawn for this page. Nothing here is copied from the channel.
window.Art = (() => {
  const INK = '#1b1310';
  const wrap = (box, body, cls = '') =>
    `<svg class="art ${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="${box}" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

  const samiyar = (gold = false) => {
    const cloth = gold ? '#ffc527' : '#ff5c00', fold = gold ? '#c98900' : '#b83c00', beard = gold ? '#fff3c4' : '#ffffff';
    return wrap('0 0 320 330', `
      <path d="M150 42 118 6M170 42 204 8" fill="none"/><circle cx="116" cy="8" r="7" fill="${cloth}"/><circle cx="206" cy="8" r="7" fill="${cloth}"/>
      <path d="M44 330c4-62 36-96 84-104h66c48 8 78 42 84 104z" fill="${cloth}"/>
      <path d="M92 244c-8 28-8 58-4 86M232 244c8 28 8 58 4 86" fill="none" stroke="${fold}"/>
      <path d="M96 128c0-52 28-78 64-78s66 26 66 78-26 88-66 88-64-36-64-88z" fill="#c9834f"/>
      <path d="M90 118c-10-52 24-84 70-84s82 32 72 84c-44-20-98-20-142 0z" fill="${cloth}"/>
      <path d="M100 82c40-24 84-24 122 2M118 54c30-10 62-8 88 8" fill="none" stroke="${fold}"/>
      <path d="M96 150c-14 60 6 128 66 160 58-32 78-100 64-160-12 18-34 22-46 12-10-6-28-6-38 0-12 10-34 6-46-12z" fill="${beard}"/>
      <path d="M124 206c4 24 12 44 24 58M198 206c-4 24-12 44-22 56M161 214v66" fill="none" stroke="#b9aa9a" stroke-width="4"/>
      <ellipse class="mouth" cx="161" cy="186" rx="13" ry="16" fill="#5b1410"/>
      <rect x="104" y="112" width="48" height="36" rx="9" fill="#fff"/><rect x="170" y="112" width="48" height="36" rx="9" fill="#fff"/><path d="M152 126h18" fill="none"/>
      <path class="eyes" d="M116 133c6-8 18-8 24 0M182 133c6-8 18-8 24 0" fill="none"/>
      <g fill="#6b2f12" stroke-width="4"><circle cx="100" cy="246" r="7"/><circle cx="108" cy="266" r="7"/><circle cx="121" cy="284" r="7"/><circle cx="222" cy="246" r="7"/><circle cx="214" cy="266" r="7"/><circle cx="201" cy="284" r="7"/></g>
      <g class="palm"><path d="M252 330c-6-40-10-66-8-92" fill="none" stroke="${INK}" stroke-width="40"/><path d="M252 330c-6-40-10-66-8-92" fill="none" stroke="${cloth}" stroke-width="28"/>
      <path d="M220 214c-8-22-8-40-6-54 2-8 12-8 14 0l3 22v-42c1-9 14-9 15 0l2 38 5-40c2-9 14-7 14 2l-3 42 9-28c3-8 14-5 12 4l-13 60c-6 24-42 26-52-4z" fill="#c9834f"/></g>`, 'samiyar');
  };

  const rowdy = () => wrap('0 0 260 270', `
      <path d="M30 270c2-54 34-80 74-84h52c40 4 72 30 74 84z" fill="#3f6f5a"/>
      <path d="M96 186l34 40 34-40" fill="#c9834f"/><path d="M84 190c24 22 68 22 92 0l-8 28c-20 12-56 12-76 0z" fill="#d8262c"/>
      <path d="M70 96c0-44 24-66 60-66s60 22 60 66-22 92-60 92-60-48-60-92z" fill="#a9683c"/>
      <path d="M66 88c-10-50 30-72 66-70 40 0 70 24 60 70-10-22-26-30-44-30-26 12-60 8-82 30z" fill="${INK}"/>
      <path d="M72 82c36-14 80-14 116 0v-16c-36-14-80-14-116 0z" fill="#ff5c00"/>
      <path d="M82 100h40v12c0 18-34 18-38 2zM138 100h40l-2 14c-4 16-38 16-38-2zM122 104h16" fill="${INK}"/>
      <path d="M92 144c14-14 28-12 38-4 10-8 24-10 38 4-14 8-28 8-38 2-10 6-24 6-38-2z" fill="${INK}"/>
      <path d="M112 164c12 8 26 8 40-4" fill="none"/>
      <g class="loot"><rect x="188" y="150" width="42" height="92" rx="10" fill="#fff3c4" transform="rotate(12 209 196)"/><circle cx="214" cy="174" r="8" fill="#d8262c"/><path d="M200 196l20 4M197 212l20 4" fill="none"/></g>
      <path d="M182 236c4-16 20-20 34-12" fill="none" stroke="#a9683c" stroke-width="18"/>`, 'rowdy');

  const raja = (mood = 'sad') => wrap('0 0 240 230', `
      <path d="M22 230c4-34 34-50 64-52h68c30 2 60 18 64 52z" fill="#8a1c3c"/><path d="M86 178c18 16 50 16 68 0" fill="#fff3c4"/>
      <path d="M62 108c0-34 22-56 58-56s58 22 58 56-20 78-58 78-58-44-58-78z" fill="#c9834f"/>
      <path d="M58 78 46 18l36 26 38-40 38 40 36-26-12 60c-38-14-86-14-124 0z" fill="#ffc527"/><circle cx="120" cy="50" r="8" fill="#d8262c"/>
      ${mood === 'win'
        ? '<path d="M84 104c6-10 18-10 24 0M132 104c6-10 18-10 24 0" fill="none"/><path d="M92 146c14 26 42 26 56 0z" fill="#5b1410"/>'
        : `<circle cx="96" cy="104" r="6" fill="${INK}"/><circle cx="144" cy="104" r="6" fill="${INK}"/><path d="M80 90l26-6M160 90l-26-6M100 162c10-14 30-14 40 0" fill="none"/><path class="tear" d="M152 116c8 12 8 20 0 20s-8-8 0-20z" fill="#7fd0ff" stroke-width="3"/>`}
      <path d="M86 132c12-10 24-8 34 0 10-8 22-10 34 0-12 8-26 8-34 2-8 6-22 6-34-2z" fill="${INK}"/>
      <g fill="#ffffff30" stroke-width="4"><rect x="76" y="90" width="38" height="30" rx="9"/><rect x="126" y="90" width="38" height="30" rx="9"/><path d="M114 100h12" fill="none"/></g>`, 'raja');

  // The two election-day candidates in white shirts. Poses: namaste, flat (Prem); high, fist (Vivek).
  const limb = (d, colour, w = 20) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 11}"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}"/>`;
  const leader = (who, pose) => {
    const prem = who === 'prem', skin = prem ? '#d39a6a' : '#b87443', white = '#fffdf6';
    const palms = (x, y) => `<path d="M${x} ${y + 58}c-15-2-19-16-15-32l8-36c2-6 7-5 7 0zM${x} ${y + 58}c15-2 19-16 15-32l-8-36c-2-6-7-5-7 0z" fill="${skin}" stroke-width="5"/>`;
    const back = pose === 'high' ? limb('M46 184 14 104', white, 26) + limb('M154 184 186 104', white, 26) + limb('M14 96 86 22', skin) + limb('M186 96 114 22', skin) + palms(100, -18) : '';
    const front = {
      high: '', namaste: limb('M44 238 90 204', skin) + limb('M156 238 110 204', skin) + palms(100, 154),
      flat: limb('M42 240 84 212', skin) + `<path d="M70 222c-6-14 4-24 20-24h70c9 0 9 11 0 12l-26 4c-18 12-44 16-64 8z" fill="${skin}" stroke-width="5"/>`,
      fist: limb('M154 186 180 222', white, 26) + limb('M182 220 178 164', skin) + `<path d="M160 142c0-12 8-16 18-16s20 4 20 16v10c0 12-8 16-20 16s-18-6-18-16z" fill="${skin}" stroke-width="5"/><path d="M170 128v16M180 127v16M190 130v14" fill="none" stroke-width="4"/>`,
    }[pose];
    return wrap('-10 -36 220 286', `${back}
      <path d="M22 250c2-62 28-86 58-92h40c30 6 56 30 58 92z" fill="${white}"/><path d="M82 146v14l18 22 18-22v-14z" fill="${skin}"/><path d="M80 156l-6 16 18 14 8-6 8 6 18-14-6-16M100 184v64" fill="none" stroke-width="5"/>
      <path d="M58 92c0-38 18-52 42-52s42 14 42 52-16 66-42 66-42-28-42-66z" fill="${skin}"/>
      <path d="M54 92C44 48 66 22 102 22c38 0 56 26 44 70-6-8-8-18-10-26-20 4-48 2-66-8-6 10-10 22-16 34z" fill="${INK}"/>
      ${prem ? `<path d="M70 124c10-10 20-10 30-4 10-6 20-6 30 4-8 7-20 7-30 2-10 5-22 5-30-2zM86 142c8 5 20 5 28 0 0 14-6 18-14 18s-14-4-14-18z" fill="${INK}" stroke-width="3"/>`
    : `<path d="M60 112c6 6 8 10 12 12 8-10 20-10 28-4 8-6 20-6 28 4 4-2 6-6 12-12 0 32-18 50-40 50s-40-18-40-50z" fill="${INK}" stroke-width="3"/>`}
      <path d="M88 131c7 8 17 8 24 0z" fill="#fff" stroke-width="3"/>
      <path d="M70 80l20-2M130 80l-20-2" fill="none"/>
      <g class="up"><circle cx="82" cy="95" r="4" fill="${INK}"/><circle cx="118" cy="95" r="4" fill="${INK}"/></g><path class="nod" d="M74 95c5 5 11 5 16 0M110 95c5 5 11 5 16 0" fill="none" stroke-width="5"/>
      ${prem ? '<g fill="#ffffff40" stroke-width="4"><rect x="64" y="84" width="32" height="25" rx="8"/><rect x="104" y="84" width="32" height="25" rx="8"/><path d="M96 92h8" fill="none"/></g>' : ''}
      ${front}`, 'leader');
  };

  const murugesan = (shirt = '#ff5c00') => wrap('0 0 200 200', `
      <path d="M14 200c4-34 30-48 58-50h56c28 2 54 16 58 50z" fill="${shirt}"/><path d="M80 150l20 24 20-24" fill="#b87443"/>
      <path d="M50 88c0-34 18-54 50-54s50 20 50 54-18 72-50 72-50-38-50-72z" fill="#b87443"/>
      <path d="M48 82c-8-40 20-60 54-60 36 0 58 22 50 60-8-20-20-28-34-28-24 4-54 2-70 28z" fill="${INK}"/>
      <circle cx="82" cy="92" r="5" fill="${INK}"/><circle cx="118" cy="92" r="5" fill="${INK}"/><path d="M72 78l18 2M128 78l-18 2" fill="none"/>
      <path d="M64 120c14-14 26-12 36-4 10-8 22-10 36 4-14 8-28 6-36 0-8 6-22 8-36 0z" fill="${INK}"/><path d="M86 138c8 6 20 6 28 0" fill="none"/>`);

  const ghost = () => wrap('0 0 120 160', `
      <path d="M18 156c-4-60 2-112 42-112s46 52 42 112l-14-12-14 12-14-12-14 12-14-12z" fill="#f2f0ea"/>
      <path d="M22 100C16 40 34 10 60 10s44 30 38 90c-8-6-12-24-14-42-14 8-34 8-48 0-2 18-6 36-14 42z" fill="${INK}"/>
      <path d="M40 58c12 6 28 6 40 0 4 28-6 40-20 40s-24-12-20-40z" fill="#cfd8cf"/>
      <circle cx="51" cy="72" r="5" fill="#d8262c" stroke-width="3"/><circle cx="69" cy="72" r="5" fill="#d8262c" stroke-width="3"/><path d="M50 86c6 6 14 6 20 0" fill="none" stroke-width="4"/>`);

  // The village guardian from the Patima stream: turban, big moustache, aruval held high.
  const karuppu = () => wrap('0 0 230 270', `
      <path d="M176 120c-4-40 6-78 34-98 10 8 14 26 4 38-14 16-18 36-20 62z" fill="#dfe6ea"/><path d="M178 116l18 4-4 46-16-2z" fill="#6b3a1a"/>
      <path d="M26 270c0-60 26-88 62-94h40c34 6 58 34 58 94z" fill="#7a4a2c"/>
      <path d="M160 200 184 156" fill="none" stroke-width="35"/><path d="M160 200 184 156" fill="none" stroke="#7a4a2c" stroke-width="24"/><circle cx="184" cy="150" r="15" fill="#7a4a2c"/>
      <path d="M70 180c4 50 70 50 76 0" fill="none" stroke-width="20"/><path d="M70 180c4 50 70 50 76 0" fill="none" stroke="#ff9a1f" stroke-width="10" stroke-dasharray="2 13"/>
      <path d="M40 270c24-16 112-16 134 0z" fill="#d8262c"/>
      <path d="M62 106c0-42 18-60 46-60s46 18 46 60-18 74-46 74-46-32-46-74z" fill="#7a4a2c"/>
      <path d="M52 86c-8-44 22-70 56-70s64 26 56 70c-32-18-80-18-112 0z" fill="#d8262c"/><path d="M58 62c32-22 68-22 100 0M70 38c26-14 50-14 76 0" fill="none" stroke="#8f1218"/><circle cx="108" cy="62" r="8" fill="#ffc527"/>
      <path d="M90 84h36M92 92h32" stroke="#fff" stroke-width="4"/><path d="M108 82v14" stroke="#d8262c" stroke-width="6"/>
      <path d="M72 100l24 5M144 100l-24 5" fill="none" stroke-width="8"/><circle cx="87" cy="115" r="8" fill="#fff" stroke-width="4"/><circle cx="129" cy="115" r="8" fill="#fff" stroke-width="4"/><circle cx="87" cy="115" r="2"/><circle cx="129" cy="115" r="2"/>
      <path d="M108 138c-14-10-32-6-44 6-8 6-18 2-18-10 -10 20 6 32 24 28 16-2 28-6 38-14 10 8 22 12 38 14 18 4 34-8 24-28 0 12-10 16-18 10-12-12-30-16-44-6z" fill="${INK}"/><path d="M94 164c8 5 20 5 28 0" fill="none"/>`, 'karuppu');

  const palm = () => `<svg class="palmtree" viewBox="0 0 200 320" aria-hidden="true"><path d="M96 320c4-90 2-150 14-220l10 2c-8 70-4 130 0 218z" fill="#2a0f2d"/><g fill="#2a0f2d"><path d="M114 104C84 60 40 56 8 88c40-10 74-4 106 16z"/><path d="M114 104c-8-50-44-80-84-76 38 14 62 38 84 76z"/><path d="M114 104c12-52 44-76 82-68-36 12-58 34-82 68z"/><path d="M114 104c32-36 66-34 84 4-32-14-56-14-84-4z"/><path d="M114 104c-34 0-56 22-58 58 16-28 32-44 58-58z"/><path d="M114 104c30 8 46 32 44 64-10-30-22-46-44-64z"/></g></svg>`;

  // A raised gold star: each point split into a light and a dark face.
  const star = () => {
    const at = (r, i) => { const a = Math.PI / 5 * i - Math.PI / 2; return `${(50 + r * Math.cos(a)).toFixed(1)} ${(52 + r * Math.sin(a)).toFixed(1)}`; };
    const ring = Array.from({ length: 10 }, (_, i) => at(i % 2 ? 19 : 45, i));
    return `<svg class="star" viewBox="0 0 100 104" aria-hidden="true"><path class="side" d="M${ring.join('L')}Z" transform="translate(0 6)"/><path class="base" d="M${ring.join('L')}Z"/>${ring.map((q, i) => `<path class="f${i % 2}" d="M50 52L${q}L${ring[(i + 1) % 10]}Z"/>`).join('')}</svg>`;
  };

  return { samiyar, rowdy, raja, leader, murugesan, ghost, karuppu, palm, star };
})();
