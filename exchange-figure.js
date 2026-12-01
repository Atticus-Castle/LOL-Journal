const exchangeStates = {
  held: {
    label: '上塔有人',
    tower: '敌上守塔', mid: '敌中在线', camp: '己方营地可收', dragon: '龙坑三人可见',
    caption: '敌方打野和下路双人组在小龙坑露头，敌上仍在外塔下。蓝方上单已把这一波送进塔，可以先退开。蓝方打野就在己方上半区，能直接收掉眼前的营地。'
  },
  open: {
    label: '守塔人离开',
    tower: '上路外塔 · 可磨塔', mid: '敌中在线', camp: '己方营地可收', dragon: '龙坑三人可见',
    caption: '你看见敌上回城读条完成。兵已进塔，敌中仍在中路，龙坑的三个人还在视野里。顺着这波兵磨塔，等塔下的小兵快被清完或敌中消失，就沿线退开。'
  },
  retreat: {
    label: '敌中消失',
    tower: '上路外塔 · 收手', mid: '敌中最后露头', camp: '己方上半区', dragon: '敌方三人最后露头',
    caption: '小龙已被击杀，坑边视野也丢了。两个空心点分别保留敌中和龙坑三人最后露头的位置。他们接下来往哪边走，还不清楚。上单沿己方兵线退开，打野留在己方上半区，等下一次露头再决定是否前压。'
  }
};

function renderExchangeOverlay(state) {
  const scene = exchangeStates[state];
  const withdrawing = state === 'retreat';
  // Coordinates follow landmarks on the 860 × 675 scaled Riot panorama.
  const routes = {
    held: 'M218 79 Q189 83 164 94',
    open: 'M172 85 Q202 75 238 71',
    retreat: 'M225 81 Q150 87 127 110 T91 173'
  };
  const minions = [[217, 62], [228, 61], [238, 61]];
  return `<svg class="exchange-routes" viewBox="0 0 860 675" aria-hidden="true" focusable="false">
    <defs>
      <marker id="exchange-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.5" markerHeight="3.5" orient="auto"><path d="M0 0 10 5 0 10 3 5Z" fill="#ffe2a0"/></marker>
    </defs>
    <path class="exchange-pit-line" d="M276 204 245 232H180"/>
    <path class="exchange-route-under" d="${routes[state]}"/>
    <path class="exchange-route" d="${routes[state]}" marker-end="url(#exchange-arrow)"/>
    <g fill="#a5e5dc" stroke="#162a31" stroke-width="1.6">
      ${minions.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')}
    </g>
  </svg>
  <span class="exchange-pit-label">上河目标 · 待确认</span>
  <span class="exchange-pin exchange-tower ${state === 'held' ? 'exchange-enemy' : 'exchange-target'}"><b>${scene.tower}</b></span>
  <span class="exchange-pin exchange-camp exchange-ally"><b>${scene.camp}</b></span>
  <span class="exchange-pin exchange-mid ${withdrawing ? 'exchange-last' : 'exchange-enemy'}"><b>${scene.mid}</b></span>
  <span class="exchange-pin exchange-dragon ${withdrawing ? 'exchange-last' : 'exchange-enemy'}"><b>${scene.dragon}</b></span>`;
}

function renderExchangeFigure() {
  const switches = Object.entries(exchangeStates).map(([state, scene], i) =>
    `<label class="intel-option">
      <input type="radio" name="exchange-state" value="${state}" ${i === 0 ? 'checked' : ''}>
      <span class="intel-option-face">${scene.label}</span>
    </label>`).join('');
  return `<figure class="intel-figure exchange-figure" data-exchange-figure>
    <fieldset class="intel-switch">
      <legend>在同一张地图上，切换上路能看到的信息</legend>
      <div class="intel-options">${switches}</div>
    </fieldset>
    <div class="exchange-map">
      <img src="assets/rift-official.jpg" width="1920" height="1506" loading="lazy" alt="召唤师峡谷全景，蓝方基地在左下，上路外塔在左上，小龙坑在右下方河道。左上方河道的中立目标是否在场需要确认。">
      <div class="exchange-overlay" aria-hidden="true">${renderExchangeOverlay('held')}</div>
    </div>
    <div class="exchange-key">
      <span><i class="exchange-red-dot"></i>可见敌人</span>
      <span><i class="exchange-open-dot"></i>最后露头</span>
      <span><i class="exchange-blue-diamond"></i>己方区域</span>
      <span><i class="exchange-minions" aria-hidden="true">•••</i>己方兵线</span>
      <span><i class="exchange-arrow-key" aria-hidden="true">➜</i>上单行动方向</span>
    </div>
    <figcaption>
      <p data-exchange-caption role="status" aria-live="polite" aria-atomic="true">${exchangeStates.held.caption}</p>
      <p class="intel-source">底图取自 Riot Games 2019 年的<a href="https://www.leagueoflegends.com/en-ph/news/dev/unleashing-the-elements/">召唤师峡谷全景图</a>。兵线、人员与行动方向为教学标注。</p>
    </figcaption>
  </figure>`;
}

function bindExchangeFigure() {
  const figure = document.querySelector('[data-exchange-figure]');
  if (!figure || figure.dataset.bound) return;
  figure.dataset.bound = 'true';
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="exchange-state"]')) return;
    const state = event.target.value;
    figure.querySelector('.exchange-overlay').innerHTML = renderExchangeOverlay(state);
    figure.querySelector('[data-exchange-caption]').textContent = exchangeStates[state].caption;
  });
}
