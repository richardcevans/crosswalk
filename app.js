const $=id=>document.getElementById(id);
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const ID=(r,c)=>r+','+c;
let P,dateKey,cells,entries,cur,word,celebrated,history_=[];
const cellsOf=w=>[...w.a].map((_,i)=>ID(w.r+w.dir*i,w.c+(1-w.dir)*i));

function open_(k){
 history_=[];dateKey=k;$('dayback').disabled=k<=$('date').min;$('dayfwd').disabled=k>=$('date').max;P=generate(k);entries=load('cw:'+k)||{};cells={};$('date').value=k;
 $('sub').textContent=`${P.theme} edition · ${new Date(k+'T12:00').toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}`;
 P.words.forEach(w=>cellsOf(w).forEach((id,i)=>{cells[id]=cells[id]||{ans:w.a[i]};if(!i)cells[id].num=w.num}));
 const g=$('grid');g.innerHTML='';g.style.gridTemplateColumns=`repeat(${P.cols},minmax(0,40px))`;
 for(let r=0;r<P.rows;r++)for(let c=0;c<P.cols;c++){
  const e=document.createElement('div'),x=cells[ID(r,c)];
  if(x){e.className='cell';x.el=e;e.innerHTML=(x.num?`<small>${x.num}</small>`:'')+'<b></b>';e.onclick=()=>tap(ID(r,c))}
  g.appendChild(e)}
 $('a').innerHTML='';$('d').innerHTML='';
 P.words.forEach(w=>{const li=document.createElement('li');li.textContent=`${w.num}. ${w.clue} (${w.a.length})`;
  li.onclick=()=>{pick(w);focus_()};w.li=li;$(w.dir?'d':'a').appendChild(li)});
 celebrated=solved();$('undo').disabled=true;pick(P.words[0]);
}
// Each step remembers what one action overwrote, so Clear can be undone too.
function remember(ids){history_.push({word,cur,was:ids.map(i=>[i,entries[i]])})}
function undo(){const h=history_.pop();if(!h)return;
 h.was.forEach(([i,ch])=>{if(ch)entries[i]=ch;else delete entries[i]});
 word=h.word;cur=h.cur;celebrated=solved();changed()}
function pick(w,id){word=w;cur=id||cellsOf(w).find(i=>!entries[i])||cellsOf(w)[0];paint()}
function tap(id){
 const here=P.words.filter(w=>cellsOf(w).includes(id));
 let w=here.includes(word)?word:here[0];
 if(id===cur&&here.length>1)w=here.find(x=>x!==word);
 pick(w,id);focus_()}
function focus_(){cells[cur].el.scrollIntoView({block:'nearest'})}
const solved=()=>Object.entries(cells).every(([i,c])=>entries[i]===c.ans);
function paint(){
 const inWord=new Set(cellsOf(word)),show=$('show').checked;
 for(const[id,c]of Object.entries(cells)){
  c.el.querySelector('b').textContent=entries[id]||'';
  c.el.classList.toggle('word',inWord.has(id));c.el.classList.toggle('cur',id===cur);
  c.el.classList.toggle('bad',show&&!!entries[id]&&entries[id]!==c.ans)}
 $('hint').disabled=cellsOf(word).every(i=>entries[i]===cells[i].ans);
 P.words.forEach(w=>w.li.classList.toggle('on',w===word));
 $('text').textContent=`${word.num} ${word.dir?'Down':'Across'}: ${word.clue} (${word.a.length})`;
 const n=hintsUsed(),used=`${n} hint${n===1?'':'s'} used`;
 $('hints').textContent=used;
 $('done').textContent=solved()?(n?`🥂 Solved with ${n} hint${n===1?'':'s'}!`:'🥂 Clean solve, no hints. Cheers!'):(Object.keys(cells).every(i=>entries[i])?'Grid is full, but something is off.':'');
}
function changed(){save('cw:'+dateKey,entries);$('undo').disabled=!history_.length;paint();
 if(solved()&&!celebrated){celebrated=true;
  for(let i=0;i<60;i++){const s=document.createElement('span');s.className='burst';s.textContent=['🎉','✨','🎊','🥳'][i%4];
   s.style.left=Math.random()*95+'vw';s.style.animationDelay=Math.random()*1.5+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),5000)}}}
