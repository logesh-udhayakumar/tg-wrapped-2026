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
      <path d="M86 132c12-10 24-8 34 0 10-8 22-10 34 0-12 8-26 8-34 2-8 6-22 6-34-2z" fill="${INK}"/>`, 'raja');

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

  const palm = () => `<svg class="palmtree" viewBox="0 0 200 320" aria-hidden="true"><path d="M96 320c4-90 2-150 14-220l10 2c-8 70-4 130 0 218z" fill="#2a0f2d"/><g fill="#2a0f2d"><path d="M114 104C84 60 40 56 8 88c40-10 74-4 106 16z"/><path d="M114 104c-8-50-44-80-84-76 38 14 62 38 84 76z"/><path d="M114 104c12-52 44-76 82-68-36 12-58 34-82 68z"/><path d="M114 104c32-36 66-34 84 4-32-14-56-14-84-4z"/><path d="M114 104c-34 0-56 22-58 58 16-28 32-44 58-58z"/><path d="M114 104c30 8 46 32 44 64-10-30-22-46-44-64z"/></g></svg>`;

  // A raised gold star: each point split into a light and a dark face.
  const star = () => {
    const at = (r, i) => { const a = Math.PI / 5 * i - Math.PI / 2; return `${(50 + r * Math.cos(a)).toFixed(1)} ${(52 + r * Math.sin(a)).toFixed(1)}`; };
    const ring = Array.from({ length: 10 }, (_, i) => at(i % 2 ? 19 : 45, i));
    return `<svg class="star" viewBox="0 0 100 104" aria-hidden="true"><path class="side" d="M${ring.join('L')}Z" transform="translate(0 6)"/><path class="base" d="M${ring.join('L')}Z"/>${ring.map((q, i) => `<path class="f${i % 2}" d="M50 52L${q}L${ring[(i + 1) % 10]}Z"/>`).join('')}</svg>`;
  };

  return { samiyar, rowdy, raja, murugesan, ghost, palm, star };
})();
