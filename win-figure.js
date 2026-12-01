const winFigureStates = {
  standoff: {
    label: '两线对峙',
    blue: '上单在塔下接兵。中路四人站在能互相接应的位置，等红方有人离开队友、己方后排又能跟上，再考虑先手。',
    red: '四人在中塔前清兵，给上单留出带线时间。上单随兵压蓝方上塔，迫使蓝上留守。',
    blueMidRoute: 'M392 323 Q407 305 419 302',
    redTopRoute: 'M88 142 Q82 151 80 168'
  },
  missing: {
    label: '红上消失',
    blue: '红方上路兵被清完，蓝上守住了塔。中路先往己方兵线收一步，留意侧面入口，等看见红上再判断能否接团。',
    red: '上路要等下一波兵才能继续碰塔。这段空当里，红上可以先补给，也可以找机会和中路会合；蓝方只知道他刚才在上路。',
    blueMidRoute: 'M390 327 Q378 341 355 352'
  },
  wave: {
    label: '红方清线技能已交',
    blue: '红方四人还在，下一波蓝兵却能先到中塔。蓝方护兵向前，利用对手清不掉兵的这段时间点塔，到塔前先看后排能否跟上。',
    red: '算上红上退出边线、赶到中路的时间。来得及守就离开上路回援；赶不到时，中路先往后撤，让出外塔再集合。',
    blueMidRoute: 'M398 321 Q427 296 451 279',
    redTopRoute: 'M91 139 Q100 108 146 88'
  }
};

function renderWinOverlay(state) {
  const branch = winFigureStates[state];
  const lost = state === 'missing';
  const pushed = state === 'wave';
  const redTopLabel = {standoff: '红上 · 带线', missing: '红上 · 最后露头', wave: '红上 · 准备回援'}[state];
  // Pixel coordinates refer to the 820 × 643 copy of Riot's full panorama.
  const blueWave = pushed ? [[440,287],[447,281],[453,277]] : [[412,306],[417,301],[422,296]];
  const redWave = lost ? [] : [[81,169],[82,176],[80,183]];
  const route = (path, side) => `<path class="win-trail-shadow" d="${path}"/><path class="win-trail win-trail-${side}" d="${path}" marker-end="url(#win-arrow-${side})"/>`;
  const dots = (wave, side) => wave.map(([x,y]) => `<circle class="win-wave-${side}" cx="${x}" cy="${y}" r="4.2"/>`).join('');
  return `<svg class="win-diagram" viewBox="0 0 820 643" aria-hidden="true" focusable="false">
    <defs>
      <marker id="win-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.3" markerHeight="3.3" orient="auto"><path d="M0 0L10 5 0 10 3 5Z" fill="var(--win-blue)"/></marker>
      <marker id="win-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.3" markerHeight="3.3" orient="auto"><path d="M0 0L10 5 0 10 3 5Z" fill="var(--win-red)"/></marker>
    </defs>
    ${route(branch.blueMidRoute, 'blue')}
    ${branch.redTopRoute ? route(branch.redTopRoute, 'red') : ''}
    ${dots(redWave, 'red')}${dots(blueWave, 'blue')}
  </svg>
  <span class="win-pin win-blue win-blue-top"><span>蓝上 · 守塔</span></span>
  <span class="win-pin win-red win-red-top ${lost ? 'win-last' : ''}"><span>${redTopLabel}</span></span>
  <span class="win-pin win-blue win-blue-mid"><span>蓝方四人</span></span>
  <span class="win-pin win-red win-red-mid"><span>红方四人 · 守中</span></span>`;
}

function renderWinCaption(state) {
  const {blue, red} = winFigureStates[state];
  return `<p><b class="win-blue">蓝方</b>${blue}</p><p><b class="win-red">红方</b>${red}</p>`;
}

function renderWinFigure() {
  const options = Object.entries(winFigureStates).map(([key, branch]) =>
    `<label class="intel-option"><input type="radio" name="win-condition" value="${key}" ${key === 'standoff' ? 'checked' : ''}><span class="intel-option-face">${branch.label}</span></label>`).join('');
  return `<figure class="intel-figure win-figure" data-win-figure>
    <fieldset class="intel-switch">
      <legend>从两线对峙出发，分别看上路和中路的变化</legend>
      <div class="intel-options">${options}</div>
    </fieldset>
    <div class="win-map">
      <img src="assets/rift-official.jpg" width="1920" height="1506" loading="lazy" alt="召唤师峡谷全景。蓝方基地在左下，红方基地在右上。上路交锋点靠近蓝方上路外塔，中路交锋点靠近红方中路外塔。">
      <div class="win-overlay" aria-hidden="true">${renderWinOverlay('standoff')}</div>
    </div>
    <div class="win-key" aria-label="地图图例">
      <span><i class="win-known" aria-hidden="true"></i>当前可见</span>
      <span><i class="win-unknown" aria-hidden="true"></i>最后露头</span>
      <span><i class="win-dots" aria-hidden="true">•••</i>兵线</span>
      <span><i class="win-direction" aria-hidden="true">⇢</i>打算走的方向</span>
    </div>
    <figcaption>
      <div class="win-plans" data-win-caption role="status" aria-live="polite" aria-atomic="true">${renderWinCaption('standoff')}</div>
      <p class="intel-source">峡谷底图取自 Riot Games 2019 年的<a href="https://www.leagueoflegends.com/en-ph/news/dev/unleashing-the-elements/">官方开发者文章</a>。队伍、兵线和路线为教学标注。</p>
    </figcaption>
  </figure>`;
}

function bindWinFigure() {
  const figure = document.querySelector('[data-win-figure]');
  if (!figure || figure.dataset.bound) return;
  figure.dataset.bound = 'true';
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="win-condition"]')) return;
    const state = event.target.value;
    figure.querySelector('.win-overlay').innerHTML = renderWinOverlay(state);
    figure.querySelector('[data-win-caption]').innerHTML = renderWinCaption(state);
  });
}