function type(ch){if(entries[cur]!==ch)remember([cur]);entries[cur]=ch;const l=cellsOf(word),i=l.indexOf(cur);// Jump to the next open tile, wrapping within the word. A full word just moves one along.
 const open=[...l.slice(i+1),...l.slice(0,i)].find(id=>!entries[id]);
 cur=open||l[Math.min(i+1,l.length-1)];changed()}
function erase(){const l=cellsOf(word),i=l.indexOf(cur);if(!entries[cur]&&i>0)cur=l[i-1];if(entries[cur])remember([cur]);delete entries[cur];changed()}
// Reveals one letter: the selected tile if it needs help, else the first one in the word that does.
function hint(){const id=[cur,...cellsOf(word)].find(i=>entries[i]!==cells[i].ans);
 if(!id)return;cur=id;
 // Counted per puzzle. Undo and Clear don't refund hints.
 save('cw:hints:'+dateKey,hintsUsed()+1);type(cells[id].ans)}
const hintsUsed=()=>load('cw:hints:'+dateKey)||0;
function step(n){const l=[...P.words].sort((a,b)=>a.dir-b.dir||a.num-b.num);pick(l[(l.indexOf(word)+n+l.length)%l.length])}

// Our own keys on touch screens: phone keyboards buffer text and can replay it into the grid.
['QWERTYUIOP','ASDFGHJKL','ZXCVBNM⌫'].forEach(letters=>{const row=document.createElement('div');
 for(const ch of letters){const b=document.createElement('button');b.type='button';b.textContent=ch;
  if(ch==='⌫'){b.className='wide';b.setAttribute('aria-label','Delete')}
  b.onclick=()=>{ch==='⌫'?erase():type(ch);focus_()};row.appendChild(b)}
 $('keys').appendChild(row)});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo();return}
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.id==='date')return;
 if(e.key.startsWith('Arrow')){e.preventDefault();
  const[dr,dc]={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
  const[r,c]=cur.split(',').map(Number),id=ID(r+dr,c+dc);
  if(cells[id]){const here=P.words.filter(w=>cellsOf(w).includes(id));pick(here.find(w=>w.dir===(dr?1:0))||here[0],id)}}
 else if(e.key==='Tab'||e.key==='Enter'){if(e.target.tagName==='BUTTON')return;e.preventDefault();step(e.shiftKey?-1:1)}
 else if(e.key==='Backspace'){e.preventDefault();erase()}
 else if(/^[a-z]$/i.test(e.key))type(e.key.toUpperCase());
});
$('undo').onclick=()=>{undo();focus_()};
$('hint').onclick=()=>{hint();focus_()};
$('prev').onclick=()=>{step(-1);focus_()};$('next').onclick=()=>{step(1);focus_()};
$('show').checked=!!load('cw:show');$('show').onchange=()=>{save('cw:show',$('show').checked);paint()};
$('clear').onclick=()=>{if(confirm('Clear this puzzle?')){remember(Object.keys(entries));entries={};celebrated=false;changed()}};
// The picker allows playing ten days ahead.
const today=()=>{const d=new Date(),t=key(d);d.setDate(d.getDate()+10);$('date').max=key(d);return t};
$('date').onchange=e=>{const t=today(),v=e.target.value;open_(v&&v<=$('date').max?v:t)};
let shownDay=today();
// A shared link carries ?date=; anything missing or out of range opens today.
const asked=new URLSearchParams(location.search).get('date');
open_(/^\d{4}-\d\d-\d\d$/.test(asked)&&asked>=$('date').min&&asked<=$('date').max?asked:shownDay);
const shift=n=>{const d=new Date(dateKey+'T12:00');d.setDate(d.getDate()+n);today();open_(key(d))};
$('dayback').onclick=()=>shift(-1);$('dayfwd').onclick=()=>shift(1);
$('share').onclick=async()=>{const url=`${location.origin}${location.pathname}?date=${dateKey}`;
 try{if(navigator.share)await navigator.share({title:'Crosswalk',text:'Try this crossword!',url});
  else{await navigator.clipboard.writeText(url);$('done').textContent='Link copied!'}}
 catch(e){if(e.name!=='AbortError')prompt('Copy this link:',url)}};
// An installed app can stay open overnight, so roll over on return.
document.addEventListener('visibilitychange',()=>{const t=today();if(!document.hidden&&t!==shownDay){shownDay=t;open_(t)}});
$('ios').hidden=!(/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
