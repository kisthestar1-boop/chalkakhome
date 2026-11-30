/* 무드온 무드 플레이리스트 — 한 번 틀어 두면 쭉 이어서 재생 */
(function(){
const C=id=>"https://cdn2.suno.ai/image_"+id+".jpeg";
const P=[
 {n:"햇살 드는 아침 카페",s:"문을 열고 첫 잔을 내리는 시간",k:"OPEN · 09:00",id:"63a4531e-e417-4a12-bd09-399f811fa439",c:["b2238684-e751-4304-86e8-d42d470bd17f","aee1d91b-f962-4236-9349-a10165d56e4d","92b86aea-03f6-4655-99ef-009a4690e9cd"]},
 {n:"오후 세 시의 카페",s:"라떼 거품처럼 부드러운 오후",k:"AFTERNOON · 15:00",id:"e79282c9-345b-446c-a57d-efcfff210f0e",c:["b533721b-20c4-4cd2-b6f3-57061318d273","75cd31d1-a1de-4bee-a509-844a7165383c","3811a5f4-5e70-4cf1-8f97-af2ff33daf67","d8f15426-5a50-4be1-91e9-1555f4d6024e"]},
 {n:"마음이 쉬어 가는 피아노",s:"창가에 앉아 오래 머물고 싶은 선율",k:"PIANO · ALL DAY",id:"811a124c-f00d-4ab1-9b9c-57b5a9b11b65",c:["1dc4443d-55b5-4681-96c8-be5997e2b94b","289bee88-1b11-4675-a5af-b41ba41b8639","e3245a28-43f7-4ea1-831d-4cfda360d0bf","4cde57d3-36cf-4023-af5b-b0664b9f7c55"]},
 {n:"촛불 켜진 저녁 재즈",s:"하루를 닫기 전, 조금 느린 대화",k:"EVENING · 19:00",id:"b28c2259-9f00-4f2a-9819-f8fd3c5e6680",c:["3e508b14-5f32-42ee-b760-1f2263e2bf30","acb82479-c25e-4c8d-9985-9d55e8708718","91cef160-6450-4e54-9a85-d3be3a5536f3","9eeb53b4-a4f0-49cf-b02a-f11d1647dc7f"]},
 {n:"무드온 카페 하루 종일",s:"오픈부터 마감까지, 고민 없이 한 번에",k:"ALL DAY · 10곡",id:"889f6769-f5a6-41c1-8aa4-1b63377aa42c",c:["b2238684-e751-4304-86e8-d42d470bd17f","aee1d91b-f962-4236-9349-a10165d56e4d","4f2f50d6-9300-43fc-a454-bf9d29fc76d3","b533721b-20c4-4cd2-b6f3-57061318d273"]}
];
window.MOODON_PLAYLISTS=P;window.MOODON_COVER=C;
const css=`.mpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
.mpl a{display:block;text-decoration:none;color:inherit;border-radius:20px;overflow:hidden;background:#15120f;box-shadow:0 10px 30px rgba(0,0,0,.18);transition:transform .5s ease}
.mpl a:hover{transform:translateY(-3px)}
.mpl .cv{position:relative;aspect-ratio:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.mpl .cv img{width:100%;height:100%;object-fit:cover;display:block}
.mpl .cv img:only-child{grid-column:1/3;grid-row:1/3}
.mpl .cv:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.72))}
.mpl .k{position:absolute;left:14px;top:12px;z-index:1;font-size:.66rem;letter-spacing:.14em;color:#fff;background:rgba(0,0,0,.35);backdrop-filter:blur(6px);padding:4px 9px;border-radius:99px}
.mpl .nm{position:absolute;left:14px;right:14px;bottom:12px;z-index:1;color:#fff}
.mpl .nm b{display:block;font-size:1.05rem;letter-spacing:-.02em;font-family:'Gowun Batang',Pretendard,serif}
.mpl .nm small{display:block;opacity:.85;font-size:.78rem;margin-top:3px}
.mpl .go{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;color:#f5efe6;font-size:.84rem;font-weight:700}
.mpl .go i{font-style:normal;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#FFC25C,#FF7A3D);color:#1b0f02}
.mpl-note{font-size:.8rem;opacity:.7;margin-top:10px}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.renderMoods=function(el){if(typeof el==="string")el=document.getElementById(el);if(!el)return;
 el.innerHTML='<div class="mpl">'+P.map(p=>`<a href="https://suno.com/playlist/${p.id}" target="_blank" rel="noopener"><div class="cv"><span class="k">${p.k}</span>${(p.c.length<4?p.c.concat(p.c):p.c).slice(0,4).map(i=>`<img src="${C(i)}" alt="" loading="lazy">`).join("")}<div class="nm"><b>${p.n}</b><small>${p.s}</small></div></div><div class="go">쭉 틀어 두기<i>▶</i></div></a>`).join("")+'</div><p class="mpl-note">누르면 플레이리스트가 열려요. ▶ 한 번이면 다음 곡이 알아서 이어집니다.</p>'};
document.querySelectorAll("[data-moods]").forEach(e=>renderMoods(e));
})();
