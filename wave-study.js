// The teaching markers share one crop of the official top-lane map. Distances
// are illustrative; the tower footprint is the fixed reference in both views.
function waveStudyMap(crashed) {
  const formation = [[-21, 7], [-14, 16], [1, -3], [8, 6], [18, -4]];
  const blueX = crashed ? 255 : 158;
  const blueY = crashed ? 134 : 152;
  const description = crashed
    ? '五个蓝方小兵全部进入敌方外塔的虚线圈，防御塔正在攻击最前方的小兵。'
    : '五个蓝方小兵全在敌方外塔的虚线圈外，敌方下一波兵正从塔后靠近。';
  const blueMinions = formation.map(([x, y]) => `
    <path transform="translate(${x} ${y})" d="M0 -5.8 5.8 0 0 5.8 -5.8 0Z"
      fill="#90e0f1" stroke="#0c3648" stroke-width="2"/>`).join('');
  const redMinions = [[356, 112], [368, 108], [372, 120]].map(([x, y]) => `
    <rect x="${x}" y="${y}" width="8" height="8" rx="1.5"
      fill="#e8a094" stroke="#552b32" stroke-width="1.8"/>`).join('');

  return `<svg class="wave-study-map" viewBox="0 0 400 232" role="img" aria-label="${description}">
    <image href="assets/rift-official.jpg" x="-260" y="-55" width="1920" height="1506"/>
    <rect width="400" height="232" fill="#0b1b20" opacity=".27"/>
    <ellipse cx="300" cy="113" rx="85" ry="62" fill="#d27b6e" fill-opacity=".14"
      stroke="#f1ac98" stroke-width="2" stroke-dasharray="6 5"/>
    <ellipse cx="300" cy="113" rx="17" ry="7" fill="none" stroke="#f5ab9c" stroke-width="2"/>
    <path d="M306 77 323 51H342" fill="none" stroke="#f5baac" stroke-width="1.6"/>
    <rect x="297" y="23" width="87" height="29" rx="3" fill="#1b2023" fill-opacity=".93"/>
    <text x="340.5" y="43" text-anchor="middle" fill="#ffddd2">敌方外塔</text>
    ${redMinions}
    ${crashed ? '<path d="M298 86 273 130" stroke="#ffd3ab" stroke-width="3"/><circle cx="273" cy="130" r="9" fill="none" stroke="#ffd3ab" stroke-width="1.7"/>' : ''}
    <g transform="translate(${blueX} ${blueY})">${blueMinions}</g>
    <path d="M${blueX-12} ${blueY+22} L${blueX-26} 195 H${blueX-67}"
      fill="none" stroke="#ace0e7" stroke-width="1.6"/>
    <rect x="${blueX-102}" y="194" width="84" height="28" rx="3" fill="#0a222b" fill-opacity=".96"/>
    <text x="${blueX-60}" y="214" text-anchor="middle" fill="#c4f3fc">己方兵线</text>
  </svg>`;
}

function renderWaveStudy() {
  return `<div class="wave-study">
    <p class="wave-study-lead">你攒够了买装备的钱，己方兵线正在逼近上路敌塔。现在回城，对手能把兵留在塔前吗？两图中对手都能接线，敌方援兵也都刚到塔后。</p>
    <div class="wave-study-legend" aria-label="读图图例">
      <span><i class="wave-key-blue" aria-hidden="true"></i>己方小兵</span>
      <span><i class="wave-key-red" aria-hidden="true"></i>敌方小兵</span>
      <span><i class="wave-key-range" aria-hidden="true"></i>敌塔攻击范围</span>
    </div>
    <div class="wave-study-pair">
      <figure class="wave-study-panel">
        <h3>兵线停在塔外</h3>
        ${waveStudyMap(false)}
        <figcaption><strong>对手有机会把线留下。</strong>塔还打不到这波兵。如果对手能安全扛住小兵，等援兵到达再只补尾刀，下一次交兵仍可能发生在他塔前。</figcaption>
      </figure>
      <figure class="wave-study-panel">
        <h3>整波兵已经进塔</h3>
        ${waveStudyMap(true)}
        <figcaption><strong>对手要补这波兵，就得赶在塔打死小兵前补刀。</strong>塔已经开火。对手留下补刀，你就能先一步撤到安全处回城。对手若放兵来追，就可能少拿几个尾刀。</figcaption>
      </figure>
    </div>
    <p class="wave-study-credit">底图取自 Riot 官方 2019 年峡谷资料图。兵线位置及塔圈为教学示意。</p>
    <h3>回城以后，你会在哪里接到下一波兵？</h3>
    <p>兵还在塔外时，假如对手把线留住，你走回线上时，敌方小兵可能已经阵亡。这些兵的经验和金币无法补回来，想吃后续的兵还得走近敌塔。先看双方小兵的数量和血量，再看援兵还有多远。如果对手没法安全留兵，或者你的远程兵就快跟进，同样站在塔外也可能很快推入塔下。</p>
    <p>如果后排小兵也已跟进射程，可以趁对手清线时撤离。窗口有多长，取决于塔和对手清得多快，以及下一波兵到了哪里。如果只进去了最前面一只，后排仍在塔外打架，就还得按塔外的情况评估。对手清得很快时，就算这波顺利进塔，你也可能赶不上下一波的头几个兵。</p>
    <h3>值得为了送线再留一次吗？</h3>
    <p>你状态够好、能及时清掉拦路的兵，也有安全的退路，就可以多花几秒完成送线。换一个条件试试：你的血量只够吃一次消耗，河道又没有视野。硬推时一旦被抓，回城买装备的计划会被打断，还可能再丢下一波兵。这时候退到安全处回城，接受几只兵的损失，更容易守住下一轮对线。</p>
    <h3>买完装备，下一站去哪里？</h3>
    <p>在泉水里就看一眼地图。如果对面正在把兵送回己方塔下，优先回去接线。如果队友已经接住这条线，又准备一起争夺河道资源，就看自己能否及时靠过去。把买装备、回线和队友的行动连起来，刚才争取的时间才派上了用场。</p>
    <div class="takeaway"><p class="eyebrow">回城前再看一眼</p><ul><li>最后排的小兵进了塔圈吗？</li><li>以我的血量和退路，还能安全送这一波吗？</li><li>买完装备，要回哪条线接兵？</li></ul></div>
  </div>`;
}
