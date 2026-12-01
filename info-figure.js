const infoMoments = [
  {
    key: 'visible', time: '08:12', label: '亲眼看见',
    caption: '敌方打野出现在小龙坑对岸的河草边。实心点标出这一刻友方视野照到的位置。',
    description: '在河道岔口，一个实心标记显示当前可见的敌方打野。'
  },
  {
    key: 'last', time: '08:15', label: '视野中消失',
    caption: '视野里已经没有他的身影。空心点留在原处，时间也停在 08:12。现在可以报出他最后在哪里露头。',
    description: '同一处地形，原来的实心点变成空心点，标记最后一次露头的地点和时间 08:12。'
  },
  {
    key: 'inferred', time: '08:27', label: '仍未露头',
    caption: '已经有 15 秒没看到他了。两片斜纹标出沿河靠近中路、下路的两种可能。他也可能折回野区，或仍在草边等待。',
    description: '同一地图上保留最后露头的空心点，两处分支出现虚线斜纹区。敌方打野的当前位置未知。'
  }
];

function renderInfoFigure() {
  const options = infoMoments.map((moment, i) => `
    <label class="intel-option">
      <input type="radio" name="intel-moment" value="${moment.key}" ${i === 0 ? 'checked' : ''}>
      <span class="intel-option-face"><span class="intel-clock">${moment.time}</span><span>${moment.label}</span></span>
    </label>`).join('');

  return `<figure class="intel-figure" data-intel-figure data-moment="visible">
    <fieldset class="intel-switch">
      <legend>切换时刻，查看同一处河道</legend>
      <div class="intel-options">${options}</div>
    </fieldset>
    ${renderInfoTerrain()}
    <div class="intel-keys" aria-label="地图图例">
      <span><i class="intel-now-key" aria-hidden="true"></i>当前可见</span>
      <span><i class="intel-last-key" aria-hidden="true"></i>最后露头</span>
      <span><i class="intel-area-key" aria-hidden="true"></i>推测范围</span>
    </div>
    <figcaption>
      <p data-intel-caption role="status" aria-live="polite" aria-atomic="true">${infoMoments[0].caption}</p>
      <p class="intel-source">${infoTerrainSource}</p>
    </figcaption>
  </figure>`;
}

function bindInfoFigure() {
  const figure = document.querySelector('[data-intel-figure]');
  if (!figure || figure.dataset.bound === 'true') return;
  figure.dataset.bound = 'true';
  const terrain = figure.querySelector('.intel-map');
  const caption = figure.querySelector('[data-intel-caption]');
  figure.addEventListener('change', event => {
    if (!event.target.matches('input[name="intel-moment"]')) return;
    const moment = infoMoments.find(item => item.key === event.target.value);
    if (!moment) return;
    figure.dataset.moment = moment.key;
    terrain.setAttribute('aria-label', moment.description);
    caption.textContent = moment.caption;
  });
}

const infoTerrainSource = '底图取自 Riot 的<a href="https://www.leagueoflegends.com/en-us/news/game-updates/patch-14-1-notes/">14.1 版本更新说明</a>。时间、位置与推测范围为教学标注。';

function renderInfoTerrain() {
  // Paths use the official image's native pixel coordinates so that responsive
  // sizing keeps possible areas in the river, clear of the cliff and pit walls.
  return `<div class="intel-map" role="img" aria-label="${infoMoments[0].description}">
    <div class="intel-map-canvas" aria-hidden="true">
      <img class="intel-scene" src="assets/info-river-official.jpg" width="907" height="711" alt="" loading="lazy">
      <svg class="intel-zones" viewBox="0 0 907 711" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="intel-uncertainty-stripe" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(35)">
            <rect width="13" height="13" fill="#2c8386" fill-opacity=".27"/>
            <path d="M0 0V13" fill="none" stroke="#b7ece4" stroke-opacity=".88" stroke-width="3"/>
          </pattern>
        </defs>
        <g fill="url(#intel-uncertainty-stripe)" stroke="#b7ece4" stroke-width="2.5" stroke-dasharray="6 5" stroke-linejoin="round">
          <path d="M410 241 Q404 222 361 204 Q323 189 285 167 Q248 148 219 158 Q201 165 207 189 Q224 211 266 222 Q307 234 350 248 Q389 264 410 251Z"/>
          <path d="M485 280 Q506 267 542 290 Q605 326 663 365 Q720 400 766 442 Q790 465 772 478 Q752 495 714 474 Q664 448 617 408 Q568 375 517 342 Q480 319 478 300 Q477 290 485 280Z"/>
        </g>
      </svg>
      <span class="intel-region-label intel-mid-direction">中路方向</span>
      <span class="intel-region-label intel-bot-direction">下路方向</span>
      <span class="intel-pin">
        <span class="intel-tag"><span class="intel-label-now">当前可见</span><span class="intel-label-last">最后露头</span><span class="intel-clock">08:12</span></span>
      </span>
    </div>
  </div>`;
}
