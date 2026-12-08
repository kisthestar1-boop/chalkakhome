/* 찰칵홈 원장님 수정 모드 — 어떤 찰칵홈 사이트든 이 한 줄로 '직접 고치기'가 붙습니다.
   주소 끝에 ?edit 를 붙이면 수정 모드가 켜지고, 평소에는 저장된 수정 내용만 조용히 적용됩니다.
   시연판: 이 기기(localStorage)에 저장 · 실제 납품본: 원장님 구글 시트에 저장되어 모든 방문자에게 보임 */
(function(){
const KEY="ck_edit:"+location.pathname;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(_){return{}}};
const store=o=>{try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(_){return false}};
let O=load();
function path(el){const p=[];while(el&&el!==document.body&&el.nodeType===1){let i=1,s=el;while((s=s.previousElementSibling))if(s.tagName===el.tagName)i++;p.unshift(el.tagName.toLowerCase()+":"+i);el=el.parentElement}return p.join(">")}
function find(p){let el=document.body;for(const seg of p.split(">")){const[t,n]=seg.split(":");let k=0,hit=null;for(const c of el.children){if(c.tagName.toLowerCase()===t&&++k===+n){hit=c;break}}if(!hit)return null;el=hit}return el}
function apply(){for(const[p,v]of Object.entries(O)){const el=find(p);if(!el)continue;if(v.h!=null)el.innerHTML=v.h;if(v.src!=null){if(el.tagName==="IMG"){el.src=v.src;el.removeAttribute("srcset")}else el.style.backgroundImage=`url("${v.src}")`}}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply);else apply();
if(!/[?&]edit\b/.test(location.search))return;

const TXT="h1,h2,h3,h4,h5,h6,p,li,a,span,b,strong,em,small,td,th,dt,dd,label,figcaption,button,blockquote";
const isText=el=>el&&el.matches&&el.matches(TXT)&&el.textContent.trim()&&![...el.children].some(c=>!/^(B|STRONG|EM|I|BR|SPAN|SMALL|U|MARK)$/.test(c.tagName));
const css=document.createElement("style");css.textContent=`
.cke-bar{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483000;display:flex;gap:8px;align-items:center;background:#18202F;color:#fff;font:600 13px Pretendard,system-ui,sans-serif;padding:8px 10px 8px 16px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.25);max-width:calc(100vw - 24px);white-space:nowrap}
.cke-bar b{color:#FFD43B}.cke-bar button{border:0;border-radius:9px;padding:7px 11px;font:800 12.5px Pretendard,system-ui,sans-serif;cursor:pointer;background:#2B3447;color:#fff}.cke-bar .s{background:#3B5BDB}.cke-bar .msg{opacity:.85;font-weight:500}
.cke-h{outline:2px dashed #3B5BDB!important;outline-offset:2px;cursor:text!important}.cke-i{outline:3px dashed #12B886!important;outline-offset:-3px;cursor:pointer!important}
[contenteditable=true].cke-on{outline:2px solid #3B5BDB!important;background:rgba(59,91,219,.08)!important;border-radius:4px}
.cke-tip{position:fixed;z-index:2147483001;background:#3B5BDB;color:#fff;font:700 12px Pretendard,system-ui,sans-serif;padding:5px 9px;border-radius:8px;pointer-events:none;display:none}
.cke-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483001;background:#18202F;color:#fff;font:600 13.5px Pretendard,system-ui,sans-serif;padding:11px 18px;border-radius:12px;opacity:0;transition:opacity .5s;pointer-events:none}
@media(max-width:640px){.cke-bar .msg{display:none}}`;document.head.appendChild(css);
const bar=document.createElement("div");bar.className="cke-bar";bar.innerHTML=`<span class="msg">✏️ <b>원장님 수정 모드</b> · 글자·사진을 누르면 바로 고쳐져요</span><button data-x="undo">↶ 되돌리기</button><button data-x="reset">원래대로</button><button class="s" data-x="save">💾 저장</button><button data-x="exit">끝내기</button>`;document.body.appendChild(bar);
const tip=document.createElement("div");tip.className="cke-tip";document.body.appendChild(tip);
const toastEl=document.createElement("div");toastEl.className="cke-toast";document.body.appendChild(toastEl);
const toast=t=>{toastEl.textContent=t;toastEl.style.opacity=1;clearTimeout(toastEl._t);toastEl._t=setTimeout(()=>toastEl.style.opacity=0,1800)};
let dirty=false,hist=[];const snap=()=>{hist.push(JSON.stringify(O));if(hist.length>50)hist.shift()};
const bgOf=el=>{for(let e=el,i=0;e&&e!==document.body&&i<4;e=e.parentElement,i++){if(e.style&&/url\(/.test(e.style.backgroundImage))return e}return null};
let last=null;
document.addEventListener("mouseover",e=>{if(bar.contains(e.target))return;last&&last.classList.remove("cke-h","cke-i");const t=e.target;let el=null,kind="";
 if(t.tagName==="IMG"){el=t;kind="i"}else{const tx=t.closest(TXT);if(isText(tx)){el=tx;kind="h"}else{const b=bgOf(t);if(b){el=b;kind="i"}}}
 if(el&&!el.isContentEditable){el.classList.add(kind==="i"?"cke-i":"cke-h");last=el;tip.textContent=kind==="i"?"📷 눌러서 사진 바꾸기":"✏️ 눌러서 글자 고치기";tip.style.display="block"}else tip.style.display="none"},true);
document.addEventListener("mousemove",e=>{tip.style.left=Math.min(e.clientX+12,innerWidth-150)+"px";tip.style.top=(e.clientY+16)+"px"},true);
document.addEventListener("click",e=>{if(bar.contains(e.target)){const x=e.target.closest("[data-x]");if(!x)return;const a=x.dataset.x;
  if(a==="save"){document.activeElement&&document.activeElement.blur();store(O);dirty=false;toast(store(O)?"✅ 저장했어요":"저장하지 못했어요")}
  if(a==="undo"){if(hist.length){O=JSON.parse(hist.pop());store(O);location.reload()}else toast("되돌릴 게 없어요")}
  if(a==="reset"){if(confirm("이 페이지에서 고친 내용을 모두 원래대로 돌릴까요?")){O={};store(O);location.reload()}}
  if(a==="exit"){if(dirty&&!confirm("저장하지 않은 수정이 있어요. 그냥 끝낼까요?"))return;location.href=location.pathname+location.hash}
  return}
 const t=e.target;const a=t.closest("a");if(a)e.preventDefault();
 const img=t.tagName==="IMG"?t:null,bg=img?null:(isText(t.closest(TXT))?null:bgOf(t));
 if(img||bg){e.preventDefault();e.stopPropagation();const f=document.createElement("input");f.type="file";f.accept="image/*";f.onchange=()=>{const file=f.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const W=1600,k=Math.min(1,W/im.width),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);const u=c.toDataURL("image/jpeg",.82);snap();const el=img||bg;O[path(el)]={...(O[path(el)]||{}),src:u};apply();dirty=true;toast("📷 사진을 바꿨어요 · 💾 저장을 눌러 주세요")};im.src=r.result};r.readAsDataURL(file)};f.click();return}
 const tx=t.closest(TXT);if(isText(tx)&&!tx.isContentEditable){e.preventDefault();e.stopPropagation();snap();tx.contentEditable="true";tx.classList.add("cke-on");tx.focus();
  tx.addEventListener("input",()=>{O[path(tx)]={...(O[path(tx)]||{}),h:tx.innerHTML};dirty=true});
  tx.addEventListener("blur",()=>{tx.contentEditable="false";tx.classList.remove("cke-on")},{once:true});
  tx.addEventListener("keydown",k=>{if(k.key==="Enter"&&!/^(P|LI|TD|DD|BLOCKQUOTE)$/.test(tx.tagName)){k.preventDefault();tx.blur()}})}},true);
window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}});
})();
