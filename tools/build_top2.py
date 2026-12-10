"""Render the direction doc, both GDDs and the sign-off into demos/top2.html."""
import markdown, pathlib, re, html
root = pathlib.Path(__file__).resolve().parent.parent
docs = root / "docs"
parts = [("direction", "The direction", "13_direction.md"),
         ("signoff", "Sign-off", "16_round6_signoff.md"),
         ("gauntlet", "Gauntlet GDD", "11_GDD_gauntlet.md"),
         ("drop-duel", "Drop Duel GDD", "12_GDD_dropduel.md")]
md = markdown.Markdown(extensions=["tables", "fenced_code", "sane_lists"])
sections = []
for sid, label, fn in parts:
    f = docs / fn
    if not f.exists():
        continue
    md.reset()
    body = md.convert(f.read_text())
    body = re.sub(r"<table>", '<div class="scroll"><table>', body).replace("</table>", "</table></div>")
    body = re.sub(r"<h1>", f'<h1 id="{sid}-top">', body, count=1)
    if sid != "direction":  # long docs: one collapsible block per H2 so phones are not a 40k px scroll
        chunks = re.split(r"(?=<h2)", body)
        out = [chunks[0]]
        for c in chunks[1:]:
            m = re.match(r"(<h2[^>]*>.*?</h2>)(.*)", c, re.S)
            out.append(f'<details class="sec"><summary>{m.group(1)}</summary>{m.group(2)}</details>')
        body = "".join(out)
    sections.append((sid, label, body))
nav = "".join(f'<a href="#{sid}">{html.escape(l)}</a>' for sid, l, _ in sections) + '<button type="button" id="xall">Expand all</button>'
secs = "".join(f'<section class="band doc" id="{sid}"><div class="wrap">{b}</div></section>' for sid, _, b in sections)
page = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Top two: Gauntlet and Drop Duel</title>
<meta name="claude:search" content="Full game design documents for two mobile games chosen as the most likely to go viral: Gauntlet, an async build-and-raid trap runner, and Drop Duel, a real-time split-screen sabotage race. Covers mechanics, trap and item stat tables, progression, economy, pricing, revenue and LTV models, retention targets, live-ops plans, reviewer sign-off and the studio direction.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;800;900&display=swap" rel="stylesheet">
<style>
/* VOICE a greenlight dossier: plain, exact, honest about odds.
   IDEA the studio's design bible, bound in the same cocoa covers as the arcade hub.
   PICTURE the direction band up top; long tables below in calm panels.
   COLOUR cocoa ground band, sand paper, tomato for Gauntlet, orange for Drop Duel, gold accents.
   TYPE Lilita One headings, Nunito body. LAYOUT sticky section links, one readable column, tables scroll on phones. */
:root{{color-scheme:light dark;--bg:light-dark(#f6ead8,#21150f);--panel:light-dark(#fffaf1,#2e1f17);--ink:light-dark(#2b1b17,#f6ead8);--soft:light-dark(#6d5547,#c9b3a3);--line:light-dark(#e6d3bb,#4a3528);--gold:#ffcf3f}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Nunito,system-ui,sans-serif;overflow-x:clip}}
.band{{padding:clamp(24px,4vw,52px) max(5vw,16px)}}.wrap{{max-width:1000px;margin:0 auto}}
h1,h2,h3{{font-family:"Lilita One",system-ui,sans-serif;font-weight:400;line-height:1.1;text-wrap:balance}}
h1{{font-size:clamp(30px,4.5vw,46px);margin:0 0 12px}}h2{{font-size:28px;margin:36px 0 10px}}h3{{font-size:21px;margin:24px 0 8px}}
p,li{{max-width:75ch}}
.top{{background:#2b1b17;color:#f6ead8}}.top a.back{{color:var(--gold);font-weight:900}}
nav{{display:flex;gap:8px;flex-wrap:wrap;padding:10px max(5vw,16px);background:var(--panel);border-bottom:2px solid var(--line)}}
details.sec{{border-top:1px solid var(--line)}}details.sec>summary{{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 0}}details.sec>summary::-webkit-details-marker{{display:none}}
details.sec>summary::before{{content:"+";flex:none;width:28px;height:28px;border-radius:50%;background:var(--bg);display:grid;place-items:center;font-weight:900;color:#e8453c}}details.sec[open]>summary::before{{content:"\2212"}}details.sec>summary h2{{margin:0}}
nav button{{flex:none;font:900 15px Nunito,system-ui,sans-serif;color:#2b1b17;background:var(--gold);border:0;padding:11px 14px;min-height:44px;border-radius:22px;cursor:pointer}}
@media print{{details.sec>*{{display:block}}}}
nav a{{flex:none;font-weight:900;color:var(--ink);text-decoration:none;padding:11px 14px;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center;border-radius:22px;background:var(--bg)}}
.top a.back{{display:inline-block;padding:10px 0;min-height:44px}}
nav a:focus-visible,nav a:hover{{outline:2px solid #e8453c}}
@media(min-width:900px){{nav{{position:sticky;top:0;z-index:2}}}}
html{{scroll-padding-top:64px}}
.doc:nth-child(even){{background:var(--panel)}}
.doc#gauntlet h1{{color:#e8453c}}.doc#drop-duel h1{{color:#ff6a2b}}
.scroll{{overflow-x:auto;margin:10px 0 18px}}
table{{border-collapse:collapse;width:100%;font-size:14.5px}}th,td{{text-align:left;padding:7px 9px;border-bottom:1px solid var(--line);vertical-align:top}}
th{{font-size:12.5px;color:var(--soft);font-weight:900;white-space:nowrap}}
td{{min-width:7ch}}
code{{overflow-wrap:anywhere;background:var(--bg);padding:1px 5px;border-radius:5px;font-size:14px}}
pre{{overflow-x:auto;background:var(--bg);padding:12px;border-radius:10px}}pre code{{background:none}}
strong{{font-weight:900}}
@media(max-width:600px){{table{{font-size:13px;min-width:600px}}td{{min-width:0}}}}
@supports not (color:light-dark(#000,#fff)){{:root{{--bg:#f6ead8;--panel:#fffaf1;--ink:#2b1b17;--soft:#6d5547;--line:#e6d3bb}}}}
</style></head><body>
<header class="band top"><div class="wrap"><p><a class="back" href="index.html">&larr; Play the games</a> · <a class="back" href="pitch.html">Pitch overview</a></p>
<h1>Top two: Gauntlet leads, Drop Duel opens the door</h1>
<p>Picked independently by the investor and player reviewers, expanded into full design documents and revised after their review. All numbers are design values or labelled estimates. Nothing has been measured with players yet.</p></div></header>
<nav aria-label="Sections">{nav}</nav>
{secs}
<script>
const all=[...document.querySelectorAll('details.sec')],b=document.getElementById('xall');
b.onclick=()=>{{const open=all.some(d=>!d.open);all.forEach(d=>d.open=open);b.textContent=open?'Collapse all':'Expand all'}};
function reveal(){{const id=location.hash.slice(1);if(!id)return;const el=document.getElementById(id);if(!el)return;let d=el.closest('details');while(d){{d.open=true;d=d.parentElement.closest('details')}}el.scrollIntoView()}}
addEventListener('hashchange',reveal);reveal();addEventListener('beforeprint',()=>all.forEach(d=>d.open=true));
</script>
</body></html>"""
(root / "demos" / "top2.html").write_text(page)
print("wrote", len(page), "bytes,", len(sections), "sections")
