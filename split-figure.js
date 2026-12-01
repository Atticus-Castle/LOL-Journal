const splitCases = {
  hold: {
    label: '先送眼前这波', wave: '快到红方上塔', teleport: '可用', river: '四人能后撤',
    caption: '蓝兵再往前走一小段就能进塔，队友也能边看龙边后退。先让他们知道「等我送进塔，先别开」。有人回上接兵就停在安全一侧；河口开始挤，马上回头看传送眼。'
  },
  deep: {
    label: '边线还远', wave: '还在蓝方半区', teleport: '可用', river: '四人能后撤',
    caption: '只把镜头里的上路兵线移回蓝方半区。此时对手可以继续守着小龙，你要送兵到红塔还得走很远。把眼前这波处理到能离开的位置，提前步行去河道，传送可以留给后面的变化。'
  },
  cooldown: {
    label: '传送在冷却', wave: '快到红方上塔', teleport: '冷却中', river: '四人能后撤',
    caption: '把兵线放回红塔前，队友身后的眼也还在，但你用不了传送。准备接团就提早离开上路；若步行赶到时队友已经守不住河口，先报「我到不了」，让他们撤，再评估这波兵能换什么。'
  },
  pressed: {
    label: '队友等不及', wave: '快到红方上塔', teleport: '可用', river: '前排逼近退路',
    caption: '边线和传送都跟起点一样，可见的红方前排已经逼近。队友还能守住后侧落点、等你落地接应，就停手现在传。若这点时间也没有了，立刻报撤退，重新确认眼位周围的情况。'
  }
};

function splitOverlay(key) {
  const far = key === 'deep';
  const pressed = key === 'pressed';
  const top = far ? [80, 271] : [151, 80];
  const wave = far ? [[80,256],[78,249],[82,242]] : [[173,73],[181,70],[189,68]];
  // Coordinates are on the 720 × 565 Riot panorama. Walking arrows show only
  // the first few steps on top lane. The gold arc links a cast to its ward.
  const firstSteps = {
    hold: 'M159 81 Q174 76 197 69',
    deep: 'M80 277 Q79 291 78 313',
    cooldown: 'M147 84 Q127 93 111 106'
  };
  const movement = pressed
    ? '<path class="split-cast" d="M154 84 Q281 365 548 451" marker-end="url(#split-gold-arrow)"/>'
    : `<path class="split-walk" d="${firstSteps[key]}" marker-end="url(#split-blue-arrow)"/>`;
  const pin = (type, x, y, label) => `<span class="split-pin split-${type}" style="left:${(x / 720) * 100}%;top:${(y / 565) * 100}%"><span>${label}</span></span>`;
  return `<svg class="split-ink" viewBox="0 0 720 565" aria-hidden="true" focusable="false">
      <defs>
        <marker id="split-blue-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 10 5 0 10 3 5Z" fill="#a7eeef"/></marker>
        <marker id="split-gold-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 10 5 0 10 3 5Z" fill="#ffdf92"/></marker>
      </defs>
      ${movement}
      <g fill="#a7eeef" stroke="#12292e" stroke-width="1.6">${wave.map(([x,y]) => `<path d="m${x} ${y-4.5} 4.5 4.5 -4.5 4.5 -4.5 -4.5Z"/>`).join('')}</g>
      <path d="M450 390 415 395H370" fill="none" stroke="#d6ccb4" stroke-width="1.6"/>
      <ellipse cx="210" cy="61" rx="9" ry="4" fill="none" stroke="#efc2ae" stroke-width="2"/>
    </svg>
    <span class="split-pit">小龙坑</span>
    ${pin('top', ...top, '你 · 上单')}
    ${pin('tower', 210, 61, '红上外塔')}
    ${pin('foe', pressed ? 532 : 467, pressed ? 384 : 347, '敌方前排')}
    ${pin('four', 531, 404, '己方四人')}
    ${pin('ward', 550, 453, '友方眼位')}`;
}

function splitReadout(item) {
  return `<div><dt>上路兵线</dt><dd>${item.wave}</dd></div>
    <div><dt>传送</dt><dd>${item.teleport}</dd></div>
    <div><dt>小龙河口</dt><dd>${item.river}</dd></div>`;
}

function renderSplitFigure() {
  const initial = splitCases.hold;
  const options = Object.entries(splitCases).map(([key, item]) =>
    `<label class="intel-option"><input type="radio" name="split-case" value="${key}" ${key === 'hold' ? 'checked' : ''}><span class="intel-option-face">${item.label}</span></label>`).join('');
  return `<figure class="intel-figure split-figure" data-split-figure>
    <fieldset class="intel-switch"><legend>同一条小龙，分别换掉一个条件</legend><div class="intel-options">${options}</div></fieldset>
    <div class="split-map">
      <img src="assets/rift-official.jpg" width="1920" height="1506" loading="lazy" alt="召唤师峡谷全景，上路兵线在地图左上。蓝方四人在下河道面向敌方前排，身后有一枚友方眼。">
      <div class="split-overlay" aria-hidden="true">${splitOverlay('hold')}</div>
    </div>
    <div class="intel-keys split-keys" aria-label="地图图例">
      <span><i class="split-minion-key" aria-hidden="true">◆◆◆</i>蓝方小兵</span>
      <span><i class="split-arrow-key" aria-hidden="true">⇢</i><span data-split-direction>上单起步方向</span></span>
    </div>
    <dl class="split-readout">${splitReadout(initial)}</dl>
    <figcaption><p data-split-caption role="status" aria-live="polite" aria-atomic="true">${initial.caption}</p>
      <p class="intel-source">底图取自 <a href="https://www.leagueoflegends.com/en-ph/news/dev/unleashing-the-elements/">Riot 官方峡谷全景图（2019）</a>。兵线、视野和行动方向为教学标注。</p></figcaption>
  </figure>`;
}

function bindSplitFigure() {
  const figure = document.querySelector('[data-split-figure]');
  if (!figure || figure.dataset.bound) return;
  figure.dataset.bound = 'true';
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="split-case"]')) return;
    const key = event.target.value;
    const item = splitCases[key];
    if (!item) return;
    figure.querySelector('.split-overlay').innerHTML = splitOverlay(key);
    figure.dataset.cast = String(key === 'pressed');
    figure.querySelector('[data-split-direction]').textContent = key === 'pressed' ? '计划传送至眼位' : '上单起步方向';
    figure.querySelector('.split-readout').innerHTML = splitReadout(item);
    figure.querySelector('[data-split-caption]').textContent = item.caption;
  });
}
