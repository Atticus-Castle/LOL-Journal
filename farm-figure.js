const farmCases = {
  gank: {
    label: '现在能抓', wave: '红上压过河口', ally: '能跟上，有控制', camps: '推迟三狼和魔沼蛙',
    caption: '三狼还没开打。上路只有一小股红兵，蓝上可以往前接应；你走到河口时，红上还得走一段才能退回塔。先点进攻信号，看队友起步再从河口进线。若对手已经退过河口，及时转回营地。'
  },
  tower: {
    label: '兵线靠红塔', wave: '交兵点近红塔', ally: '能跟上，有控制', camps: '先收三狼，再看上路',
    caption: '只把交兵点移到红方外塔前。蓝上仍能配合，但对手退几步就有塔保护。先打面前的三狼，清完看看下一波兵往哪边走；红上还守在塔前，就接着收魔沼蛙。'
  },
  weak: {
    label: '队友跟不上', wave: '红上压过河口', ally: '残血，控制冷却', camps: '先刷狼，留意上塔',
    caption: '把兵放回河口外，这次蓝上残血，控制还在冷却。你赶到也可能要独自和红上交手。让队友退，在营地继续看上路；若对手准备越塔，赶去接应的目的是护住队友撤退。'
  },
  detour: {
    label: '近路被看见', wave: '红上压过河口', ally: '能跟上，有控制', camps: '绕远会推迟狼、蛙',
    caption: '蓝上刚看见红方在河口插眼。直走容易提前暴露，若改从红方野区出口绕上路，得多走一段，还要查那边的视野。红上能趁这段时间退走。三狼和魔沼蛙都还活着；先收眼前的狼，清完再看，机会关上就去收蛙。'
  }
};

function farmOverlay(key) {
  const tower = key === 'tower';
  const enemy = tower ? [535, 168] : [272, 296];
  const ally = tower ? [435, 191] : [226, 345];
  const meeting = tower ? [486, 182] : [246, 318];
  // Coordinates are source pixels in the Riot image. The river arrow shows
  // the approach's final segment; the camp route goes around the wolf pit.
  const [x, y] = meeting;
  const pin = (type, px, py, label) => `<span class="farm-pin farm-${type}" style="left:${(px - 75) / 8.5}%;top:${(py - 92) / 8}%"><b>${label}</b></span>`;
  return `<svg class="farm-ink" viewBox="75 92 850 800" aria-hidden="true" focusable="false">
    <defs>
      <marker id="farm-camp-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 10 5 0 10 2 5Z" fill="#b5e1b4"/></marker>
      <marker id="farm-gank-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 10 5 0 10 2 5Z" fill="#ffdd98"/></marker>
    </defs>
    <ellipse class="farm-tower-ring" cx="560" cy="161" rx="13" ry="5"/>
    <path class="farm-leader" d="M573 158 593 137H608"/>
    ${key === 'detour' ? '<path class="farm-detour-line" d="M510 237 535 256H559"/>' : ''}
    <path class="farm-camp-road" d="M493 822 Q465 830 447 805 Q441 788 457 762 Q460 748 430 748 L391 746 Q383 742 393 722 L410 691 Q425 665 406 665 Q365 662 336 643" marker-end="url(#farm-camp-tip)"/>
    ${key === 'gank' ? '<path class="farm-gank-road" d="M434 413 Q411 391 396 371 Q373 337 347 320 L301 292" marker-end="url(#farm-gank-tip)"/>' : ''}
    <g class="farm-wave-blue">${[[-14,10],[-6,17],[-20,23]].map(([dx,dy])=>`<path d="m${x+dx} ${y+dy-5} 5 5 -5 5 -5 -5Z"/>`).join('')}</g>
    <g class="farm-wave-red">${[[4,0],[13,-8],[18,2]].map(([dx,dy])=>`<rect x="${x+dx-4.5}" y="${y+dy-4.5}" width="9" height="9"/>`).join('')}</g>
  </svg>
  <span class="farm-landmark farm-tower">红上外塔</span>
  ${key === 'detour' ? '<span class="farm-landmark farm-gate">绕行入口 · 视野待查</span>' : ''}
  ${pin('enemy', ...enemy, '红上')}
  ${pin('ally', ...ally, key === 'weak' ? '蓝上 · 残血' : '蓝上')}
  ${pin('you', 448, 797, '你 · 打野')}
  ${pin('wolves', 502, 817, '三狼')}
  ${pin('gromp', 326, 637, '魔沼蛙')}
  ${key === 'detour' ? pin('ward', 362, 329, '已知敌眼') : ''}`;
}

function farmReadout(state) {
  return `<div><dt>上路兵线</dt><dd>${state.wave}</dd></div>
    <div><dt>队友状态</dt><dd>${state.ally}</dd></div>
    <div><dt>营地安排</dt><dd>${state.camps}</dd></div>`;
}

function renderFarmFigure() {
  const initial = farmCases.gank;
  const options = Object.entries(farmCases).map(([key, state]) => `
    <label class="intel-option"><input type="radio" name="farm-case" value="${key}" ${key === 'gank' ? 'checked' : ''}><span class="intel-option-face">${state.label}</span></label>`).join('');
  return `<figure class="intel-figure farm-figure" data-farm-figure data-case="gank">
    <fieldset class="intel-switch"><legend>站在三狼旁，切换上路条件</legend><div class="intel-options">${options}</div></fieldset>
    <div class="farm-map" role="img" aria-label="蓝方打野在己方三狼旁。魔沼蛙也在。红上压过河口，蓝上可以跟进。">
      <img src="assets/rift-official.jpg" alt="" loading="lazy" width="1920" height="1506">
      <div class="farm-overlay" aria-hidden="true">${farmOverlay('gank')}</div>
    </div>
    <div class="intel-keys farm-keys" aria-label="地图图例">
      <span><b class="farm-key-blue" aria-hidden="true">◆</b>蓝兵</span><span><b class="farm-key-red" aria-hidden="true">■</b>红兵</span>
      <span><b class="farm-key-camp" aria-hidden="true">⇢</b>原定刷野路线</span>
      <span><b class="farm-key-gank" aria-hidden="true">⇢</b>河口进线路段</span>
    </div>
    <dl class="farm-readout">${farmReadout(initial)}</dl>
    <figcaption><p data-farm-caption role="status" aria-live="polite" aria-atomic="true">${initial.caption}</p>
      <p class="intel-source">上半区底图截取自 <a href="https://www.leagueoflegends.com/en-ph/news/dev/unleashing-the-elements/">Riot 官方峡谷全景图（2019）</a>。英雄、兵线、营地状态与计划路线为教学标注。</p></figcaption>
  </figure>`;
}

function bindFarmFigure() {
  const figure = document.querySelector('[data-farm-figure]');
  if (!figure || figure.dataset.bound) return;
  figure.dataset.bound = 'true';
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="farm-case"]')) return;
    const key = event.target.value;
    const state = farmCases[key];
    if (!state) return;
    figure.dataset.case = key;
    figure.querySelector('.farm-overlay').innerHTML = farmOverlay(key);
    figure.querySelector('.farm-map').setAttribute('aria-label', `蓝方打野在己方三狼旁。魔沼蛙也在。${state.wave}，蓝上${state.ally}。${state.camps}。`);
    figure.querySelector('.farm-readout').innerHTML = farmReadout(state);
    figure.querySelector('[data-farm-caption]').textContent = state.caption;
  });
}
