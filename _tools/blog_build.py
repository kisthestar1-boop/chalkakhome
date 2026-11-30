#!/usr/bin/env python3
"""찰칵홈 블로그 빌더: blog/posts.json -> blog/<slug>/index.html, blog/index.html, sitemap.xml 갱신.
posts.json 항목: {slug,title,desc,date,area,biz,img,read(분),intro,blocks:[...],faq:[[q,a],..]}
blocks 종류 (하나의 dict = 하나의 블록):
  {"h":"소제목"}  {"p":"문단"}  {"img":"img/파일","cap":"설명","w":"m"(폰 화면이면)}
  {"two":["img/a","img/b"],"cap":"설명"}  {"tip":"초록 박스 한 줄 핵심"}
  {"ba":["아쉬운 예","좋은 예"]}  {"check":["항목",..],"title":"제목"}
  {"table":[["머리1","머리2"],["값","값"]..]}  {"note":"회색 작은 안내"}
새 글은 posts.json 맨 끝에 추가하고 이 스크립트를 실행."""
import json, html, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(R, "blog")
posts = json.load(open(os.path.join(B, "posts.json"), encoding="utf-8"))
E = html.escape
def md(s):  # **굵게** 와 ==하이라이트== 지원
    s = E(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return re.sub(r"==(.+?)==", r"<mark>\1</mark>", s)
CSS = """:root{--ink:#14202B;--mu:#5B6B78;--ln:#E1E7EC;--acc:#2156D9;--bg:#F6F8FB;--gr:#E9F8EF;--grd:#1B7F45}*{box-sizing:border-box}body{margin:0;font-family:"Pretendard Variable",Pretendard,sans-serif;color:var(--ink);background:#fff;word-break:keep-all;line-height:1.85}a{color:var(--acc)}.w{max-width:760px;margin:0 auto;padding:0 20px}header{border-bottom:1px solid var(--ln);position:sticky;top:0;background:rgba(255,255,255,.95);backdrop-filter:blur(6px);z-index:5}header .w{max-width:1040px;display:flex;align-items:center;height:60px;gap:16px}.logo{font-weight:900;font-size:22px;color:var(--ink);text-decoration:none}.logo i{font-style:normal;color:var(--acc)}header .cta{margin-left:auto;background:var(--acc);color:#fff;text-decoration:none;font-weight:800;border-radius:10px;padding:9px 14px;font-size:14px}.meta{color:var(--mu);font-size:14px;margin:40px 0 8px}h1{font-size:clamp(27px,4.2vw,38px);line-height:1.32;margin:0 0 18px;letter-spacing:-.02em}.intro{font-size:18px;color:#33424F;background:var(--bg);border-left:4px solid var(--acc);border-radius:0 12px 12px 0;padding:16px 20px;margin:18px 0 8px}h2{font-size:23px;margin:52px 0 12px;letter-spacing:-.01em;line-height:1.4}h2 .n{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--acc);color:#fff;font-size:15px;margin-right:8px;vertical-align:3px}p{margin:0 0 16px;font-size:17px}mark{background:#FFF1A8;padding:0 3px;border-radius:3px}figure{margin:22px 0 26px}figure img{width:100%;border-radius:14px;border:1px solid var(--ln);display:block;box-shadow:0 10px 30px rgba(20,32,43,.08)}figure.m img{max-width:330px;margin:0 auto}figure.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}figure.two figcaption{grid-column:1/-1}figcaption{font-size:14px;color:var(--mu);margin-top:8px;text-align:center}.tip{background:var(--gr);color:var(--grd);border-radius:12px;padding:14px 18px;font-weight:700;font-size:16.5px;margin:18px 0}.tip::before{content:"✔ "}.ba{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0}.ba div{border-radius:12px;padding:14px 16px;font-size:16px;line-height:1.6}.ba .x{background:#FFF1F0;border:1px solid #F6D2CF}.ba .o{background:#EEF4FF;border:1px solid #CFDCFA}.ba small{display:block;font-weight:800;font-size:13px;margin-bottom:4px}.ba .x small{color:#C0392B}.ba .o small{color:var(--acc)}.check{border:1px solid var(--ln);border-radius:14px;padding:18px 20px;margin:22px 0}.check b{display:block;margin-bottom:8px;font-size:17px}.check ul{list-style:none;margin:0;padding:0}.check li{padding:5px 0 5px 30px;position:relative;font-size:16px}.check li::before{content:"";position:absolute;left:0;top:9px;width:18px;height:18px;border:2px solid var(--acc);border-radius:5px}table{width:100%;border-collapse:collapse;margin:18px 0 24px;font-size:15px}th,td{border-bottom:1px solid var(--ln);padding:10px 8px;text-align:left;vertical-align:top}th{background:var(--bg);font-weight:800}.note{font-size:13.5px;color:var(--mu);background:var(--bg);border-radius:10px;padding:10px 14px;margin:16px 0}.faq details{border-bottom:1px solid var(--ln);padding:14px 0}.faq summary{font-weight:800;cursor:pointer;font-size:16.5px}.faq p{color:var(--mu);margin:8px 0 0;font-size:16px}.ctab{background:var(--ink);color:#fff;border-radius:16px;padding:28px;margin:48px 0}.ctab b{font-size:21px}.ctab p{color:#B9C6D3;font-size:15.5px;margin:6px 0 16px}.ctab a{display:inline-block;background:#FFD84D;color:var(--ink);font-weight:800;text-decoration:none;border-radius:10px;padding:12px 18px}.toc{border:1px solid var(--ln);border-radius:14px;padding:14px 20px;margin:20px 0;font-size:15.5px}.toc b{font-size:14px;color:var(--mu)}.toc ol{margin:6px 0 0;padding-left:20px}.toc a{color:var(--ink);text-decoration:none}.list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin:24px 0 50px}.list a{border:1px solid var(--ln);border-radius:14px;overflow:hidden;text-decoration:none;color:var(--ink)}.list img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;display:block}.list div{padding:12px 14px}.list b{font-size:15.5px;line-height:1.45;display:block}.list span{font-size:13px;color:var(--mu)}footer{padding:30px 0;color:var(--mu);font-size:13px;border-top:1px solid var(--ln)}@media(max-width:600px){.ba,figure.two{grid-template-columns:1fr}p{font-size:16.5px}}"""
HEAD = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>@T@</title><meta name="description" content="@D@"><link rel="canonical" href="@U@"><link rel="icon" href="/favicon.ico"><meta property="og:title" content="@T@"><meta property="og:description" content="@D@"><meta property="og:image" content="@I@"><meta property="og:type" content="@TY@"><meta property="og:site_name" content="찰칵홈"><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">@LD@<style>' + CSS + '</style></head><body><header><div class="w"><a class="logo" href="/">찰칵<i>홈</i></a><a href="/blog/" style="color:var(--mu);text-decoration:none;font-weight:700;font-size:15px">제작 이야기</a><a class="cta" href="/#contact">무료 시안 받기</a></div></header>'
FOOT = '<footer><div class="w">찰칵홈 · 김해·창원·부산 홈페이지 제작 · kisthestar1@gmail.com</div></footer></body></html>'
site = "https://chalkakhome.com"
def fill(t, d, u, i, ty, ld):
    return HEAD.replace("@TY@", ty).replace("@T@", t).replace("@D@", d).replace("@U@", u).replace("@I@", i).replace("@LD@", ld)
def cta(biz):
    return f'<div class="ctab"><b>우리 {E(biz)}도 이렇게 바뀔 수 있을까요?</b><p>이름과 사진 3장만 보내 주세요. 시안까지는 무료로, 3일 안에 휴대폰 화면으로 보내 드려요.</p><a href="/#contact">무료 시안 받기 →</a></div>'
def blocks(bl):
    out, n, toc = "", 0, []
    for b in bl:
        if "h" in b:
            n += 1; toc.append(b["h"]); out += f'<h2 id="s{n}"><span class="n">{n}</span>{md(b["h"])}</h2>'
        elif "p" in b: out += f"<p>{md(b['p'])}</p>"
        elif "img" in b: out += f'<figure class="{"m" if b.get("w")=="m" else ""}"><img src="/{b["img"]}" alt="{E(b.get("cap",""))}" loading="lazy"><figcaption>{md(b.get("cap",""))}</figcaption></figure>'
        elif "two" in b: out += '<figure class="two">' + "".join(f'<img src="/{x}" alt="" loading="lazy">' for x in b["two"]) + f'<figcaption>{md(b.get("cap",""))}</figcaption></figure>'
        elif "tip" in b: out += f'<div class="tip">{md(b["tip"])}</div>'
        elif "ba" in b: out += f'<div class="ba"><div class="x"><small>✕ 아쉬운 예</small>{md(b["ba"][0])}</div><div class="o"><small>○ 좋은 예</small>{md(b["ba"][1])}</div></div>'
        elif "check" in b: out += f'<div class="check"><b>{md(b.get("title","체크리스트"))}</b><ul>' + "".join(f"<li>{md(x)}</li>" for x in b["check"]) + "</ul></div>"
        elif "table" in b:
            t = b["table"]; out += "<table><tr>" + "".join(f"<th>{md(x)}</th>" for x in t[0]) + "</tr>" + "".join("<tr>" + "".join(f"<td>{md(x)}</td>" for x in r) + "</tr>" for r in t[1:]) + "</table>"
        elif "note" in b: out += f'<div class="note">{md(b["note"])}</div>'
    tocs = '<nav class="toc"><b>이 글의 순서</b><ol>' + "".join(f'<li><a href="#s{i+1}">{E(h)}</a></li>' for i, h in enumerate(toc)) + "</ol></nav>" if len(toc) > 2 else ""
    return tocs, out
for p in posts:
    u = f"{site}/blog/{p['slug']}/"; img = f"{site}/{p['img']}"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "headline": p["title"], "description": p["desc"], "datePublished": p["date"], "dateModified": p.get("updated", p["date"]), "image": img, "mainEntityOfPage": u, "author": {"@type": "Organization", "name": "찰칵홈"}, "publisher": {"@type": "Organization", "name": "찰칵홈", "logo": {"@type": "ImageObject", "url": site + "/favicon-512.png"}}}]}
    if p.get("faq"):
        ld["@graph"].append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]})
    toc, body = blocks(p["blocks"])
    faq = "" if not p.get("faq") else '<h2>자주 묻는 질문</h2><div class="faq">' + "".join(f"<details><summary>{E(q)}</summary><p>{md(a)}</p></details>" for q, a in p["faq"]) + "</div>"
    out = fill(E(p["title"] + " | 찰칵홈"), E(p["desc"]), u, img, "article", '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>")
    out += f'<main class="w"><div class="meta">{p["date"].replace("-", ".")} · {E(p["area"])} · {E(p["biz"])} · 읽는 데 {p.get("read",5)}분</div><h1>{E(p["title"])}</h1><div class="intro">{md(p["intro"])}</div>{toc}{body}{faq}{cta(p["biz"])}</main>' + FOOT
    os.makedirs(os.path.join(B, p["slug"]), exist_ok=True)
    open(os.path.join(B, p["slug"], "index.html"), "w", encoding="utf-8").write(out)
ps = sorted(posts, key=lambda x: x["date"], reverse=True)
cards = "".join(f'<a href="/blog/{p["slug"]}/"><img src="/{p["img"]}" alt="" loading="lazy"><div><b>{E(p["title"])}</b><span>{p["date"].replace("-", ".")} · {E(p["area"])} · {E(p["biz"])}</span></div></a>' for p in ps)
idx = fill("홈페이지 제작 이야기 | 찰칵홈 — 김해·창원·부산", "김해·창원·부산 가게·학원·업체 홈페이지를 어떻게 만드는지, 업종별 실제 제작 화면과 함께 정리했어요.", site + "/blog/", site + "/img/pf_ac.jpg", "website", "")
idx += f'<main class="w" style="max-width:1040px"><h1 style="margin-top:40px">홈페이지 제작 이야기</h1><p style="color:var(--mu)">김해·창원·부산 가게·학원·업체 홈페이지를 어떻게 만드는지, 실제 제작 화면과 함께 하나씩 정리해요.</p><div class="list">{cards}</div>{cta("가게")}</main>' + FOOT
open(os.path.join(B, "index.html"), "w", encoding="utf-8").write(idx)
sp = os.path.join(R, "sitemap.xml"); s = open(sp, encoding="utf-8").read()
s = re.sub(r"<url><loc>https://chalkakhome.com/blog/[^<]*</loc>.*?</url>\n?", "", s)
add = f"<url><loc>{site}/blog/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n" + "".join(f"<url><loc>{site}/blog/{p['slug']}/</loc><lastmod>{p.get('updated', p['date'])}</lastmod><priority>0.7</priority></url>\n" for p in ps)
s = s.replace("</urlset>", add + "</urlset>")
open(sp, "w", encoding="utf-8").write(s)
print("built", len(posts), "posts")
