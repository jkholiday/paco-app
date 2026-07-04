/* ===========================================================
   Waar is Paco? — app-logica
   =========================================================== */

const STORE_KEY = 'paco-app-state-v1';

function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw) return Object.assign(defaultState(), JSON.parse(raw));
  }catch(e){}
  return defaultState();
}
function defaultState(){
  return {
    currentDay: dayFromDate(),
    solved:{}, placed:{},
    food:[],
    bingo:{}, bonus:{},
    paws:{}, storyPart:{}
  };
}
function dayFromDate(){
  const start = new Date(2026,6,5); // 5 juli 2026
  const now = new Date();
  const d = Math.floor((now - start) / 86400000) + 1;
  return Math.min(20, Math.max(1, d));
}
function saveState(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){} }

let state = loadState();
let ijsSeg = 'ijs';
let pendingPhoto = null;
let selectedMeal = 'ijs';
let mcSelected = -1;
let pairsSel = null, pairsDone = 0;
let orderPicked = [];
let slidePos = [];
let currentPuzzleDay = 1;

const $ = id => document.getElementById(id);
const dayData = n => DAYS[n-1];
const solvedCount = () => Object.keys(state.solved).length;
const placedCount = () => Object.keys(state.placed).length;

/* ---------------- navigatie ---------------- */
const NAV_TABS = [
  {key:'vandaag', label:'Vandaag', icon:'<use href="#pawprint"/>' , vb:'0 0 24 24', fill:true},
  {key:'kaart',   label:'Kaart',   icon:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>', vb:'0 0 24 24'},
  {key:'trein',   label:'Trein',   icon:'<rect x="5" y="3" width="14" height="14" rx="3"/><circle cx="9" cy="13" r="1.6"/><circle cx="15" cy="13" r="1.6"/><path d="M8 21 l2 -4 M16 21 l-2 -4"/><path d="M5 9 h14"/>', vb:'0 0 24 24'},
  {key:'ijs',     label:'IJsjes',  icon:'<path d="M8 10 a4.5 4.5 0 0 1 8 0z"/><path d="M8.6 10 L12 20 L15.4 10"/>', vb:'0 0 24 24'},
  {key:'route',   label:'Ik ben hier', icon:'<circle cx="12" cy="9" r="5"/><path d="M12 21 L7 11 M12 21 L17 11"/>', vb:'0 0 24 24'}
];

function renderNav(){
  document.querySelectorAll('.appnav').forEach(nav=>{
    const active = nav.dataset.active;
    nav.innerHTML = NAV_TABS.map(t=>{
      const on = t.key===active;
      const c = on ? '#FF6FC6' : '#655C88';
      const paint = t.fill ? `fill="${c}"` : `fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"`;
      return `<button class="navtab" data-goto="${t.key}">
        <svg width="23" height="23" viewBox="${t.vb}" ${paint}>${t.icon}</svg>
        <span style="color:${c}">${t.label}</span>
      </button>`;
    }).join('');
    nav.querySelectorAll('.navtab').forEach(btn=>
      btn.addEventListener('click', ()=> goTo(btn.dataset.goto)));
  });
}

function goTo(key){
  document.querySelectorAll('.screen').forEach(s=> s.classList.remove('active'));
  $('screen-'+key).classList.add('active');
  hideWordPop(); hideHint();
  if(key==='vandaag') renderHome();
  if(key==='kaart') renderKaart();
  if(key==='trein') renderTrein();
  if(key==='ijs') renderIjs();
  if(key==='route') renderRoute();
}
document.querySelectorAll('[data-nav]').forEach(b=>
  b.addEventListener('click', ()=> goTo(b.dataset.nav)));

/* ---------------- home ---------------- */
function renderHome(){
  const d = dayData(state.currentDay);
  $('home-daylabel').textContent = `DAG ${d.day} VAN 20`;
  $('home-location').textContent = d.location;
  $('home-date').textContent = `${d.date} · ${d.place}`;
  $('home-teaser').textContent = d.teaser;
  $('home-clue').textContent = d.clue;
  const solved = !!state.solved[d.day];
  const pieces = solvedCount();
  $('home-progress-count').textContent = `${pieces} / 20 stukjes`;
  $('home-progress-fill').style.width = (pieces/20*100)+'%';
  $('home-train-card').classList.toggle('hidden', !d.train);
  const cta = $('home-cta');
  if(solved){
    cta.textContent = '✓ PUZZEL OPGELOST';
    cta.classList.add('done');
    $('home-solved-note').classList.remove('hidden');
  } else {
    cta.textContent = 'LOS DE PUZZEL OP';
    cta.classList.remove('done');
    $('home-solved-note').classList.add('hidden');
  }
  renderPacoPhoto();
}
$('home-read-btn').addEventListener('click', ()=> openLezen(state.currentDay));
$('home-vlog-card').addEventListener('click', e=>{
  if(e.target.id!=='home-read-btn') openLezen(state.currentDay);
});
$('home-cta').addEventListener('click', ()=>{
  if(state.solved[state.currentDay]){ goTo('kaart'); return; }
  openPuzzel(state.currentDay);
});
$('home-train-card').addEventListener('click', ()=> goTo('trein'));

/* foto van Paco: kijk welke foto's er zijn (img/paco1-3.jpg), wissel per dag */
let pacoPhotos = null; // null = nog aan het laden
function renderPacoPhoto(){
  const wrap = $('home-paco-photo');
  if(pacoPhotos === null){
    pacoPhotos = [];
    let pending = 3;
    [1,2,3].forEach(n=>{
      const img = new Image();
      img.src = `img/paco${n}.jpg`;
      img.onload = ()=>{ pacoPhotos.push(`img/paco${n}.jpg`); if(--pending===0) showPacoPhoto(); };
      img.onerror = ()=>{ if(--pending===0) showPacoPhoto(); };
    });
    return;
  }
  showPacoPhoto();
}
function showPacoPhoto(){
  const wrap = $('home-paco-photo');
  if(!pacoPhotos || !pacoPhotos.length){
    wrap.innerHTML = `<div class="paco-svg-fallback"><svg viewBox="0 0 100 100" width="120" height="120"><use href="#paco-face"/></svg></div>`;
    return;
  }
  pacoPhotos.sort();
  const src = pacoPhotos[state.currentDay % pacoPhotos.length];
  wrap.innerHTML = `<img src="${src}" alt="Paco">`;
}

/* ---------------- lezen ---------------- */
let lezenDay = 1;
function openLezen(dayN){
  lezenDay = dayN;
  const d = dayData(dayN);
  if(state.storyPart[dayN]===undefined) state.storyPart[dayN]=0;
  renderLezen();
  document.querySelectorAll('.screen').forEach(s=> s.classList.remove('active'));
  $('screen-lezen').classList.add('active');
}
function renderLezen(){
  const d = dayData(lezenDay);
  const parts = d.story;
  const partIdx = Math.min(state.storyPart[lezenDay]||0, parts.length-1);
  $('lezen-crumb').textContent = `Dag ${d.day} · ${d.place}` + (parts.length>1 ? ` · deel ${partIdx+1} van ${parts.length}` : '');
  const body = $('lezen-body');
  body.innerHTML = parts[partIdx].map(p=> `<p>${markWords(p, d.words)}</p>`).join('');
  body.querySelectorAll('.tapword').forEach(el=>
    el.addEventListener('click', ev=>{ ev.stopPropagation(); showWordPop(el.dataset.word, d.words[el.dataset.word]); }));
  body.scrollTop = 0;
  const btn = $('lezen-to-puzzle');
  if(partIdx < parts.length-1){
    btn.textContent = 'Volgend deel →';
    btn.onclick = ()=>{ state.storyPart[lezenDay]=partIdx+1; saveState(); renderLezen(); };
  } else {
    btn.textContent = state.solved[lezenDay] ? 'Terug →' : 'Naar de puzzel →';
    btn.onclick = ()=> state.solved[lezenDay] ? goTo('vandaag') : openPuzzel(lezenDay);
  }
}
$('lezen-again').addEventListener('click', ()=>{ state.storyPart[lezenDay]=0; saveState(); renderLezen(); });

function markWords(text, words){
  return text.replace(/\*([^*]+)\*/g, (m, w)=>
    `<span class="tapword" data-word="${w}">${w}</span>`);
}
function showWordPop(word, uitleg){
  if(!uitleg) return;
  $('word-pop-text').innerHTML = `<b>${word}</b> → ${uitleg}`;
  $('word-pop').classList.remove('hidden');
  clearTimeout(showWordPop._t);
  showWordPop._t = setTimeout(hideWordPop, 6000);
}
function hideWordPop(){ $('word-pop').classList.add('hidden'); }
document.addEventListener('click', e=>{
  if(!e.target.closest('.tapword') && !e.target.closest('.word-pop')) hideWordPop();
});

/* ---------------- puzzel ---------------- */
function openPuzzel(dayN){
  currentPuzzleDay = dayN;
  const d = dayData(dayN);
  const p = d.puzzle;
  $('puzzel-crumb').textContent = `Dag ${d.day} · ${d.location}`;
  $('puzzel-kind').textContent = p.kind;
  hideHint();
  const body = $('puzzel-body');
  const checkBtn = $('puzzel-check-btn');
  mcSelected = -1; pairsSel = null; pairsDone = 0; orderPicked = [];

  let html = `<h3 class="puzzle-title">${p.title}</h3><p class="puzzle-intro">${p.intro}</p>`;

  if(p.ui==='seekfind'){
    const scene = SCENES[p.scene];
    html += `<div class="scene-wrap" id="scene-wrap">${scene.svg}</div>
      <div class="scene-status"><span><b id="paw-count">0</b> van 5 gevonden</span></div>`;
    checkBtn.style.display = 'none';
  }
  if(p.ui==='mc'){
    html += `<div class="opt-grid">` + p.opts.map((o,i)=>
      `<div class="opt" data-i="${i}">${o.svg||''}<span>${o.label}</span></div>`).join('') + `</div>`;
    checkBtn.style.display = '';
  }
  if(p.ui==='pairs'){
    const left = p.pairs.map((pr,i)=>({t:pr[0], i}));
    const right = shuffle(p.pairs.map((pr,i)=>({t:pr[1], i})));
    html += `<div class="pairs-cols">
      <div style="display:flex;flex-direction:column;gap:10px">${left.map(o=>`<div class="pair-item" data-side="l" data-i="${o.i}">${o.t}</div>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:10px">${right.map(o=>`<div class="pair-item" data-side="r" data-i="${o.i}">${o.t}</div>`).join('')}</div>
    </div>`;
    checkBtn.style.display = 'none';
  }
  if(p.ui==='order'){
    const order = shuffle(p.items.map((t,i)=>({t,i})));
    html += `<div class="order-list">` + order.map(o=>
      `<div class="order-item" data-i="${o.i}"><span class="order-num"></span><span>${o.t}</span></div>`).join('') + `</div>
      <button class="link-btn" id="order-reset">↺ Opnieuw</button>`;
    checkBtn.style.display = '';
  }
  if(p.ui==='slide'){
    html += `<div class="slide-grid" id="slide-grid"></div>`;
    checkBtn.style.display = 'none';
  }

  body.innerHTML = html;
  body.scrollTop = 0;

  if(p.ui==='seekfind') initSeekfind(d, p);
  if(p.ui==='mc') initMc(p);
  if(p.ui==='pairs') initPairs(p);
  if(p.ui==='order') initOrder(p);
  if(p.ui==='slide') initSlide(p);

  document.querySelectorAll('.screen').forEach(s=> s.classList.remove('active'));
  $('screen-puzzel').classList.add('active');
}

$('puzzel-hint-btn').addEventListener('click', ()=>{
  const p = dayData(currentPuzzleDay).puzzle;
  const bar = $('puzzel-hint-bar');
  bar.innerHTML = `Hint: <b>${p.hint}</b>`;
  bar.classList.remove('hidden');
  clearTimeout(hideHint._t);
  hideHint._t = setTimeout(hideHint, 8000);
});
function hideHint(){ $('puzzel-hint-bar').classList.add('hidden'); }

$('puzzel-check-btn').addEventListener('click', ()=>{
  const p = dayData(currentPuzzleDay).puzzle;
  if(p.ui==='mc'){
    if(mcSelected<0) return;
    const opts = document.querySelectorAll('.opt');
    if(mcSelected===p.a){ opts[mcSelected].classList.add('correct'); winPuzzle(); }
    else { opts[mcSelected].classList.add('wrong'); setTimeout(()=> opts[mcSelected] && opts[mcSelected].classList.remove('wrong','sel'), 600); mcSelected=-1; }
  }
  if(p.ui==='order'){
    if(orderPicked.length < p.items.length) return;
    const ok = orderPicked.every((v,idx)=> v===p.correct[idx]);
    if(ok) winPuzzle();
    else {
      orderPicked = [];
      document.querySelectorAll('.order-item').forEach(el=>{ el.classList.remove('numbered'); el.querySelector('.order-num').textContent=''; el.classList.add('wrong'); setTimeout(()=>el.classList.remove('wrong'),500); });
    }
  }
});

/* --- zoek & vind --- */
function initSeekfind(d, p){
  const wrap = $('scene-wrap');
  const svg = wrap.querySelector('svg');
  const scene = SCENES[p.scene];
  const found = new Set(state.paws[d.day]||[]);
  scene.paws.forEach((pos,i)=>{
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('transform',`translate(${pos[0]-11},${pos[1]-11}) scale(0.95)`);
    g.style.cursor='pointer';
    g.innerHTML = `<circle cx="12" cy="11" r="15" fill="transparent"/><g fill="${found.has(i)?'#FF6FC6':'#8A84B8'}" opacity="${found.has(i)?1:0.55}">
      <ellipse cx="12" cy="16" rx="6" ry="5"/><ellipse cx="5" cy="8" rx="2.3" ry="3"/><ellipse cx="10" cy="5" rx="2.3" ry="3"/><ellipse cx="14" cy="5" rx="2.3" ry="3"/><ellipse cx="19" cy="8" rx="2.3" ry="3"/></g>`;
    g.addEventListener('click', ()=>{
      if(found.has(i)) return;
      found.add(i);
      state.paws[d.day] = [...found]; saveState();
      g.querySelector('g').setAttribute('fill','#FF6FC6');
      g.querySelector('g').setAttribute('opacity','1');
      $('paw-count').textContent = found.size;
      if(found.size===scene.paws.length) setTimeout(winPuzzle, 450);
    });
    svg.appendChild(g);
  });
  $('paw-count').textContent = found.size;
}

/* --- meerkeuze --- */
function initMc(p){
  document.querySelectorAll('.opt').forEach(el=>{
    el.addEventListener('click', ()=>{
      document.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));
      el.classList.add('sel');
      mcSelected = +el.dataset.i;
    });
  });
}

/* --- paren --- */
function initPairs(p){
  const items = document.querySelectorAll('.pair-item');
  items.forEach(el=>{
    el.addEventListener('click', ()=>{
      if(el.classList.contains('done')) return;
      if(pairsSel && pairsSel.el===el){ el.classList.remove('sel'); pairsSel=null; return; }
      if(!pairsSel || pairsSel.side===el.dataset.side){
        items.forEach(o=>{ if(o.dataset.side===el.dataset.side) o.classList.remove('sel'); });
        el.classList.add('sel');
        pairsSel = {el, side:el.dataset.side, i:el.dataset.i};
        return;
      }
      // andere kolom: match?
      if(pairsSel.i===el.dataset.i){
        el.classList.add('done'); pairsSel.el.classList.add('done');
        el.classList.remove('sel'); pairsSel.el.classList.remove('sel');
        pairsSel = null; pairsDone++;
        if(pairsDone===p.pairs.length) setTimeout(winPuzzle, 400);
      } else {
        el.classList.add('sel');
        const a = el, b = pairsSel.el;
        setTimeout(()=>{ a.classList.remove('sel'); b.classList.remove('sel'); }, 450);
        pairsSel = null;
      }
    });
  });
}

/* --- volgorde --- */
function initOrder(p){
  const items = document.querySelectorAll('.order-item');
  items.forEach(el=>{
    el.addEventListener('click', ()=>{
      const i = +el.dataset.i;
      if(el.classList.contains('numbered')) return;
      orderPicked.push(i);
      el.classList.add('numbered');
      el.querySelector('.order-num').textContent = orderPicked.length;
    });
  });
  const reset = $('order-reset');
  if(reset) reset.addEventListener('click', ()=>{
    orderPicked = [];
    items.forEach(el=>{ el.classList.remove('numbered'); el.querySelector('.order-num').textContent=''; });
  });
}

/* --- schuifpuzzel --- */
function initSlide(p){
  // pos[cel] = tegel op die cel (8 = leeg)
  slidePos = [0,1,2,3,4,5,6,7,8];
  // schud met geldige zetten (altijd oplosbaar)
  let empty = 8;
  for(let k=0;k<80;k++){
    const opts = neighbors(empty);
    const pick = opts[Math.floor(Math.random()*opts.length)];
    slidePos[empty] = slidePos[pick]; slidePos[pick] = 8; empty = pick;
  }
  renderSlide(p);
}
function neighbors(i){
  const r = Math.floor(i/3), c = i%3, res=[];
  if(r>0) res.push(i-3); if(r<2) res.push(i+3);
  if(c>0) res.push(i-1); if(c<2) res.push(i+1);
  return res;
}
function renderSlide(p){
  const grid = $('slide-grid');
  const img = SLIDE_IMAGES[p.image];
  grid.innerHTML = slidePos.map((tile,cell)=>{
    if(tile===8) return `<div class="slide-tile empty" data-cell="${cell}"></div>`;
    const tr = Math.floor(tile/3), tc = tile%3;
    return `<div class="slide-tile" data-cell="${cell}">
      <svg viewBox="0 0 300 300" style="left:${-tc*100}%; top:${-tr*100}%">${img.replace(/<\/?svg[^>]*>/g,'')}</svg>
    </div>`;
  }).join('');
  grid.querySelectorAll('.slide-tile').forEach(el=>{
    el.addEventListener('click', ()=>{
      const cell = +el.dataset.cell;
      const empty = slidePos.indexOf(8);
      if(!neighbors(cell).includes(empty)) return;
      slidePos[empty] = slidePos[cell]; slidePos[cell] = 8;
      renderSlide(p);
      if(slidePos.every((t,i)=> t===i)) setTimeout(winPuzzle, 350);
    });
  });
}

/* --- winnen --- */
function winPuzzle(){
  const d = dayData(currentPuzzleDay);
  const first = !state.solved[d.day];
  state.solved[d.day] = true; saveState();
  $('win-title').textContent = 'Goed zo, speurneus!';
  $('win-text').textContent = d.puzzle.reveal + (first ? ' Je hebt een stukje van de kaart verdiend!' : '');
  $('win-overlay').classList.remove('hidden');
}
$('win-btn').addEventListener('click', ()=>{ $('win-overlay').classList.add('hidden'); goTo('kaart'); });
$('win-close').addEventListener('click', ()=>{ $('win-overlay').classList.add('hidden'); goTo('vandaag'); });

/* ---------------- puzzelkaart ---------------- */
/* dag n -> cel: route slingert van linksonder (Londen) naar boven (Schotland) */
const ROUTE_CELLS = [16,17,18,19, 15,14,13,12, 8,9,10,11, 7,6,5,4, 0,1,2,3];

const MAP_SVG = `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="500" fill="#173D5C"/>
  <path d="M70 480 Q30 420 60 360 Q30 300 70 250 Q40 190 90 140 Q70 80 130 50 Q200 10 280 40 Q350 60 340 130 Q370 190 330 250 Q360 310 320 370 Q350 430 300 470 Q200 500 70 480z" fill="#2E4A38"/>
  <path d="M90 460 Q60 410 84 362 Q60 306 94 262 Q68 196 112 152 Q96 92 148 68 Q205 34 272 60 Q330 78 322 136 Q348 192 314 248 Q340 306 306 362 Q330 424 288 456 Q200 480 90 460z" fill="#3B5D47"/>
  <path d="M120 430 C180 420 200 380 190 340 C180 300 150 280 170 240 C190 200 230 190 240 150 C250 115 235 90 245 75" stroke="#FF6FC6" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 14"/>
  <circle cx="120" cy="430" r="12" fill="#FFCF56"/>
  <circle cx="150" cy="392" r="8" fill="#FF6FC6"/>
  <circle cx="188" cy="338" r="8" fill="#FF6FC6"/>
  <circle cx="166" cy="244" r="8" fill="#FF6FC6"/>
  <circle cx="228" cy="168" r="8" fill="#FF6FC6"/>
  <circle cx="238" cy="112" r="8" fill="#FF6FC6"/>
  <circle cx="246" cy="74" r="12" fill="#9B6BFF"/>
  <text x="138" y="452" font-size="16" fill="#FFF" font-family="sans-serif" font-weight="bold">Londen</text>
  <text x="160" y="414" font-size="13" fill="#EDEAF8" font-family="sans-serif">Stonehenge</text>
  <text x="200" y="342" font-size="13" fill="#EDEAF8" font-family="sans-serif">Bristol</text>
  <text x="178" y="248" font-size="13" fill="#EDEAF8" font-family="sans-serif">Lake District</text>
  <text x="240" y="172" font-size="13" fill="#EDEAF8" font-family="sans-serif">Glasgow</text>
  <text x="250" y="116" font-size="13" fill="#EDEAF8" font-family="sans-serif">Loch Ness</text>
  <text x="260" y="70" font-size="16" fill="#FFF" font-family="sans-serif" font-weight="bold">Edinburgh</text>
  <g fill="#FFFFFF"><ellipse cx="255" cy="88" rx="9" ry="7"/><circle cx="263" cy="82" r="5"/></g>
  <path d="M60 60 l18 6 -18 8z" fill="#52C7F5"/><rect x="56" y="58" width="4" height="30" fill="#8A84B8"/>
</svg>`;

function pieceSvg(cell){
  const col = cell%4, row = Math.floor(cell/4);
  return `<svg viewBox="0 0 400 500" style="width:400%; height:500%; left:${-col*100}%; top:${-row*100}%">${MAP_SVG.replace(/<\/?svg[^>]*>/g,'')}</svg>`;
}

function renderKaart(){
  $('kaart-count').textContent = `${placedCount()} / 20`;
  const grid = $('jigsaw-grid');
  // welke dag is verdiend maar nog niet gelegd?
  let earnedDay = null;
  for(let n=1;n<=20;n++){ if(state.solved[n] && !state.placed[n]){ earnedDay = n; break; } }

  grid.innerHTML = Array.from({length:20}, (_,cell)=>{
    const dayN = ROUTE_CELLS.indexOf(cell)+1;
    if(state.placed[dayN]) return `<div class="jig-cell placed" data-cell="${cell}">${pieceSvg(cell)}</div>`;
    if(earnedDay===dayN) return `<div class="jig-cell earned-slot" data-cell="${cell}" id="target-cell"><span class="num">${dayN}</span></div>`;
    return `<div class="jig-cell locked" data-cell="${cell}"><span class="num">${dayN}</span></div>`;
  }).join('');

  const tray = $('kaart-tray');
  if(earnedDay){
    tray.classList.remove('hidden');
    $('kaart-tray-text').textContent = `Sleep stukje ${earnedDay} naar de kaart — net verdiend!`;
    const cell = ROUTE_CELLS[earnedDay-1];
    const piece = $('tray-piece');
    piece.innerHTML = pieceSvg(cell);
    piece.dataset.day = earnedDay;
    piece.dataset.cell = cell;
    initDrag(piece);
  } else {
    tray.classList.add('hidden');
  }
  $('kaart-uitleg').textContent = placedCount()===20
    ? 'DE KAART IS AF! Paco is gevonden en jij hebt alles opgelost. Wat een reis!'
    : 'Los elke dag de puzzel op. Dan verdien je een stukje van de kaart. Sleep het stukje naar de vakje met het roze randje!';
}

function initDrag(piece){
  let dragging = false;
  piece.onpointerdown = e=>{
    e.preventDefault();
    dragging = true;
    piece.setPointerCapture(e.pointerId);
    piece.classList.add('dragging');
    movePiece(e);
  };
  piece.onpointermove = e=>{ if(dragging) movePiece(e); };
  piece.onpointerup = e=>{
    if(!dragging) return;
    dragging = false;
    piece.classList.remove('dragging');
    piece.style.left = piece.style.top = '';
    const target = $('target-cell');
    if(target){
      const r = target.getBoundingClientRect();
      const hit = e.clientX>r.left-20 && e.clientX<r.right+20 && e.clientY>r.top-20 && e.clientY<r.bottom+20;
      if(hit) placePiece(+piece.dataset.day);
    }
  };
  // tik-alternatief: tik stukje, tik dan het vakje
  piece.onclick = ()=>{
    const target = $('target-cell');
    if(target){
      target.style.outline = '3px solid #FF6FC6';
      target.onclick = ()=> placePiece(+piece.dataset.day);
    }
  };
}
function movePiece(e){
  const piece = $('tray-piece');
  piece.style.left = (e.clientX-32)+'px';
  piece.style.top = (e.clientY-32)+'px';
}
function placePiece(dayN){
  state.placed[dayN] = true; saveState();
  renderKaart();
  const cell = document.querySelector(`.jig-cell[data-cell="${ROUTE_CELLS[dayN-1]}"]`);
  if(cell) cell.classList.add('flash');
}

/* ---------------- treinmodus ---------------- */
function renderTrein(){
  const d = dayData(state.currentDay);
  const body = $('trein-body');
  $('trein-badge').classList.toggle('hidden', !d.train);
  let html = '';

  if(d.train){
    $('trein-title').textContent = 'Onderweg!';
    // verhaaldelen
    const partIdx = state.storyPart[d.day]||0;
    html += d.story.map((part,i)=>{
      const open = i<=partIdx;
      return `<div class="trein-part ${open?'':'locked'}">
        <div class="trein-part-head"><b>Deel ${i+1} van ${d.story.length}</b>${i<partIdx?'<span class="check">✓ gelezen</span>':''}</div>
        ${open ? '' : '<p>Lees eerst het vorige deel in het vlogbericht.</p>'}
      </div>`;
    }).join('');
    html = `<div class="trein-part"><div class="trein-part-head"><b>Vlogbericht in ${d.story.length} delen</b></div>
      <p>Het bericht van vandaag is extra lang. Lees het in stukjes, de reis duurt toch nog wel even!</p>
      <button class="pill-btn" style="margin-top:10px" onclick="openLezen(${d.day})">Lees deel ${Math.min((state.storyPart[d.day]||0)+1, d.story.length)} →</button></div>`;

    // bingo
    if(d.bingo){
      const hits = state.bingo[d.day] || [];
      html += `<div class="trein-part"><div class="trein-part-head"><b>Trein-bingo</b></div>
        <p>Zie je het uit het raam? Tik het aan!</p>
        <div class="bingo-grid" style="margin-top:10px">` +
        d.bingo.map((item,i)=>{
          const [emoji, ...rest] = item.split(' ');
          return `<div class="bingo-cell ${hits.includes(i)?'hit':''}" data-i="${i}"><span class="emoji">${emoji}</span>${rest.join(' ')}</div>`;
        }).join('') + `</div><div id="bingo-banner"></div></div>`;
    }
    // bonusraadsel
    if(d.bonus){
      const done = state.bonus[d.day];
      html += `<div class="riddle-card"><div class="trein-part-head"><b>Bonusraadsel van Paco</b>${done?'<span class="check">✓</span>':''}</div>
        <p>${d.bonus.q}</p>
        <div class="riddle-answer-row">` +
        d.bonus.opts.map((o,i)=>`<button class="riddle-opt ${done&&i===d.bonus.a?'correct':''}" data-i="${i}">${o}</button>`).join('') +
        `</div></div>`;
    }
  } else {
    $('trein-title').textContent = 'Vrij puzzelen';
    html += `<p class="trein-rust">Vandaag is geen lange treindag. Maar je mag hier altijd vrij puzzelen!</p>`;
  }

  // vrij puzzelen: schuifpuzzels opnieuw spelen
  const gallery = [ {img:'stonehenge', label:'Stonehenge', day:5}, {img:'lake', label:'Het meer', day:10}, {img:'lochness', label:'Loch Ness', day:16} ]
    .filter(g=> state.solved[g.day] || state.currentDay>=g.day);
  if(gallery.length){
    html += `<div class="trein-part"><div class="trein-part-head"><b>Vrij puzzelen</b></div>
      <p>Speel de schuifpuzzels nog eens, gewoon voor de lol.</p>
      <div class="gallery-row" style="margin-top:10px">` +
      gallery.map(g=>`<div class="gallery-tile" data-day="${g.day}"><b>▦</b>${g.label}</div>`).join('') + `</div></div>`;
  }

  body.innerHTML = html;

  body.querySelectorAll('.bingo-cell').forEach(el=>{
    el.addEventListener('click', ()=>{
      const i = +el.dataset.i;
      const hits = new Set(state.bingo[d.day]||[]);
      hits.has(i) ? hits.delete(i) : hits.add(i);
      state.bingo[d.day] = [...hits]; saveState();
      el.classList.toggle('hit');
      checkBingo(d, [...hits]);
    });
  });
  if(d.bingo) checkBingo(d, state.bingo[d.day]||[]);

  body.querySelectorAll('.riddle-opt').forEach(el=>{
    el.addEventListener('click', ()=>{
      if(state.bonus[d.day]) return;
      if(+el.dataset.i === d.bonus.a){
        el.classList.add('correct');
        state.bonus[d.day] = true; saveState();
      } else {
        el.classList.add('wrong');
        setTimeout(()=> el.classList.remove('wrong'), 500);
      }
    });
  });

  body.querySelectorAll('.gallery-tile').forEach(el=>{
    el.addEventListener('click', ()=>{
      const g = dayData(+el.dataset.day);
      openPuzzel(g.day);
    });
  });
}
function checkBingo(d, hits){
  const rows = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const bingo = rows.some(r=> r.every(i=> hits.includes(i)));
  const banner = document.getElementById('bingo-banner');
  if(banner) banner.innerHTML = bingo ? `<div class="bingo-banner">🎉 BINGO! 🎉</div>` : '';
}

/* ---------------- ijs & eten ---------------- */
function renderIjs(){
  document.querySelectorAll('#ijs-seg .seg').forEach(el=>
    el.classList.toggle('on', el.dataset.seg===ijsSeg));
  const body = $('ijs-body');
  const items = state.food.slice().sort((a,b)=> b.score-a.score);

  if(ijsSeg==='ijs'){
    const ijsjes = items.filter(f=> f.type==='ijs');
    if(!ijsjes.length){
      body.innerHTML = `<div class="empty-note">Nog geen ijsjes geproefd!<br>Tik op <b>+ Nieuw</b> als je er één op hebt.<br>Paco wacht op je eerste cijfer...</div>`;
      return;
    }
    const top = ijsjes[0];
    let html = '';
    if(top.score>=8) html += pacoReact(PACO_REACTIONS.high);
    else if(top.score>=6) html += pacoReact(PACO_REACTIONS.mid);
    html += ijsjes.map((f,i)=> foodEntry(f, i===0)).join('');
    body.innerHTML = html;
  }
  if(ijsSeg==='eten'){
    const eten = items.filter(f=> f.type!=='ijs');
    body.innerHTML = eten.length
      ? eten.map(f=> foodEntry(f,false)).join('')
      : `<div class="empty-note">Nog geen eten opgeschreven.<br>Tik op <b>+ Nieuw</b> na het ontbijt, de lunch of het diner.</div>`;
  }
  if(ijsSeg==='prijzen'){
    body.innerHTML = renderPrijzen(items);
  }
}
function pacoReact(list){
  const msg = list[Math.floor(Math.random()*list.length)];
  return `<div class="paco-reactie"><svg viewBox="0 0 100 100" width="38" height="38"><use href="#paco-face"/></svg><span>Paco: "${msg}"</span></div>`;
}
function foodEntry(f, crown){
  const t = MEAL_TYPES.find(m=>m.id===f.type);
  return `<div class="food-entry ${crown?'top1':''}">
    <div class="food-thumb">${f.photo?`<img src="${f.photo}" alt="">`:(f.type==='ijs'?'🍦':'🍽️')}</div>
    <div class="food-info">
      <div class="food-name">${crown?'👑 ':''}${esc(f.name)}</div>
      <div class="food-meta">${t?t.label.replace('🍦 ',''):''} · ${esc(f.place||'onderweg')}</div>
    </div>
    <div class="food-score">${f.score}</div>
  </div>`;
}
function renderPrijzen(items){
  if(!items.length) return `<div class="empty-note">Nog geen prijzen uit te delen.<br>Proef eerst wat lekkers!</div>`;
  const best = (type)=> items.filter(f=>f.type===type)[0];
  const cats = [
    ['🍦','Beste ijsje', best('ijs')],
    ['🥐','Beste ontbijt', best('ontbijt')],
    ['🥪','Beste lunch', best('lunch')],
    ['🍽️','Beste diner', best('diner')],
    ['🍩','Beste snack', best('snack')]
  ];
  let html = cats.map(([em,label,f])=>
    `<div class="prize-card"><span class="prize-emoji">${em}</span>
      <div><div class="prize-label">${label.toUpperCase()}</div>
      <div class="prize-value">${f?`${esc(f.name)} — ${f.score}`:'nog niet geproefd...'}</div></div>
    </div>`).join('');
  const weird = items.filter(f=>f.type==='ijs').slice(-1)[0];
  return html;
}
document.querySelectorAll('#ijs-seg .seg').forEach(el=>
  el.addEventListener('click', ()=>{ ijsSeg = el.dataset.seg; renderIjs(); }));

/* invoer */
$('ijs-add-btn').addEventListener('click', ()=>{
  pendingPhoto = null; selectedMeal = 'ijs';
  $('food-name').value = ''; $('food-place').value = dayData(state.currentDay).location;
  $('food-rating').value = 8; $('food-rating-val').textContent = 8;
  $('food-photo-preview').classList.add('hidden');
  renderMealTypes();
  $('food-overlay').classList.remove('hidden');
});
function renderMealTypes(){
  $('food-type-row').innerHTML = MEAL_TYPES.map(m=>
    `<button class="seg ${m.id===selectedMeal?'on':''}" data-m="${m.id}">${m.label}</button>`).join('');
  $('food-sheet-title').textContent = selectedMeal==='ijs' ? 'Nieuw ijsje' : 'Nieuw eten';
  document.querySelectorAll('#food-type-row .seg').forEach(el=>
    el.addEventListener('click', ()=>{ selectedMeal = el.dataset.m; renderMealTypes(); }));
}
$('food-close').addEventListener('click', ()=> $('food-overlay').classList.add('hidden'));
$('food-rating').addEventListener('input', e=> $('food-rating-val').textContent = e.target.value);
$('food-photo').addEventListener('change', e=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ()=>{
    const img = new Image();
    img.onload = ()=>{
      const c = document.createElement('canvas');
      const scale = Math.min(1, 500/Math.max(img.width,img.height));
      c.width = img.width*scale; c.height = img.height*scale;
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      pendingPhoto = c.toDataURL('image/jpeg',0.65);
      $('food-photo-preview').innerHTML = `<img src="${pendingPhoto}">`;
      $('food-photo-preview').classList.remove('hidden');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});
$('food-save').addEventListener('click', ()=>{
  const name = $('food-name').value.trim();
  if(!name) { $('food-name').focus(); return; }
  state.food.push({
    type:selectedMeal, name, place:$('food-place').value.trim(),
    score:+$('food-rating').value, photo:pendingPhoto, day:state.currentDay
  });
  try{ saveState(); }
  catch(e){ state.food[state.food.length-1].photo = null; saveState(); }
  $('food-overlay').classList.add('hidden');
  ijsSeg = selectedMeal==='ijs' ? 'ijs' : 'eten';
  renderIjs();
});

/* ---------------- route / check-in ---------------- */
function renderRoute(){
  const list = $('route-list');
  list.innerHTML = STAGES.map((st,si)=>{
    const hasToday = st.days.includes(state.currentDay);
    const lastDay = st.days[st.days.length-1];
    const visited = lastDay < state.currentDay;
    return `<div class="route-stop ${visited?'visited':''} ${hasToday?'here':''}">
      <div class="route-line-col">
        <div class="route-dot"></div>
        ${si<STAGES.length-1?'<div class="route-connector"></div>':''}
      </div>
      <div class="route-info">
        <div class="route-name">${st.name}</div>
        <div class="route-sub">${st.sub}</div>
        <div class="route-days">` +
        st.days.map(n=>{
          const cls = ['day-chip'];
          if(state.solved[n]) cls.push('solved');
          else if(n===state.currentDay) cls.push('today');
          else if(n<=state.currentDay) cls.push('open');
          return `<button class="${cls.join(' ')}" data-day="${n}">dag ${n}</button>`;
        }).join('') +
        `</div></div></div>`;
  }).join('');
  list.querySelectorAll('.day-chip').forEach(el=>{
    el.addEventListener('click', ()=>{
      state.currentDay = +el.dataset.day; saveState();
      goTo('vandaag');
    });
  });
}

/* ---------------- helpers ---------------- */
function shuffle(a){
  a = a.slice();
  for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function esc(s){ return String(s).replace(/[<>&"]/g, c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c])); }

/* ---------------- start ---------------- */
renderNav();
goTo('vandaag');
