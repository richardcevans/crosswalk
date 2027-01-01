// Builds a criss-cross puzzle from a date. Same date = same puzzle.
function seeded(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
 return()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
function themeFor(d){ if((d.getMonth()===0&&d.getDate()<=7)||(d.getMonth()===11&&d.getDate()>=30)) return THEMES[0];
 const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return THEMES[1+day%(THEMES.length-1)]}
const SIZE=13, TARGET=18;
function attempt(bank,rnd){
 const g=Array.from({length:SIZE},()=>Array(SIZE).fill(null)), placed=[]; let crosses=0;
 const words=bank.map(w=>({w,k:rnd()})).sort((a,b)=>a.k-b.k).map(x=>x.w);
 const at=(r,c)=>r>=0&&c>=0&&r<SIZE&&c<SIZE?g[r][c]:null;
 function fits(a,r,c,dir){
  const dr=dir,dc=1-dir,n=a.length;
  if(r<0||c<0||r+dr*(n-1)>=SIZE||c+dc*(n-1)>=SIZE)return 0;
  if(at(r-dr,c-dc)||at(r+dr*n,c+dc*n))return 0;
  let x=0;
  for(let i=0;i<n;i++){const y=r+dr*i,z=c+dc*i,cur=g[y][z];
   if(cur){if(cur.ch!==a[i]||cur.dirs[dir])return 0;x++}
   else if(at(y+dc,z+dr)||at(y-dc,z-dr))return 0}
  return x<n?x:0}
 function put(e,r,c,dir){[...e.a].forEach((ch,i)=>{const y=r+dir*i,z=c+(1-dir)*i;
  g[y][z]=g[y][z]||{ch,dirs:[false,false]};g[y][z].dirs[dir]=true});placed.push({...e,r,c,dir})}
 const first=words.find(e=>e.a.length>=7&&e.a.length<=SIZE)||words[0];
 put(first,SIZE>>1,(SIZE-first.a.length)>>1,0);
 for(let pass=0;pass<2;pass++)for(const e of words){
  if(placed.length>=TARGET)break;
  if(placed.some(p=>p.a===e.a))continue;
  let best=null;
  for(const p of placed)for(let i=0;i<p.a.length;i++)for(let j=0;j<e.a.length;j++){
   if(p.a[i]!==e.a[j])continue;const dir=1-p.dir;
   const r=p.r+p.dir*i-dir*j,c=p.c+(1-p.dir)*i-(1-dir)*j,x=fits(e.a,r,c,dir);
   if(x){const s=x*10-Math.hypot(r+dir*e.a.length/2-6,c+(1-dir)*e.a.length/2-6)+rnd()*3;
    if(!best||s>best.s)best={r,c,dir,x,s}}}
  if(best){put(e,best.r,best.c,best.dir);crosses+=best.x}}
 return{placed,score:placed.length*10+crosses*4}}
function bankFor(dateKey){
 const [y,m,d]=dateKey.split('-').map(Number), theme=themeFor(new Date(y,m-1,d));
 const text=theme.words.trim(), lines=dateKey==='2027-01-01'?text.split('\n---')[0]:text.replace('\n---\n','\n');
 return{theme,bank:lines.split('\n').map(l=>{const i=l.indexOf('|');return{a:l.slice(0,i),clue:l.slice(i+1)}})}}
function pickWords(dateKey,used){
 const{theme,bank}=bankFor(dateKey),pool=bank.filter(e=>!used.has(e.a)),rnd=seeded(dateKey);let best=null;
 for(let i=0;i<60;i++){const t=attempt(pool,rnd);if(!best||t.score>best.score)best=t}
 return{theme,best}}
// The New Year run (Dec 30 to Jan 7) never repeats an answer: build its days in order, skipping used words.
function build(dateKey){
 const [y,m,d]=dateKey.split('-').map(Number);
 if(!((m===1&&d<=7)||(m===12&&d>=30)))return pickWords(dateKey,new Set());
 const Y=m===12?y+1:y, used=new Set();
 const run=[`${Y}-01-01`,`${Y-1}-12-31`,`${Y}-01-02`,`${Y-1}-12-30`,...[3,4,5,6,7].map(n=>`${Y}-01-0${n}`)];
 for(const k of run){const r=pickWords(k,used);if(k===dateKey)return r;r.best.placed.forEach(p=>used.add(p.a))}}
function generate(dateKey){
 const{theme,best}=build(dateKey);
 const ps=best.placed, minR=Math.min(...ps.map(p=>p.r)),minC=Math.min(...ps.map(p=>p.c));
 ps.forEach(p=>{p.r-=minR;p.c-=minC});
 const rows=Math.max(...ps.map(p=>p.r+p.dir*(p.a.length-1)))+1,cols=Math.max(...ps.map(p=>p.c+(1-p.dir)*(p.a.length-1)))+1;
 ps.sort((a,b)=>a.r-b.r||a.c-b.c||a.dir-b.dir);
 let n=0,last='';ps.forEach(p=>{const k=p.r+','+p.c;if(k!==last){n++;last=k}p.num=n});
 return{theme:theme.name,rows,cols,words:ps}}
