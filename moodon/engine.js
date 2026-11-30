/* 무드온 엔진 — 시험 음원(브라우저 합성) + 매장 데이터(데모: 브라우저 저장)
   실제 서비스: GS.play → Suno 음원 파일 재생, 저장 → 서버 DB 로 교체 */
(function(){
const PRESETS=[ // [업종, 템포, 음색, 화음(반음)]
  ["☕ 카페",72,"sine",[[0,4,7,11],[5,9,12,16],[2,5,9,12],[7,11,14,17]]],
  ["🍜 식당",96,"triangle",[[0,4,7],[5,9,12],[7,11,14],[0,4,7]]],
  ["🍗 치킨·호프",112,"triangle",[[0,4,7,10],[5,9,12,15],[7,11,14,17],[5,9,12,15]]],
  ["💇 미용실·네일",88,"sine",[[2,5,9,12],[7,11,14,17],[0,4,7,11],[9,12,16,19]]],
  ["🍷 바·와인바",80,"triangle",[[0,3,7,10],[5,8,12,15],[2,5,8,12],[7,10,14,17]]],
  ["💪 헬스장",124,"square",[[0,7,12],[3,10,15],[5,12,17],[7,14,19]]],
  ["🧘 요가·스파",58,"sine",[[0,7,14],[5,12,19],[3,10,17],[0,7,14]]],
  ["📚 스터디카페",66,"triangle",[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]]],
  ["👗 옷가게·편집숍",108,"triangle",[[0,4,7,11],[2,5,9,12],[4,7,11,14],[5,9,12,16]]],
  ["🎧 요즘 감성 2040",100,"triangle",[[0,4,7,11],[5,9,12,16],[9,12,16,19],[7,11,14,17]]]
];
const NAMES=["아침 햇살","창가 자리","오후 세 시","골목 산책","따뜻한 잔","노을 무렵","작은 정원","빗소리 위로","느린 일요일","커튼 사이","주말 장사","마감 한 시간 전"];
let AC=null,master=null,timer=null,step=0,P=0,N=1,vol=.6,onTick=null,onEnd=null;
const AUD=typeof Audio!=="undefined"?new Audio():null;let aTick=null,aOn=false;let aFail=false;if(AUD){AUD.preload="auto";AUD.onended=()=>{onEnd&&onEnd()};AUD.onerror=()=>{if(!aOn)return;aFail=true;aOn=false;clearInterval(aTick);window.GS.play(P,N)}}
const TR=p=>(window.MOODON_TRACKS||[]).filter(t=>t.p===p);
const track=(p,n)=>{const L=TR(p);return L.length?L[(n-1)%L.length]:null};
const mood=()=>{const h=new Date().getHours();return h<11?["아침",.85]:h<17?["오후",1]:["저녁",1.1]};
function note(f,t,d,type,g){const o=AC.createOscillator(),G=AC.createGain();o.type=type;o.frequency.value=f;G.gain.setValueAtTime(0,t);G.gain.linearRampToValueAtTime(g,t+.08);G.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(G).connect(master);o.start(t);o.stop(t+d+.05)}
function tick(){const p=PRESETS[P],beat=60/(p[1]*mood()[1]),ch=p[3][Math.floor(step/4)%p[3].length],root=196*Math.pow(2,((N*5)%7-3)/12),t=AC.currentTime+.05;
  if(step%4===0)ch.forEach(s=>note(root*Math.pow(2,s/12),t,beat*4,p[2],p[2]==="square"?.022:.055));
  note(root*Math.pow(2,(ch[(step*3+N)%ch.length]+12)/12),t,beat*.9,"sine",.045);
  if(p[1]>90&&step%2===0)note(55*Math.pow(2,ch[0]/12),t,beat*.5,"triangle",.11);
  onTick&&onTick();step++;if(step>=64){step=0;onEnd&&onEnd();return}timer=setTimeout(tick,beat*1000)}
const KEY="moodon_stores_v1";
const today=()=>new Date().toISOString().slice(0,10);
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(_){}
if(!Array.isArray(S))S=[
  {name:"장유 브런치하우스(예시)",type:0,code:"2741",phone:"010-****-1201",start:addDays(today(),-2),paid:false},
  {name:"율하 헤어살롱(예시)",type:3,code:"5108",phone:"010-****-3381",start:addDays(today(),-30),paid:true,plan:"basic"},
  {name:"내외동 바삭치킨(예시)",type:2,code:"9033",phone:"010-****-7765",start:addDays(today(),-3),paid:false,plan:"plus"}];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
/* 서버 매장 장부(stores.js): 어느 기기에서든 로그인 — 코드는 해시로만 보관 */
const fnv=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)};
const RM=(window.MOODON_REMOTE||[]).map(r=>({name:r.n,type:r.t,start:r.start,paid:!!r.paid,plan:r.plan||"basic",hc:r.hc,hp:r.hp,remote:true,phone:"010-****-"+(r.l4||"")}));
function findStore(code,phone){code=String(code||"");const l4=String(phone||"").replace(/\D/g,"").slice(-4);
  const r=RM.find(x=>x.hc===fnv(code)&&(!phone||x.hp===fnv(code+l4)));if(r)return Object.assign({},r,{code});
  return S.find(x=>x.code===code&&(!phone||String(x.phone).replace(/\D/g,"").slice(-4)===l4))||null}
window.GS={PRESETS,NAMES,mood,today,addDays,PRICE:3000,PLUS:5900,TRIAL:14,
  get playing(){return !!timer||aOn},
  set onTick(f){onTick=f},set onEnd(f){onEnd=f},
  track,tracks:TR,
  play(p,n){const t=aFail?null:track(p,n);if(t&&AUD){clearTimeout(timer);timer=null;P=p;N=n;if(!AUD.src.includes(t.id))AUD.src=window.MOODON_URL(t.id);AUD.volume=vol;aOn=true;AUD.play().catch(()=>{});clearInterval(aTick);aTick=setInterval(()=>{if(!AUD.paused)onTick&&onTick()},250);return}
    if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.connect(AC.destination)}master.gain.value=vol;AC.resume();clearTimeout(timer);P=p;N=n;step=0;tick()},
  stop(){clearTimeout(timer);timer=null;if(AUD){AUD.pause();aOn=false;clearInterval(aTick)}},
  setVol(v){vol=v;if(master)master.gain.value=v;if(AUD)AUD.volume=v},
  name(p,n){const t=aFail?null:track(p,n);return t?t.t:NAMES[(n*7+p*3)%NAMES.length]},
  get audio(){return AUD},
  stores:()=>S.concat(RM.map(r=>Object.assign({},r,{code:"서버"}))),save,find:findStore,fnv,
  addStore(name,type,phone){let code;do{code=String(1000+Math.floor(Math.random()*9000))}while(S.some(s=>s.code===code));const s={name,type,code,phone,start:today(),paid:false};S.push(s);save();return s},
  status(s){if(s.paid)return{k:"paid",t:"유료 이용 중"};const left=14-Math.floor((new Date(today())-new Date(s.start))/864e5);return left>0?{k:"trial",t:`체험 ${left}일 남음`}:{k:"end",t:"체험 끝남"}}
};
})();
