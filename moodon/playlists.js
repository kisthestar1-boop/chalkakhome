/* 무드온 무드 플레이리스트 — 사장님은 한 번만 누르면, 다음 곡은 알아서 쭉 */
(function(){
const C=id=>"https://cdn2.suno.ai/image_"+id+".jpeg";
const S=s=>s.split(",").map(x=>{const[a,b]=x.split("=");return[a,+b]});
const P=[
 {n:"햇살 드는 아침 카페",s:"문을 열고 첫 잔을 내리는 시간",k:"OPEN · 09:00",id:"63a4531e-e417-4a12-bd09-399f811fa439",t:S("4e926bfe-438d-4b48-86a2-27ef21209c0e=80,abcadc74-9b98-4688-a415-32437389cec9=70,b2238684-e751-4304-86e8-d42d470bd17f=207,aee1d91b-f962-4236-9349-a10165d56e4d=207,92b86aea-03f6-4655-99ef-009a4690e9cd=197,4f2f50d6-9300-43fc-a454-bf9d29fc76d3=192,665c0e45-1dd1-4844-bf52-0a06d0f3b0c8=212,d2c97b5f-542e-48d3-ba90-58afc9d29796=151")},
 {n:"오후 세 시의 카페",s:"라떼 거품처럼 부드러운 오후",k:"AFTERNOON · 15:00",id:"e79282c9-345b-446c-a57d-efcfff210f0e",t:S("b533721b-20c4-4cd2-b6f3-57061318d273=205,75cd31d1-a1de-4bee-a509-844a7165383c=196,3811a5f4-5e70-4cf1-8f97-af2ff33daf67=192,d8f15426-5a50-4be1-91e9-1555f4d6024e=192,bd9a1bdf-cdad-46f9-92e5-223add8b9dcf=233,c157f45b-2910-4ebf-a7a2-96260596c186=186,6c0dc48a-0ba5-4ac8-a0a9-f86f73317d40=177,89add9d8-257c-4d8b-bbb0-837eff95a2eb=167,8e5c86cd-1266-4d29-8ece-ef669901d1ae=174,922ce313-62c9-4652-9f81-5d206e68e911=125")},
 {n:"마음이 쉬어 가는 피아노",s:"창가에 앉아 오래 머물고 싶은 선율",k:"PIANO · ALL DAY",id:"811a124c-f00d-4ab1-9b9c-57b5a9b11b65",t:S("1dc4443d-55b5-4681-96c8-be5997e2b94b=214,289bee88-1b11-4675-a5af-b41ba41b8639=222,e3245a28-43f7-4ea1-831d-4cfda360d0bf=212,4cde57d3-36cf-4023-af5b-b0664b9f7c55=197,9391cf34-1355-4563-8d66-31d6bb54b6e4=224,2dbbf776-552e-4b77-b723-f1a7e5ba1dc2=229,73f9bad5-06a0-4cec-92b2-1e12fcef2671=140,18f02bbd-3513-4da2-88e3-0ab1ce9fb9d0=139,309584bc-a10c-4d64-a4a1-d88f8e490007=219")},
 {n:"촛불 켜진 저녁 재즈",s:"하루를 닫기 전, 조금 느린 대화",k:"EVENING · 19:00",id:"b28c2259-9f00-4f2a-9819-f8fd3c5e6680",t:S("3e508b14-5f32-42ee-b760-1f2263e2bf30=229,acb82479-c25e-4c8d-9985-9d55e8708718=220,91cef160-6450-4e54-9a85-d3be3a5536f3=208,9eeb53b4-a4f0-49cf-b02a-f11d1647dc7f=202,968d3856-8a92-4b6d-9251-fe343d60acf8=214,7621b636-a64a-4d97-9547-15f7d5dca078=198,1290451c-6241-418a-bb36-6b44cfe36d1f=173,3098470d-85a0-497b-b2ef-fb57f5ebb234=162,2177bf32-ef9a-4a0e-83ab-0ccbf73f3d2f=193,1421d328-de26-438d-b40c-ffba5b89e56b=159,2ef061bb-88ce-48be-8d93-09011285de36=133")},
 {n:"무드온 카페 하루 종일",s:"오픈부터 마감까지, 고민 없이 한 번에",k:"ALL DAY",id:"889f6769-f5a6-41c1-8aa4-1b63377aa42c",t:S("b2238684-e751-4304-86e8-d42d470bd17f=207,aee1d91b-f962-4236-9349-a10165d56e4d=207,4f2f50d6-9300-43fc-a454-bf9d29fc76d3=192,b533721b-20c4-4cd2-b6f3-57061318d273=205,75cd31d1-a1de-4bee-a509-844a7165383c=196,3811a5f4-5e70-4cf1-8f97-af2ff33daf67=192,d8f15426-5a50-4be1-91e9-1555f4d6024e=192,bd9a1bdf-cdad-46f9-92e5-223add8b9dcf=233,92b86aea-03f6-4655-99ef-009a4690e9cd=197,665c0e45-1dd1-4844-bf52-0a06d0f3b0c8=212,2912717e-a40e-4a9b-92df-66355d7c917b=139,75b847f5-3ca3-4f60-9418-c8ae7716066b=191,c68e2cb2-0066-40d0-88fe-05b95270b7ee=150,60dac188-bb5e-4182-a29c-f525c0d349a3=169,4439f1a7-c797-4ccb-8e60-946953b38f44=180,3902b91d-f310-46c3-94b7-051943ab15ca=183,7f41f78a-f9c8-49d3-a4a1-1fa7c851bd10=155,e6bc12c5-cac6-463e-a234-8597e9498963=167,c1e25914-e3ec-49e8-b035-17a1422ce10d=150,d3905565-0477-4bc8-b463-2c5cb3662560=158,b964a807-5f42-4402-96c0-3489c4e11c72=152,d7778ba2-ceb0-44cb-be2b-79bb313c3faa=192,9fadce73-3d4f-4d8f-b9cf-6b55b059e279=191,7356494f-aa12-4ccc-8ba1-86604fed704f=183,e4f2c332-9505-42b2-a67f-26904dd449b1=174")},
 {n:"요즘 감성 카페",s:"로파이·시티팝·보사노바·인디·R&B·겨울 피아노 — 2030 사장님이 많이 찾는 무드",k:"NEW · 2030",id:"75b847f5-3ca3-4f60-9418-c8ae7716066b",t:S("61372078-c76b-43b4-ac99-6830690d4bc7=90,1e3a7884-930f-44f8-8200-9fad8a6506a9=138,2912717e-a40e-4a9b-92df-66355d7c917b=139,75b847f5-3ca3-4f60-9418-c8ae7716066b=191,c68e2cb2-0066-40d0-88fe-05b95270b7ee=150,60dac188-bb5e-4182-a29c-f525c0d349a3=169,4439f1a7-c797-4ccb-8e60-946953b38f44=180,3902b91d-f310-46c3-94b7-051943ab15ca=183,7f41f78a-f9c8-49d3-a4a1-1fa7c851bd10=155,e6bc12c5-cac6-463e-a234-8597e9498963=167,c1e25914-e3ec-49e8-b035-17a1422ce10d=150,d3905565-0477-4bc8-b463-2c5cb3662560=158,b964a807-5f42-4402-96c0-3489c4e11c72=152,d7778ba2-ceb0-44cb-be2b-79bb313c3faa=192,9fadce73-3d4f-4d8f-b9cf-6b55b059e279=191,7356494f-aa12-4ccc-8ba1-86604fed704f=183,e4f2c332-9505-42b2-a67f-26904dd449b1=174")},
 {n:"잔잔한 노래",s:"카페에 어울리는 잔잔한 보컬곡 — 노래가 있는 오후",k:"NEW · VOCAL",id:"4e926bfe-438d-4b48-86a2-27ef21209c0e",t:S("92067f40-6c0a-4104-a396-ed119576a8a1=113,4e926bfe-438d-4b48-86a2-27ef21209c0e=80,61372078-c76b-43b4-ac99-6830690d4bc7=90,abcadc74-9b98-4688-a415-32437389cec9=70,07cd673f-2dae-4fba-8b27-8243beb5cfe5=59,1e3a7884-930f-44f8-8200-9fad8a6506a9=138,f6efa32b-f9f2-4b5c-b4ba-8b5a7e3074c9=110,4a6ac534-52f1-4100-aad5-492c75fa56c5=111,e7099939-a20f-44eb-9b87-3837901c9ffb=96,ae72e75c-f57e-4a23-bc7c-45f62f5d4df3=83,8bc76067-6cff-4193-b0ea-497169d541c4=196")}
];
/* 재생 파일(m/)이 아직 없는 곡은 목록에서 잠시 숨김 — 파일이 들어오면 여기서 빼기 (12/9) */
const PEND=new Set(["3902b91d-f310-46c3-94b7-051943ab15ca", "7f41f78a-f9c8-49d3-a4a1-1fa7c851bd10", "e6bc12c5-cac6-463e-a234-8597e9498963", "c1e25914-e3ec-49e8-b035-17a1422ce10d", "d3905565-0477-4bc8-b463-2c5cb3662560", "b964a807-5f42-4402-96c0-3489c4e11c72", "d7778ba2-ceb0-44cb-be2b-79bb313c3faa", "9fadce73-3d4f-4d8f-b9cf-6b55b059e279", "7356494f-aa12-4ccc-8ba1-86604fed704f", "e4f2c332-9505-42b2-a67f-26904dd449b1", "4e926bfe-438d-4b48-86a2-27ef21209c0e", "61372078-c76b-43b4-ac99-6830690d4bc7", "abcadc74-9b98-4688-a415-32437389cec9", "07cd673f-2dae-4fba-8b27-8243beb5cfe5", "1e3a7884-930f-44f8-8200-9fad8a6506a9", "f6efa32b-f9f2-4b5c-b4ba-8b5a7e3074c9", "89add9d8-257c-4d8b-bbb0-837eff95a2eb", "2177bf32-ef9a-4a0e-83ab-0ccbf73f3d2f", "1421d328-de26-438d-b40c-ffba5b89e56b", "309584bc-a10c-4d64-a4a1-d88f8e490007", "8bc76067-6cff-4193-b0ea-497169d541c4", "8e5c86cd-1266-4d29-8ece-ef669901d1ae", "d2c97b5f-542e-48d3-ba90-58afc9d29796", "2ef061bb-88ce-48be-8d93-09011285de36", "922ce313-62c9-4652-9f81-5d206e68e911"]);P.forEach(p=>p.t=p.t.filter(x=>!PEND.has(x[0])));
/* 장르별 리스트 (곡 파일이 있는 것만 재생, 새 곡은 추가되는 대로 여기에) */
const GN=[["🎤","잔잔한 노래",[6]],["🎧","요즘 감성",[5]],["🎹","피아노",[2]],["🎷","재즈",[3]],["🌴","보사노바",[0,1]]];
GN.filter(([ic,n,from])=>from.some(k=>P[k]&&P[k].t.length)).forEach(([ic,n,from])=>{const seen=new Set(),t=[];from.forEach(k=>P[k].t.forEach(x=>{if(!seen.has(x[0])){seen.add(x[0]);t.push(x)}}));P.push({n:n+" 모음",s:"장르로 듣기",k:"GENRE",id:"",t,g:1,ic})});
window.MOODON_PLAYLISTS=P;window.MOODON_GENRES=P.map((p,i)=>p.g?{i,ic:p.ic,n:p.n.replace(" 모음","")}:null).filter(Boolean);window.MOODON_COVER=C;
const css=`.mpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.mpl button{all:unset;cursor:pointer;display:block;border-radius:20px;overflow:hidden;background:#15120f;box-shadow:0 10px 30px rgba(0,0,0,.18);transition:transform .5s ease}
.mpl button:hover{transform:translateY(-3px)}
.mpl button.on{outline:3px solid #FFB547;outline-offset:2px}
.mpl .cv{position:relative;aspect-ratio:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;background:#2a2420}
.mpl .cv img{width:100%;height:100%;object-fit:cover;display:block}
.mpl .cv:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.72))}
.mpl .k{position:absolute;left:12px;top:11px;z-index:1;font-size:.62rem;letter-spacing:.12em;color:#fff;background:rgba(0,0,0,.35);backdrop-filter:blur(6px);padding:4px 9px;border-radius:99px}
.mpl .nm{position:absolute;left:12px;right:12px;bottom:11px;z-index:1;color:#fff}
.mpl .nm b{display:block;font-size:.98rem;letter-spacing:-.02em;font-family:'Gowun Batang',Pretendard,serif}
.mpl .nm small{display:block;opacity:.85;font-size:.76rem;margin-top:3px;line-height:1.4}
.mpl .go{display:flex;align-items:center;justify-content:space-between;padding:11px 12px;color:#f5efe6;font-size:.84rem;font-weight:700}
.mpl .go i{font-style:normal;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#FFC25C,#FF7A3D);color:#1b0f02}
.mpl-note{font-size:.8rem;opacity:.7;margin-top:10px}
#mpP{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));width:min(560px,calc(100% - 24px));z-index:9999;background:rgba(18,15,12,.96);color:#f5efe6;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.45);padding:12px 14px;font-family:Pretendard,sans-serif;backdrop-filter:blur(12px)}
#mpP[hidden]{display:none}
#mpP .h{display:flex;align-items:center;gap:12px}
#mpP .h img{width:52px;height:52px;border-radius:12px;object-fit:cover;background:#333;flex:none}
#mpP .h div{flex:1;min-width:0}
#mpP .h b{display:block;font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mpP .h small{display:block;font-size:.74rem;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mpP .c{display:flex;align-items:center;gap:6px;flex:none}
#mpP .c button{all:unset;flex:none;cursor:pointer;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:.95rem;color:#f5efe6}
#mpP .c button.pp{width:46px;height:46px;background:linear-gradient(135deg,#FFC25C,#FF7A3D);color:#1b0f02;font-size:1.05rem}
#mpP .bar{height:4px;border-radius:2px;background:rgba(255,255,255,.15);margin-top:10px;overflow:hidden;cursor:pointer}
#mpP .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#FFC25C,#FF7A3D)}
#mpP .tm{display:flex;justify-content:space-between;font-size:.68rem;opacity:.6;margin-top:4px}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
let cur=-1,idx=0,lock=null,order=[];const A=new Audio();A.preload="auto";const LS=[];
const SRC=id=>(window.MOODON_BASE||"")+"m/"+id.slice(0,8)+".mp3";
const nm=id=>{const t=(window.MOODON_TRACKS||[]).find(x=>x.id===id);return t?t.t:null};
const fmt=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
function state(){if(cur<0)return{on:false,playing:false};const id=order[idx];return{on:true,playing:!A.paused,cur,idx,id,title:nm(id)||P[cur].n,list:P[cur].n,cover:C(id),next:[1,2,3,4].map(k=>nm(order[(idx+k)%order.length])||"")}}
const fire=()=>{LS.forEach(f=>{try{f(state())}catch(_){}});paint()};
function ui(){let p=document.getElementById("mpP");if(p)return p;p=document.createElement("div");p.id="mpP";p.hidden=true;
 p.innerHTML='<div class="h"><img id="mpC" alt=""><div><b id="mpT"></b><small id="mpS"></small></div><div class="c"><button id="mpB" aria-label="이전 곡">⏮</button><button class="pp" id="mpPP" aria-label="재생/멈춤">❚❚</button><button id="mpN" aria-label="다음 곡">⏭</button><button id="mpX" aria-label="끄기" style="font-size:.8rem;opacity:.6">✕</button></div></div><div class="bar" id="mpBar"><i id="mpI"></i></div><div class="tm"><span id="mpT1">0:00</span><span id="mpT2">0:00</span></div>';
 document.body.appendChild(p);p.querySelector("#mpN").onclick=()=>go(idx+1);p.querySelector("#mpB").onclick=()=>go(idx-1);p.querySelector("#mpX").onclick=stop;p.querySelector("#mpPP").onclick=toggle;
 p.querySelector("#mpBar").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(A.duration)A.currentTime=A.duration*(e.clientX-r.left)/r.width};return p}
function paint(){const p=document.getElementById("mpP");if(!p)return;const s=state();if(!s.on){p.hidden=true;return}p.hidden=false;
 p.querySelector("#mpC").src=s.cover;p.querySelector("#mpT").textContent=s.title;p.querySelector("#mpS").textContent="♪ "+s.list+" · "+(idx+1)+"/"+order.length+" · 다음 곡 자동";p.querySelector("#mpPP").textContent=s.playing?"❚❚":"▶"}
A.addEventListener("timeupdate",()=>{const i=document.getElementById("mpI");if(i&&A.duration)i.style.width=(100*A.currentTime/A.duration)+"%";const a=document.getElementById("mpT1"),b=document.getElementById("mpT2");if(a){a.textContent=fmt(A.currentTime);b.textContent=fmt(A.duration)}});
A.addEventListener("ended",()=>go(idx+1));A.addEventListener("play",fire);A.addEventListener("pause",fire);
A.addEventListener("error",()=>{if(cur>=0)setTimeout(()=>go(idx+1),800)});
function go(i){if(cur<0)return;idx=(i+order.length)%order.length;const id=order[idx];ui();A.src=SRC(id);A.play().catch(()=>{});
 if("mediaSession" in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:nm(id)||P[cur].n,artist:"무드온 · "+P[cur].n,album:"moodon 카페 음악",artwork:[{src:C(id),sizes:"512x512",type:"image/jpeg"}]})}catch(_){}}
 fire()}
function toggle(){if(cur<0)return;A.paused?A.play().catch(()=>{}):A.pause()}
function start(i){cur=i;const L=P[i].t.map(x=>x[0]);const k=Math.floor(Math.random()*L.length);order=L.slice(k).concat(L.slice(0,k));
 document.querySelectorAll(".mpl button").forEach(b=>b.classList.toggle("on",+b.dataset.pl===i));
 try{window.GS&&GS.stop&&GS.stop()}catch(_){}try{const e=document.getElementById("emb");if(e){e.hidden=true;const f=document.getElementById("embF");if(f)f.src="about:blank"}}catch(_){}
 go(0);try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>lock=l).catch(()=>{})}catch(_){}}
function stop(){A.pause();cur=-1;document.querySelectorAll(".mpl button").forEach(b=>b.classList.remove("on"));try{lock&&lock.release()}catch(_){}fire()}
if("mediaSession" in navigator){try{const ms=navigator.mediaSession;ms.setActionHandler("play",()=>A.play());ms.setActionHandler("pause",()=>A.pause());ms.setActionHandler("nexttrack",()=>go(idx+1));ms.setActionHandler("previoustrack",()=>go(idx-1))}catch(_){}}
window.MoodonPlay={start,stop,toggle,next:()=>{if(cur>=0)go(idx+1)},prev:()=>{if(cur>=0)go(idx-1)},state,on:f=>LS.push(f)};
window.renderMoods=function(el){if(typeof el==="string")el=document.getElementById(el);if(!el)return;
 el.innerHTML='<div class="mpl">'+P.map((p,i)=>p.g?'':`<button data-pl="${i}" aria-label="${p.n} 쭉 틀기"><div class="cv"><span class="k">${p.k}</span>${(p.t.length<4?p.t.concat(p.t):p.t).slice(0,4).map(([id])=>`<img src="${C(id)}" alt="" loading="lazy">`).join("")}<div class="nm"><b>${p.n}</b><small>${p.s}</small></div></div><div class="go">누르면 바로 쭉<i>▶</i></div></button>`).join("")+'</div><p class="mpl-note">분위기 하나만 누르세요. 화면을 꺼도 다음 곡이 알아서 이어져요.</p>';
 el.querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>+b.dataset.pl===cur?stop():start(+b.dataset.pl))};
document.querySelectorAll("[data-moods]").forEach(e=>renderMoods(e));
})();
