/* 찰칵홈 '작은 아임웹' — 디자인은 고정, 내용(C)만 바뀌는 학원 홈페이지 템플릿.
   실제 납품본: load/save 가 사장님 구글 시트(Apps Script)와 연결됨. 시연판: 이 기기 localStorage. */
const SITE=(()=>{
const IMG="../../ex/saebom/img/";
const STOCK=[IMG+"class.jpg",IMG+"hero.jpg",IMG+"consult.jpg",IMG+"room.jpg"];
const THEMES={navy:{n:"신뢰감 남색",a:"#2747A8",b:"#EEF2FF",c:"#16234D"},green:{n:"차분한 초록",a:"#1F8A5B",b:"#E9F7EF",c:"#123D2A"},coral:{n:"밝은 코랄",a:"#E8603C",b:"#FFF1EC",c:"#4A1F12"},purple:{n:"부드러운 보라",a:"#6D4ACF",b:"#F2EEFF",c:"#2A1C55"}};
const def=()=>({name:"새봄 수학교실",slogan:"개념부터 단단하게, 스스로 푸는 힘을 키웁니다",intro:"초등 고학년부터 중등까지, 한 반 8명 이하 소수 정예로 수업합니다.\n매 수업 끝에 오늘 배운 개념을 직접 설명해 보는 시간을 갖습니다.\n학부모님께는 매주 학습 리포트를 보내 드립니다.",theme:"navy",noticeOn:true,notice:"📢 12월 겨울방학 특강 모집 중 · 선착순 마감",eventOn:true,eventTitle:"🎁 겨울방학 무료 레벨 테스트",eventText:"지금 실력을 정확히 진단하고, 방학 동안 메울 부분을 상담해 드려요.",eventUntil:"12월 31일까지",hero:STOCK[0],myPhotos:[],
 classes:[{t:"초등 심화 수학",who:"초등 5~6학년",time:"월·수·금 오후 4시",price:"월 18만 원"},{t:"중등 내신 대비",who:"중학교 1~3학년",time:"화·목 오후 6시",price:"월 24만 원"},{t:"방학 특강 · 선행",who:"예비 중1",time:"평일 오전 10시",price:""}],
 reviews:[{t:"아이가 수학 시간이 재밌다고 처음 말했어요. 매주 오는 리포트 덕분에 어디가 약한지 저도 알게 됐습니다.",who:"5학년 학부모"},{t:"모르는 걸 끝까지 설명해 주셔서 시험 전에 불안하지 않았어요.",who:"중2 학생"}],
 phone:"055-123-4567",kakao:"",addr:"경남 김해시 장유로 ○○ 2층",hours:"평일 오후 2시 ~ 10시\n토요일 오전 10시 ~ 오후 2시"});
const KEY="ck_edit_site_v2";
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.name)return Object.assign(def(),x)}catch(_){}return def()}
function save(c){try{localStorage.setItem(KEY,JSON.stringify(c))}catch(_){}}
const e=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const br=s=>e(s).replace(/\n/g,"<br>");
function html(c,inFrame){const T=THEMES[c.theme]||THEMES.navy;const tel=(c.phone||"").replace(/[^0-9]/g,"");
return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(c.name)}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
<style>:root{--a:${T.a};--b:${T.b};--c:${T.c}}*{box-sizing:border-box}body{margin:0;font-family:Pretendard,system-ui,sans-serif;color:#1d2433;line-height:1.65;word-break:keep-all}a{color:inherit}
.nt{background:var(--c);color:#fff;text-align:center;font-size:.86rem;padding:9px 14px;font-weight:700}
nav{display:flex;align-items:center;gap:20px;padding:16px 5vw;position:sticky;top:0;background:rgba(255,255,255,.94);backdrop-filter:blur(8px);z-index:5;border-bottom:1px solid #eef0f4}nav b{font-size:1.25rem;color:var(--c);letter-spacing:-.02em}nav .m{margin-left:auto;display:flex;gap:18px;font-size:.9rem;color:#5b6478}nav .m a{text-decoration:none}
.hero{position:relative;min-height:62vh;display:flex;align-items:flex-end;color:#fff;background:#333 center/cover}.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.62))}
.hero .in{position:relative;z-index:1;padding:0 5vw 9vh;max-width:900px}.hero h1{font-size:clamp(2rem,5vw,3.3rem);line-height:1.2;margin:0 0 12px;letter-spacing:-.03em}.hero p{font-size:clamp(1rem,2vw,1.2rem);margin:0 0 22px;opacity:.95}
.cta{display:inline-block;background:var(--a);color:#fff;text-decoration:none;padding:13px 22px;border-radius:12px;font-weight:800}.cta.w{background:#fff;color:var(--c);margin-left:8px}
sec,section{display:block;padding:64px 5vw}h2{font-size:1.6rem;margin:0 0 8px;letter-spacing:-.02em;color:var(--c)}.lead{color:#5b6478;margin:0 0 26px}
.ev{margin:-40px 5vw 0;position:relative;z-index:2;background:var(--b);border:1px solid rgba(0,0,0,.05);border-radius:18px;padding:22px 24px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;box-shadow:0 10px 30px rgba(20,30,60,.08)}.ev b{font-size:1.15rem;color:var(--c)}.ev p{margin:2px 0 0;color:#4b5468}.ev small{margin-left:auto;background:var(--a);color:#fff;border-radius:999px;padding:6px 12px;font-weight:800}
.intro{font-size:1.08rem;color:#3b4456;max-width:760px}
.cls{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}.cl{border:1px solid #eceff4;border-radius:16px;padding:20px;background:#fff}.cl b{font-size:1.1rem;color:var(--c)}.cl p{margin:6px 0 12px;color:#5b6478;font-size:.92rem}.cl .pr{font-weight:900;color:var(--a);font-size:1.05rem}
.rv{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}.r{background:var(--b);border-radius:16px;padding:20px}.r p{margin:0 0 10px;font-size:.98rem}.r small{color:#5b6478;font-weight:700}
.ct{display:grid;grid-template-columns:1fr 1fr;gap:18px}.box{border:1px solid #eceff4;border-radius:16px;padding:20px}.box b{display:block;color:var(--c);margin-bottom:6px}
footer{padding:26px 5vw;color:#8a92a6;font-size:.8rem;border-top:1px solid #eef0f4}
.bar{position:fixed;left:0;right:0;bottom:0;display:none;gap:8px;padding:10px;background:#fff;border-top:1px solid #eef0f4}.bar a{flex:1;text-align:center}
@media(max-width:700px){nav .m{display:none}.ct{grid-template-columns:1fr}.bar{display:flex}footer{padding-bottom:80px}.cta.w{margin:8px 0 0}}</style></head><body>
${c.noticeOn&&c.notice?`<div class="nt" data-edit="notice:notice">${e(c.notice)}</div>`:""}
<nav><b data-edit="basic:name">${e(c.name)}</b><div class="m"><a href="#about">소개</a><a href="#class">수업</a><a href="#review">후기</a><a href="#contact">오시는 길</a></div></nav>
<header class="hero" data-edit="photo:" style="background-image:url('${e(c.hero)}')"><div class="in"><h1 data-edit="basic:slogan">${e(c.slogan)}</h1><p>${e(c.name)} · ${e((c.addr||"").split(" ").slice(0,3).join(" "))}</p>${tel?`<a class="cta" href="tel:${tel}">📞 상담 전화</a>`:""}<a class="cta w" href="#class">수업 보기</a></div></header>
${c.eventOn&&c.eventTitle?`<div class="ev" data-edit="notice:eventTitle"><div><b>${e(c.eventTitle)}</b><p>${e(c.eventText)}</p></div>${c.eventUntil?`<small>${e(c.eventUntil)}</small>`:""}</div>`:""}
<section id="about"><h2>학원 소개</h2><p class="intro" data-edit="basic:intro">${br(c.intro)}</p></section>
<section id="class" style="background:#fafbfd"><h2>수업 안내</h2><p class="lead">아이에게 맞는 반을 상담으로 함께 정해요</p><div class="cls">${(c.classes||[]).filter(x=>x.t).map((x,i)=>`<div class="cl" data-edit="class:${i}"><b>${e(x.t)}</b><p>${e(x.who)}${x.time?" · "+e(x.time):""}</p><div class="pr">${x.price?e(x.price):"상담 후 안내"}</div></div>`).join("")}</div></section>
${(c.reviews||[]).some(r=>r.t)?`<section id="review"><h2>학부모·학생 후기</h2><p class="lead">직접 보내 주신 이야기예요</p><div class="rv">${c.reviews.filter(r=>r.t).map((r,i)=>`<div class="r" data-edit="review:${i}"><p>“${e(r.t)}”</p><small>— ${e(r.who)}</small></div>`).join("")}</div></section>`:""}
<section id="contact" style="background:#fafbfd"><h2>오시는 길 · 상담</h2><div class="ct"><div class="box" data-edit="contact:addr"><b>📍 주소</b>${e(c.addr)}<br><br><b>🕒 운영 시간</b>${br(c.hours)}</div><div class="box" data-edit="contact:phone"><b>📞 상담</b>${e(c.phone)}${c.kakao?`<br><br><b>💬 카카오톡</b><a href="${e(c.kakao)}" target="_blank">채널로 문의하기</a>`:""}<br><br>${tel?`<a class="cta" href="tel:${tel}">지금 전화하기</a>`:""}</div></div></section>
<footer>© ${e(c.name)} · 홈페이지 제작 찰칵홈</footer>
<div class="bar">${tel?`<a class="cta" href="tel:${tel}">📞 전화 상담</a>`:""}<a class="cta w" href="#class" style="margin:0;border:1px solid #e3e7ef">수업 보기</a></div>
${inFrame?`<style>[data-edit]{cursor:pointer;outline:2px dashed transparent;outline-offset:3px;transition:outline-color .25s}[data-edit]:hover{outline-color:#3B5BDB}[data-edit].hl{outline:3px solid #FFD43B;outline-offset:4px}.edtip{position:fixed;z-index:99;background:#3B5BDB;color:#fff;font:700 12px Pretendard,sans-serif;padding:5px 9px;border-radius:8px;pointer-events:none;display:none}</style><div class="edtip" id="edtip">✏️ 눌러서 고치기</div><script>const tip=document.getElementById('edtip');document.addEventListener('mousemove',e=>{const t=e.target.closest('[data-edit]');tip.style.display=t?'block':'none';if(t){tip.style.left=Math.min(e.clientX+12,innerWidth-120)+'px';tip.style.top=(e.clientY+14)+'px'}});window.addEventListener('message',ev=>{const m=ev.data&&ev.data.focus;if(!m)return;let el=document.querySelector('[data-edit="'+m+'"]')||document.querySelector('[data-edit^="'+m.split(':')[0]+':"]');if(!el){window.scrollTo({top:0,behavior:ev.data.instant?'auto':'smooth'});return}el.scrollIntoView({block:'center',behavior:ev.data.instant?'auto':'smooth'});document.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));el.classList.add('hl')});document.addEventListener('click',e=>{const t=e.target.closest('[data-edit]');if(t){e.preventDefault();parent.postMessage({edit:t.dataset.edit},'*');return}const a=e.target.closest('a');if(a&&a.getAttribute('href')&&a.getAttribute('href').startsWith('#')){e.preventDefault();const x=document.querySelector(a.getAttribute('href'));x&&x.scrollIntoView({behavior:'smooth'})}})<\/script>`:""}</body></html>`}
return{load,save,def,html,STOCK,THEMES};})();
