#!/usr/bin/env python3
"""찰칵홈 블로그 빌더: blog/posts.json -> blog/<slug>/index.html, blog/index.html, sitemap.xml 갱신.
posts.json 항목: {slug,title,desc,date(YYYY-MM-DD),area,biz,img(img/ 안 파일명),body:[[h2,문단|[문단..]],..],faq:[[q,a],..]}
새 글은 posts.json 맨 끝에 추가하고 이 스크립트를 실행."""
import json, html, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(R, "blog")
posts = json.load(open(os.path.join(B, "posts.json"), encoding="utf-8"))
E = html.escape
CSS = """:root{--ink:#14202B;--mu:#5B6B78;--ln:#E1E7EC;--acc:#2156D9;--bg:#F6F8FB}*{box-sizing:border-box}body{margin:0;font-family:"Pretendard Variable",Pretendard,sans-serif;color:var(--ink);background:#fff;word-break:keep-all;line-height:1.8}a{color:var(--acc)}.w{max-width:760px;margin:0 auto;padding:0 20px}header{border-bottom:1px solid var(--ln)}header .w{max-width:1040px;display:flex;align-items:center;height:60px;gap:16px}.logo{font-weight:900;font-size:22px;color:var(--ink);text-decoration:none}.logo i{font-style:normal;color:var(--acc)}header .cta{margin-left:auto;background:var(--acc);color:#fff;text-decoration:none;font-weight:800;border-radius:10px;padding:9px 14px;font-size:14px}.meta{color:var(--mu);font-size:14px;margin:36px 0 6px}h1{font-size:clamp(26px,4vw,36px);line-height:1.3;margin:0 0 18px;letter-spacing:-.02em}.hero{width:100%;border-radius:14px;border:1px solid var(--ln);margin:6px 0 10px}h2{font-size:22px;margin:38px 0 8px}p{margin:0 0 14px;font-size:17px}.faq details{border-bottom:1px solid var(--ln);padding:12px 0}.faq summary{font-weight:800;cursor:pointer}.faq p{color:var(--mu);margin:8px 0 0;font-size:16px}.ctab{background:var(--ink);color:#fff;border-radius:16px;padding:26px;margin:44px 0}.ctab b{font-size:20px}.ctab p{color:#B9C6D3;font-size:15px;margin:6px 0 14px}.ctab a{display:inline-block;background:#FFD84D;color:var(--ink);font-weight:800;text-decoration:none;border-radius:10px;padding:11px 16px}.list{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin:24px 0 50px}.list a{border:1px solid var(--ln);border-radius:14px;overflow:hidden;text-decoration:none;color:var(--ink)}.list img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block}.list div{padding:12px 14px}.list b{font-size:15px;line-height:1.45;display:block}.list span{font-size:13px;color:var(--mu)}footer{padding:30px 0;color:var(--mu);font-size:13px;border-top:1px solid var(--ln)}"""
HEAD = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>@T@</title><meta name="description" content="@D@"><link rel="canonical" href="@U@"><link rel="icon" href="/favicon.ico"><meta property="og:title" content="@T@"><meta property="og:description" content="@D@"><meta property="og:image" content="@I@"><meta property="og:type" content="@TY@"><meta property="og:site_name" content="찰칵홈"><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">@LD@<style>' + CSS + '</style></head><body><header><div class="w"><a class="logo" href="/">찰칵<i>홈</i></a><a href="/blog/" style="color:var(--mu);text-decoration:none;font-weight:700">제작 이야기</a><a class="cta" href="/#contact">무료 시안 받기</a></div></header>'
FOOT = '<footer><div class="w">찰칵홈 · 김해·창원·부산 홈페이지 제작 · kisthestar1@gmail.com</div></footer></body></html>'
CTA = '<div class="ctab"><b>우리 가게도 이렇게 바뀔 수 있을까요?</b><p>가게 이름과 사진 3장만 보내 주시면 시안까지는 무료로 만들어 드려요.</p><a href="/#contact">무료 시안 받기 →</a></div>'
site = "https://chalkakhome.com"
def fill(t,d,u,i,ty,ld):
    return HEAD.replace('@TY@',ty).replace('@T@',t).replace('@D@',d).replace('@U@',u).replace('@I@',i).replace('@LD@',ld)
for p in posts:
    u = f"{site}/blog/{p['slug']}/"; img = f"{site}/img/{p['img']}"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "headline": p["title"], "description": p["desc"], "datePublished": p["date"], "image": img, "mainEntityOfPage": u, "author": {"@type": "Organization", "name": "찰칵홈"}, "publisher": {"@type": "Organization", "name": "찰칵홈", "logo": {"@type": "ImageObject", "url": site + "/favicon-512.png"}}}]}
    if p.get("faq"):
        ld["@graph"].append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]})
    body = ""
    for h, ps in p["body"]:
        body += f"<h2>{E(h)}</h2>" + "".join(f"<p>{E(x)}</p>" for x in (ps if isinstance(ps, list) else [ps]))
    faq = "" if not p.get("faq") else '<h2>자주 묻는 질문</h2><div class="faq">' + "".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q, a in p["faq"]) + "</div>"
    out = fill(t=E(p["title"] + " | 찰칵홈"), d=E(p["desc"]), u=u, i=img, ty="article", ld='<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>")
    out += f'<main class="w"><div class="meta">{p["date"].replace("-", ".")} · {E(p["area"])} · {E(p["biz"])}</div><h1>{E(p["title"])}</h1><img class="hero" src="/img/{p["img"]}" alt="{E(p["biz"])} 홈페이지 제작 예시"><p style="color:var(--mu);font-size:14px">▲ 찰칵홈이 만든 {E(p["biz"])} 홈페이지 예시</p>{body}{faq}{CTA}</main>' + FOOT
    os.makedirs(os.path.join(B, p["slug"]), exist_ok=True)
    open(os.path.join(B, p["slug"], "index.html"), "w", encoding="utf-8").write(out)
ps = sorted(posts, key=lambda x: x["date"], reverse=True)
cards = "".join(f'<a href="/blog/{p["slug"]}/"><img src="/img/{p["img"]}" alt="" loading="lazy"><div><b>{E(p["title"])}</b><span>{p["date"].replace("-", ".")} · {E(p["area"])}</span></div></a>' for p in ps)
idx = fill(t="홈페이지 제작 이야기 | 찰칵홈 — 김해·창원·부산", d="김해·창원·부산 가게와 학원 홈페이지를 어떻게 만들었는지, 업종별 제작 사례와 팁을 모았어요.", u=site + "/blog/", i=site + "/img/pf_ac.jpg", ty="website", ld="")
idx += f'<main class="w" style="max-width:1040px"><h1 style="margin-top:36px">홈페이지 제작 이야기</h1><p style="color:var(--mu)">김해·창원·부산 가게와 학원 홈페이지를 어떻게 만들었는지 하나씩 기록해요.</p><div class="list">{cards}</div>{CTA}</main>' + FOOT
open(os.path.join(B, "index.html"), "w", encoding="utf-8").write(idx)
sp = os.path.join(R, "sitemap.xml"); s = open(sp, encoding="utf-8").read()
s = re.sub(r"<url><loc>https://chalkakhome.com/blog/[^<]*</loc>.*?</url>\n?", "", s)
add = f"<url><loc>{site}/blog/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n" + "".join(f"<url><loc>{site}/blog/{p['slug']}/</loc><lastmod>{p['date']}</lastmod><priority>0.7</priority></url>\n" for p in ps)
s = s.replace("</urlset>", add + "</urlset>")
open(sp, "w", encoding="utf-8").write(s)
print("built", len(posts), "posts")
