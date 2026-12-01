const topRecallCases = {
  incoming: {
    label: '红兵推向蓝塔', direction: '向蓝方推进', catchPoint: '离蓝塔还有一段', returnPlan: '步行回线',
    caption: '前排蓝兵快倒了，剩下的红兵会继续往蓝侧走。这处交线点离蓝塔尚远，趁现在回城，走回来还有机会在塔前接住。如果红兵已经快进蓝塔，你还在路上，塔就可能把这波兵打掉。'
  },
  held: {
    label: '对手能留线', direction: '向红方推进', catchPoint: '红上能在塔外接住', returnPlan: '步行回线',
    caption: '蓝兵占优，红上站在外塔前，下一波红兵也快到了。他能先削薄蓝兵，再把剩下几只留在塔外等援兵。若血量、视野和退路都允许，就多留一波，清掉拦路的兵，看见整波蓝兵进塔再走。'
  },
  free: {
    label: '这波能进塔', direction: '向红方推进', catchPoint: '红上离开，援兵还远', returnPlan: '步行回线',
    caption: '再看同一段上路。红上已离开，只剩一个残血红兵，下一波红兵还离得远。蓝兵能先清掉它、接着走进红塔。确认这个先后顺序，你就能直接回城，把时间留给买装备和返线。'
  },
  teleport: {
    label: '传送可回线', direction: '向红方推进', catchPoint: '红上仍能在塔外留兵', returnPlan: '传到蓝塔后步行',
    caption: '恢复对手能留线的局面，只改回线方式。传送能把你送到安全可选的蓝方上塔，从那里到红塔前仍要走路。估计落地时还有多少兵、买好装备后能否安全解线，再决定要不要交传送。'
  }
};

function topRecallOverlay(key) {
  const incoming = key === 'incoming';
  const free = key === 'free';
  const teleport = key === 'teleport';
  const held = !incoming && !free;
  // Native pixels in the crop starting at (90, 60) on Riot's 1920 × 1506 panorama.
  const blue = incoming ? [[230,214],[220,223]] : [[298,155],[286,163],[281,148],[269,157]];
  const red = incoming ? [[248,201],[258,193],[263,207],[273,198]]
    : free ? [[319,148]] : [[319,148],[329,142]];
  const reinforcements = free ? [[675,111],[690,104],[704,112]] : [[484,118],[498,111],[514,119]];
  let wavePath = 'M332 158 Q351 150 372 144';
  if (incoming) wavePath = 'M212 233 Q191 253 172 282';
  if (free) wavePath = 'M337 157 Q392 133 459 120';
  const diamond = ([x,y]) => `<path d="m${x} ${y-5} 5 5 -5 5 -5 -5Z"/>`;
  const square = ([x,y]) => `<rect x="${x-4.5}" y="${y-4.5}" width="9" height="9"/>`;
  const tag = (name,x,y,label) => `<span class="tr-map-tag tr-tag-${name}" style="left:${x / 720 * 100}%;top:${y / 480 * 100}%">${label}</span>`;
  return `<svg class="tr-ink" viewBox="0 0 720 480" aria-hidden="true">
    <defs>
      <marker id="tr-wave-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 10 5 0 10 3 5Z" fill="context-stroke"/></marker>
      <marker id="tr-foot-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 10 5 0 10 3 5Z" fill="#ffdfa0"/></marker>
    </defs>
    <g class="tr-blue-minions">${blue.map(diamond).join('')}</g>
    <g class="tr-red-minions">${red.map(square).join('')}${incoming ? '' : reinforcements.map(square).join('')}</g>
    <path d="${wavePath}" class="tr-wave ${incoming ? 'tr-wave-red' : ''}" marker-end="url(#tr-wave-tip)"/>
    <path d="${teleport ? 'M111 386 Q131 370 144 333' : 'M116 477 Q118 405 144 333'}" class="tr-walk" marker-end="url(#tr-foot-tip)"/>
    <ellipse cx="95" cy="397" rx="15" ry="7" class="tr-tower-ring"/>
    <ellipse cx="470" cy="101" rx="16" ry="7" class="tr-tower-ring tr-tower-red"/>
    ${teleport ? '<ellipse cx="95" cy="397" rx="26" ry="14" class="tr-landing"/>' : ''}
    ${held ? '<circle cx="381" cy="137" r="8" fill="#fa9b87" stroke="#1d2528" stroke-width="3"/><path d="M383 147 394 178" class="tr-leader"/>' : ''}
    <path d="M470 91 476 59H487M92 405 77 432" class="tr-leader"/>
    ${incoming ? '' : `<path d="M${free ? 688 : 498} 127v27" class="tr-leader"/>`}
  </svg>
  ${tag('red-tower',487,59,'红方外塔')}
  ${tag('blue-tower',77,442,teleport ? '蓝塔 · 传送落点' : '蓝方外塔')}
  ${held ? tag('defender',395,179,'红上接线') : ''}
  ${incoming ? '' : tag(free ? 'reinforce-far' : 'reinforce',free ? 690 : 500,156,'下波红兵')}`;
}

