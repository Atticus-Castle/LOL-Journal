const soloSituations = [
  {
    key: 'outside', label: '兵还在塔外', crashed: false, spotted: false, healthy: false,
    caption: '红兵还拦在塔前。看看自己能否从安全位置收掉它们，让最后排的蓝兵也跟进。若必须靠近没视野的入口才能清完，残血又没有位移，就沿来路退，放掉这次送线。'
  },
  {
    key: 'crashed', label: '整波兵进塔', crashed: true, spotted: false, healthy: false,
    caption: '只改兵线。最后排的蓝兵也到了塔下，塔已经在打兵。你现在就有时间撤到安全处回城，把单杀拿到的钱花掉。如果打野已绕向上路，残血又交过位移的你，很难在点塔后脱身。'
  },
  {
    key: 'spotted', label: '打野在下路', crashed: true, spotted: true, healthy: false,
    caption: '再换一条情报。队友此刻能在下路看见敌方打野。上路少了一个眼前的威胁，可你的血量依然很低，位移也还在冷却。趁兵线进塔回城，下一波才能用上刚买的装备。'
  },
  {
    key: 'ready', label: '交手后有余力', crashed: true, spotted: true, healthy: true,
    caption: '假设刚才的单杀让你保住了血量和位移。打野仍在下路，退路上有视野，塔前还有兵替你吃塔伤，就可以跟兵短暂点塔。小兵快倒、其他敌人消失或退路断了，就停手。'
  }
];

function soloLaneOverlay(situation) {
  // This viewBox uses source-image pixels cropped from the same Riot panorama as the overview.
  const blue = situation.crashed ? [[283,132],[292,139],[296,125],[306,132],[314,123]]
    : [[145,154],[154,162],[159,149],[168,155],[174,144]];
  const red = situation.crashed ? [] : [[196,145],[202,136],[208,144]];
  const you = situation.healthy ? [270,141] : [113,153];
  const blueX = blue[0][0];
  return `<svg viewBox="0 0 450 234" class="solo-diagram" aria-hidden="true" focusable="false">
    <path class="solo-leader solo-tower-line" d="M331 105 354 61H408"/>
    <ellipse cx="330" cy="115" rx="18" ry="6" fill="none" stroke="#ffbea7" stroke-width="2"/>
    <g class="solo-svg-tag"><rect x="308" y="32" width="106" height="30"/><text x="361" y="54" text-anchor="middle">红方外塔</text></g>
    ${situation.crashed ? '<path d="M330 91 314 123" stroke="#ffe0a8" stroke-width="3"/><circle cx="314" cy="123" r="10" fill="none" stroke="#ffe0a8" stroke-width="1.7"/>' : ''}
    ${blue.map(([x,y]) => `<path d="m${x} ${y-5} 5 5 -5 5 -5 -5Z" fill="#9de6ec" stroke="#11333d" stroke-width="2"/>`).join('')}
    ${red.map(([x,y]) => `<rect x="${x-4}" y="${y-4}" width="8" height="8" fill="#ffa995" stroke="#663e38" stroke-width="2"/>`).join('')}
    <path class="solo-leader" d="M${blueX} ${blue[0][1]+10}l6 29h22"/>
    <g class="solo-svg-tag"><rect x="${blueX-15}" y="${blue[0][1]+37}" width="100" height="29"/><text x="${blueX+35}" y="${blue[0][1]+58}" text-anchor="middle">${situation.crashed ? '蓝兵进塔' : '蓝兵塔外'}</text></g>
    <circle cx="${you[0]}" cy="${you[1]}" r="9" fill="#83dee7" stroke="#142e38" stroke-width="3"/>
    <circle cx="${you[0]}" cy="${you[1]}" r="3" fill="#213942"/>
    <path class="solo-leader" d="M${you[0]-4} ${you[1]-10}l-13 -24"/>
    <g class="solo-svg-tag"><rect x="${you[0]-41}" y="${you[1]-57}" width="50" height="28"/><text x="${you[0]-16}" y="${you[1]-37}" text-anchor="middle">你</text></g>
  </svg>`;
}

function soloBoard(situation) {
  const { spotted, healthy } = situation;
  return `<div class="solo-lane" role="img" aria-label="${situation.crashed ? '蓝兵整波进塔，防御塔正在攻击最前面的小兵。' : '蓝兵停在红方上路外塔外，与红兵交战。'}${healthy ? '你在蓝兵后方，能跟着兵线向前。' : '残血的你站在兵线后方。'}">
      <img src="assets/rift-official.jpg" alt="" width="1920" height="1506" loading="lazy">
      ${soloLaneOverlay(situation)}
    </div>
    <div class="solo-scout" role="img" aria-label="${spotted ? '全图右下方的实心点代表此刻在下路可见的敌方打野。' : '全图中路上侧的空心点代表打野最后露头的位置，目前去向不明。'}">
      <img src="assets/rift-official.jpg" alt="" width="1920" height="1506" loading="lazy">
      <i class="solo-crop" aria-hidden="true"></i>
      <i class="solo-scout-pin ${spotted ? 'solo-now' : 'solo-last'}" aria-hidden="true"></i>
    </div>
    <dl class="solo-readout">
      <div><dt>自己的状态</dt><dd><i class="solo-health ${healthy ? 'solo-healthy' : ''}" aria-hidden="true"></i>${healthy ? '血量充足 · 位移可用' : '残血 · 位移冷却'}</dd></div>
      <div><dt>敌方打野 · ${spotted ? '此刻可见' : '最后露头'}</dt><dd><i class="solo-signal ${spotted ? 'solo-visible' : ''}" aria-hidden="true"></i>${spotted ? '下路' : '中路上侧'}</dd></div>
    </dl>`;
}

function renderSoloFigure() {
  const initial = soloSituations[0];
  return `<figure class="intel-figure solo-figure" data-solo-figure>
    <fieldset class="intel-switch"><legend>同一次单杀，换一个条件看看</legend><div class="intel-options">
      ${soloSituations.map(item => `<label class="intel-option"><input name="solo-situation" type="radio" value="${item.key}" ${item === initial ? 'checked' : ''}><span class="intel-option-face">${item.label}</span></label>`).join('')}
    </div></fieldset>
    <div class="solo-board">${soloBoard(initial)}</div>
    <figcaption><p data-solo-caption role="status" aria-live="polite" aria-atomic="true">${initial.caption}</p>
      <p class="intel-source">上路近景与全图取自同一张 <a href="https://www.leagueoflegends.com/en-ph/news/dev/unleashing-the-elements/">Riot 官方峡谷全景图（2019）</a>。兵线、状态与露头位置为教学标注。</p></figcaption>
  </figure>`;
}

function bindSoloFigure() {
  const figure = document.querySelector('[data-solo-figure]');
  if (!figure || figure.dataset.bound) return;
  figure.dataset.bound = 'true';
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="solo-situation"]')) return;
    const selected = soloSituations.find(item => item.key === event.target.value);
    if (!selected) return;
    figure.querySelector('.solo-board').innerHTML = soloBoard(selected);
    figure.querySelector('[data-solo-caption]').textContent = selected.caption;
  });
}
