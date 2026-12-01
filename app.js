const roleArt={top:'garen',jungle:'leesin',mid:'ahri',bot:'ashe',support:'thresh'};
const articleArt={solo:'garen',recall:'shen',lead:'garen',split:'shen',farm:'leesin',help:'leesin',trade:'rift',clear:'ahri',missing:'twistedfate',midlane:'twistedfate',cs:'ashe',tower:'jinx',fight:'ashe',roam:'bard',vision:'thresh',engage:'thresh'};
const artwork=a=>'assets/'+(a.art||((articleArt[a.id]||'rift')+'-official.jpg'));
const app=document.querySelector('#app');
const readStore=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const saveStore=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('浏览器未允许本地保存')}};
let saved=[...new Set(readStore('rift-saved',[]).map(id=>guideAlias[id]||id))],timer=null;saveStore('rift-saved',saved);
const toast=t=>{document.querySelector('#toast').textContent=t;document.querySelector('#toast').classList.add('show');setTimeout(()=>document.querySelector('#toast').classList.remove('show'),2500)};
function card(a,i=0){return `<a class="article-card" href="${a.groups?docLink(a.id):handLink(a.id)}"><div class="card-art art-${i%3}"><img src="${artwork(a)}" alt="英雄联盟官方专题美术" loading="lazy"><span class="art-label">FIELD NOTES / ${String(i+1).padStart(2,'0')}</span></div><div class="card-body"><p class="eyebrow">${a.role==='all'?'通用':roles.find(r=>r.id===a.role).name} <span> / ${a.groups?'完整长文':a.topic}</span></p><h3>${a.title}</h3><p>${a.desc}</p><div class="card-meta">${a.groups?a.groups.length+' 个小节':'已收藏小节'} <span>${a.groups?'开始阅读':'回到正文'} ↗</span></div></div></a>`}
function home() {
  const foundation = readingDocs.find(doc => doc.id === 'all');
  return `
    <section class="hero journal-hero">
      <div class="hero-copy">
        <h1>看懂局势，<br>走好<span>下一步。</span></h1>
        <p class="intro">从兵线、回城到资源交换，读懂五个位置的决策思路。</p>
        <div class="hero-actions">
          <a class="entry-action entry-primary" href="${docLink('all')}">读通用思路</a>
          <button type="button" class="entry-action entry-secondary" data-choose-role>选择你的位置</button>
        </div>
      </div>
      <div class="hero-landscape">
        <img src="assets/rift-official.jpg" alt="召唤师峡谷全图，三路连接左下方蓝色基地与右上方红色基地，河道横穿野区" fetchpriority="high">
      </div>
      <div class="hero-caption">
        <span>召唤师峡谷 · Riot 官方地图资料图 · 2019</span>
        <a href="assets/rift-official.jpg" target="_blank" rel="noopener">查看原图</a>
      </div>
    </section>
    <section class="position-section entry-positions" aria-labelledby="home-position-heading">
      <h2 id="home-position-heading">按位置阅读</h2>
      ${roleGuideLinks()}
    </section>
    <section class="foundation">
      <div>
        <h2>通用思路</h2>
        <p>从一个正在纠结的问题读起。</p>
      </div>
      <div class="foundation-list">
        ${foundation.groups.map(group => `<a href="${docLink('all', group.id)}"><h3>${group.title}</h3></a>`).join('')}
      </div>
    </section>
    ${continueReading()}`;
}
function continueReading(){const p=readStore('rift-reading-location',null);if(!p)return '';const d=readingDocs.find(d=>d.id===p.doc);return d?`<section class="continue"><span>继续阅读</span><a href="${docLink(d.id,p.section)}">${d.title} →</a></section>`:''}
function library(onlySaved=false){return `<section class="library content-section"><p class="eyebrow">${onlySaved?'YOUR FIELD NOTES':'THE COMPLETE JOURNAL'}</p><h1>${onlySaved?'我的收藏':'思路长文'}</h1><p class="intro">${onlySaved?'把值得反复思考的局面，留在这里。收藏保存在当前浏览器。':'通用基础独立阅读，五个位置分别成篇。每篇按小标题展开，完整理解一个位置的决策思路。'}</p><label class="search-box">⌕ <input id="search" type="search" placeholder="搜索兵线、回城、支援、团战…" aria-label="搜索文章"></label><div class="filters" id="library-filters"><button class="selected" data-filter="any">全部</button>${roles.map(r=>`<button data-filter="${r.id}">${r.name}</button>`).join('')}<button data-filter="all">通用基础</button></div><p id="result-count"></p><div class="card-grid" id="results"></div></section>`}
function diagram(inTower=false){return `<svg viewBox="0 0 660 220" role="img" aria-label="${inTower?'兵线已进塔：安全时可利用对方处理兵线的时间回城':'兵线尚未进塔：先评估能否安全送入塔下'}"><rect width="660" height="220" rx="4" fill="#14252b"/><path d="M30 165 610 55" stroke="#576356" stroke-width="65" opacity=".25"/><path d="M30 165 610 55" stroke="#c4ae78" stroke-width="1" stroke-dasharray="6 8"/><circle cx="530" cy="70" r="67" stroke="#b77c78" fill="#9e6560" fill-opacity=".08" stroke-dasharray="5 6"/><path d="m515 85 3-47h24l3 47Z" fill="#af8c7b"/><g fill="#7bbbc7">${[0,1,2].map(i=>`<circle class="minion" cx="${(inTower?450:260)+i*20}" cy="${(inTower?85:123)-i*4}" r="6"/>`).join('')}</g><circle cx="${inTower?360:190}" cy="${inTower?110:140}" r="13" fill="#ceb57c"/><text x="35" y="35" fill="#d4d9d4" font-size="15">${inTower?'兵线已完整进入塔下':'兵线仍停在塔外'}</text><text x="590" y="165" fill="#b4bfc1" font-size="24">?</text><text x="445" y="200" fill="#91a3a7" font-size="12">敌方打野：位置未知</text></svg>`}
function render(){clearInterval(timer);timer=null;clearTimeout(bookScrollTimer);const [page,id,section]=(location.hash.slice(2)||'').split('/');if(page==='role'||page==='guide'){renderReading(id||'all',section);return}if(page==='handbook'||page==='article'){renderHandbook(id);return}app.innerHTML=page==='saved'?library(true):page==='library'?library():home();document.querySelectorAll('[data-nav]').forEach(el=>el.classList.toggle('current',el.dataset.nav===(page||'home')));document.querySelector('#saved-count').textContent=saved.length||'';window.scrollTo({top:0,behavior:'instant'});document.title='峡谷思路志 · 看懂局势，走好下一步';bindRoleChooser();
if(page==='library'||page==='saved'){let filter='any';const update=()=>{const q=document.querySelector('#search').value.trim();const pool=page==='saved'?articles.filter(a=>saved.includes(a.id)):readingDocs;const items=pool.filter(a=>(filter==='any'||a.role===filter||a.also?.includes(filter))&&(a.title+a.desc+(a.groups||[guideGroups.find(g=>g.id===a.id)]).map(g=>g?g.title+g.scene+g.reason+g.ids.map(id=>(details[id]||[]).join('')).join(''):'').join('')).includes(q));document.querySelector('#results').innerHTML=items.length?items.map(card).join(''):'<p class="empty">暂无匹配内容。试试其他关键词，或在文章中收藏感兴趣的小节。</p>';document.querySelector('#result-count').textContent=items.length+(page==='saved'?' 个收藏小节':' 篇完整长文')};document.querySelector('#search').oninput=update;document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x===b));update()});update()}}
window.addEventListener('hashchange',render);render();