function topRecallReadout(state) {
  return `<div><dt>兵线去向</dt><dd>${state.direction}</dd></div>
    <div><dt>塔前局面</dt><dd>${state.catchPoint}</dd></div>
    <div><dt>回线方式</dt><dd>${state.returnPlan}</dd></div>`;
}

function renderTopRecallFigure() {
  const first = topRecallCases.incoming;
  const choices = Object.entries(topRecallCases).map(([key, state]) => `<label class="intel-option">
    <input type="radio" name="top-recall-case" value="${key}" ${key === 'incoming' ? 'checked' : ''}>
    <span class="intel-option-face">${state.label}</span></label>`).join('');
  return `<figure class="intel-figure tr-figure" data-top-recall-figure>
    <fieldset class="intel-switch"><legend>在同一段上路，对照离线后的兵线</legend><div class="intel-options">${choices}</div></fieldset>
    <div class="tr-map" role="img" aria-label="${first.direction}，${first.catchPoint}，${first.returnPlan}。">
      <img src="assets/rift-official.jpg" alt="" width="1920" height="1506" loading="lazy">
      <div class="tr-overlay" aria-hidden="true">${topRecallOverlay('incoming')}</div>
    </div>
    <div class="intel-keys tr-keys" aria-label="地图图例"><span><b class="tr-blue-key" aria-hidden="true">◆</b>蓝兵</span><span><b class="tr-red-key" aria-hidden="true">■</b>红兵</span><span><b aria-hidden="true">➜</b>兵线走向</span><span><b class="tr-walk-key" aria-hidden="true">⇢</b>回线步行方向</span></div>
    <dl class="tr-readout">${topRecallReadout(first)}</dl>
    <figcaption><p role="status" aria-live="polite" aria-atomic="true" data-tr-caption>${first.caption}</p>
    <p class="intel-source">底图截取自 <a href="https://www.leagueoflegends.com/en-ph/news/dev/unleashing-the-elements/">Riot 官方峡谷全景图（2019）</a>。兵量和推线方向为教学标注。</p></figcaption>
  </figure>`;
}

function bindTopRecallFigure() {
  const figure = document.querySelector('[data-top-recall-figure]');
  if (!figure || figure.dataset.bound) return;
  figure.dataset.bound = 'true';
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="top-recall-case"]')) return;
    const key = event.target.value;
    const state = topRecallCases[key];
    if (!state) return;
    figure.querySelector('.tr-overlay').innerHTML = topRecallOverlay(key);
    figure.querySelector('.tr-map').setAttribute('aria-label', `${state.direction}，${state.catchPoint}，${state.returnPlan}。`);
    figure.querySelector('.tr-readout').innerHTML = topRecallReadout(state);
    figure.querySelector('[data-tr-caption]').textContent = state.caption;
  });
}
