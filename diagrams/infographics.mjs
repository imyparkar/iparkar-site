// Pathway infographics for iparkar.com (Dec 2026, v2 "designer" set).
//   node diagrams/infographics.mjs        → diagrams/out/<name>.html (one designed page per pathway)
//   python3 diagrams/render-infographics.py → assets/pathways/<name>.png (2x), .webp (site) and .pdf (vector, print)
// Credential colours come from site-config.js `certColors`. Icons: Tabler Icons (MIT, diagrams/icons/).
// Fonts: Inter + Source Serif 4 (the renderer machine needs both installed). Requirements are summarised
// from site-config.js and build.mjs; update the text here when those change and re-run both steps.
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname;
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root + 'site-config.js', 'utf8'), ctx);
const CC = ctx.window.SITE.certColors;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- colour helpers ----------
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (h, t, p) => { const a = rgb(h), b = rgb(t); return hex(a.map((v, i) => v + (b[i] - v) * p)); };
const dark = (h, p) => mix(h, '#000000', p), light = (h, p) => mix(h, '#ffffff', p);
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const tone = id => { const c = CC[id].hex; return lum(c) > 0.35 ? dark(c, 0.5) : lum(c) > 0.18 ? dark(c, 0.25) : c; }; // readable text tone
const vars = id => { const c = CC[id].hex; return `--c:${c};--c-ink:${CC[id].ink};--c-tone:${tone(id)};--c-soft:${light(c, 0.86)};--c-wash:${light(c, 0.93)};--c-hi:${light(c, 0.28)};--c-lo:${dark(c, 0.22)};`; };

// ---------- icons ----------
const icon = (name, size = 28, sw = 1.7) => fs.readFileSync(root + `diagrams/icons/${name}.svg`, 'utf8')
  .replace(/<svg[\s\S]*?>/, `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`);
const LOGO = `<svg viewBox="0 0 100 100" width="34" height="34"><rect width="100" height="100" rx="18" fill="#02093a"/><circle cx="26" cy="27" r="7" fill="#ffb110"/><rect x="19.5" y="40" width="13" height="38" rx="2" fill="#fff"/><rect x="41" y="22" width="13" height="56" rx="2" fill="#fff"/><path d="M47 28.5 H59 C68 28.5 74 34.5 74 42.5 C74 50.5 68 56.5 59 56.5 H47" fill="none" stroke="#fff" stroke-width="13"/></svg>`;

// ---------- components ----------
// Credential badge: a faceted shield with gradient, inner ring, code and ribbon tails.
const badge = (id, code, name, size = 'lg') => `<div class="badge badge--${size}" style="${vars(id)}">
  <svg class="badge__shape" viewBox="0 0 200 230" aria-hidden="true"><defs>
    <linearGradient id="g-${id}-${size}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light(CC[id].hex, 0.22)}"/><stop offset="0.55" stop-color="${CC[id].hex}"/><stop offset="1" stop-color="${dark(CC[id].hex, 0.28)}"/></linearGradient>
    <linearGradient id="s-${id}-${size}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="M60 178 L44 226 L72 212 L86 230 L98 186 Z" fill="${dark(CC[id].hex, 0.35)}"/><path d="M140 178 L156 226 L128 212 L114 230 L102 186 Z" fill="${dark(CC[id].hex, 0.35)}"/>
    <path d="M100 6 L184 36 V104 C184 150 148 182 100 200 C52 182 16 150 16 104 V36 Z" fill="${CC[id].hex}"/>
    <path d="M100 22 L170 47 V104 C170 141 141 167 100 183 C59 167 30 141 30 104 V47 Z" fill="none" stroke="${CC[id].ink}" stroke-opacity=".28" stroke-width="2.5"/>
  </svg>
  <div class="badge__text"><span class="badge__code" style="color:${CC[id].ink};font-size:${Math.min(size === 'lg' ? 38 : 22, Math.floor((size === 'lg' ? 118 : 70) / (code.length * 0.62)))}px">${esc(code)}</span></div>
  <p class="badge__name">${esc(name)}</p></div>`;
const pill = (id, text = CC[id].label) => `<span class="cpill" style="${vars(id)}">${esc(text)}</span>`;

// step: medallion with icon + number on the track, then text.
const step = (s, i) => `<div class="step">
  <div class="step__medal"><span class="step__icon">${icon(s.icon, 30)}</span><span class="step__num">${i + 1}</span></div>
  <p class="step__kicker">${esc(s.kicker)}</p><h4 class="step__title">${esc(s.title)}</h4><p class="step__text">${s.text}</p>${s.chip ? `<span class="step__chip">${icon(s.chipIcon || 'clock-hour-4', 15, 2)}${esc(s.chip)}</span>` : ''}</div>`;
const stackStep = (s, i) => `<div class="step step--stack">
  <div class="step__medal"><span class="step__icon">${icon(s.icon, 30)}</span><span class="step__num">${i + 1}</span></div>
  <p class="step__kicker">${esc(s.kicker)}</p>${s.options.map((o, k) => `${k ? '<p class="step__or">or</p>' : ''}<div class="step__option"><h4 class="step__title">${esc(o.title)}</h4><p class="step__text">${o.text}</p></div>`).join('')}</div>`;

// lane: one credential route = awarding body + steps on a track + badge.
const lane = l => `<section class="lane" id="lane-${l.id}" style="${vars(l.cert)}">
  <header class="lane__head"><span class="lane__body">${esc(l.body)}</span><h3 class="lane__title">${esc(l.title)}</h3>${l.meta ? `<span class="lane__meta">${icon(l.metaIcon || 'info-circle', 16, 2)}${esc(l.meta)}</span>` : ''}</header>
  <div class="lane__flow" style="grid-template-columns:repeat(${l.steps.length},minmax(0,1fr)) ${l.outcome ? '250px 190px' : '250px'}">
    <div class="lane__track" aria-hidden="true" style="right:${l.outcome ? 360 : 150}px"></div>
    ${l.steps.map((s, i) => s.options ? stackStep(s, i) : step(s, i)).join('')}
    <div class="lane__badge" id="badge-${l.id}">${badge(l.cert, l.code, l.name)}</div>
    ${l.outcome ? `<div class="outcome"><span class="outcome__icon">${icon(l.outcome.icon, 26)}</span><p class="outcome__kicker">Next</p><h4>${esc(l.outcome.title)}</h4><p>${esc(l.outcome.text)}</p></div>` : ''}
  </div></section>`;

const notes = list => `<div class="notes">${list.map(n => `<div class="note"><span class="note__icon"${n.cert ? ` style="${vars(n.cert)}"` : ''}>${icon(n.icon, 22)}</span><div><h5>${esc(n.title)}</h5><p>${n.text}</p></div></div>`).join('')}</div>`;

// Page shell. `links` are curved connectors drawn after layout: [fromSelector, toSelector, label, opts].
function page({ name, eyebrow, title, mark, markCert, lead, stats, body, source, links = [], width = 1600 }) {
  const titleHtml = esc(title).replace(esc(mark), `<span class="mark" style="${vars(markCert)}">${esc(mark)}</span>`);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS(width)}</style></head><body>
<main class="sheet" id="sheet">
  <div class="glow glow--a" style="background:${CC[markCert].hex}"></div><div class="glow glow--b" style="background:${CC[(stats.glow || markCert)].hex}"></div>
  <header class="hero"><div class="hero__text"><p class="eyebrow">${LOGO}<span>iParkar Learning</span><i></i><span class="eyebrow__muted">${esc(eyebrow)}</span></p>
    <h1>${titleHtml}</h1><p class="lead">${esc(lead)}</p></div>
    <ul class="stats">${stats.items.map(([n, t]) => `<li><strong>${esc(n)}</strong><span>${esc(t)}</span></li>`).join('')}</ul></header>
  ${body}
  <footer class="foot"><div class="foot__brand">${LOGO}<span><b>iParkar</b> Learning™</span><em>iparkar.com</em></div><p>${esc(source)}</p></footer>
  <svg class="links" id="links" aria-hidden="true"></svg>
</main>
<script>
const links = ${JSON.stringify(links)};
function draw(){const sheet=document.getElementById('sheet').getBoundingClientRect(),svg=document.getElementById('links');svg.setAttribute('width',sheet.width);svg.setAttribute('height',sheet.height);
let s='<defs><marker id="ah" viewBox="0 0 16 16" refX="13" refY="8" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M2 2.5 L14 8 L2 13.5 L5 8 Z" fill="#02093a" stroke="#02093a" stroke-width="1.2" stroke-linejoin="round"/></marker></defs>';
for(const [a,b,label,o={}] of links){const A=document.querySelector(a).getBoundingClientRect(),B=document.querySelector(b).getBoundingClientRect();
 const ax=A.left+A.width*(o.ax??.5)-sheet.left, ay=(o.aside==='top'?A.top:A.bottom)-sheet.top+(o.ady??0), bx=B.left+B.width*(o.bx??.5)-sheet.left;
 const by=(o.bside==='bottom'?B.bottom+3:B.top-3)-sheet.top+(o.bdy??0), dir=by>ay?1:-1, my=o.my!==undefined?ay+o.my*dir:(ay+by)/2, r=Math.min(18,Math.abs(bx-ax)/2,Math.abs(my-ay));
 let d;
 if(Math.abs(bx-ax)<1){d='M'+ax+','+ay+' V'+by;}
 else{const sx=bx>ax?1:-1;d='M'+ax+','+ay+' V'+(my-r*dir)+' Q'+ax+','+my+' '+(ax+r*sx)+','+my+' H'+(bx-r*sx)+' Q'+bx+','+my+' '+bx+','+(my+r*dir)+' V'+by;}
 s+='<circle cx="'+ax+'" cy="'+ay+'" r="4.5" fill="#fff" stroke="#02093a" stroke-width="2.2"/>';
 s+='<path d="'+d+'" fill="none" stroke="#02093a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+' marker-end="url(#ah)"/>';
 if(label){const mx=(o.lxAbs??((ax+bx)/2))+(o.lx??0), lyy=my+(o.ly??0), w=label.length*7.1+32;s+='<g><rect x="'+(mx-w/2)+'" y="'+(lyy-15)+'" width="'+w+'" height="30" rx="15" fill="#02093a"/><text x="'+mx+'" y="'+(lyy+5)+'" fill="#fff" font-family="Inter" font-size="13" font-weight="600" text-anchor="middle">'+label+'</text></g>';}}
svg.innerHTML=s;} document.fonts.ready.then(draw);
</script></body></html>`;
}

const CSS = width => `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fbfaf7}
body{font-family:Inter,system-ui,sans-serif;color:#0b1026;-webkit-font-smoothing:antialiased;font-feature-settings:"ss01","cv11"}
.sheet{position:relative;width:${width}px;padding:64px 72px 40px;overflow:hidden;
 background:radial-gradient(circle at 1px 1px,#e6e2d8 1.1px,transparent 1.3px) 0 0/24px 24px,linear-gradient(180deg,#fdfcf9 0%,#f6f3ec 100%)}
.glow{position:absolute;width:760px;height:760px;border-radius:50%;filter:blur(140px);opacity:.20;pointer-events:none}
.glow--a{top:-380px;right:-200px}.glow--b{bottom:-420px;left:-260px;opacity:.13}
.links{position:absolute;inset:0;pointer-events:none;z-index:5;overflow:visible}
/* hero */
.hero{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:flex-end;gap:48px;margin-bottom:44px}
.eyebrow{display:flex;align-items:center;gap:12px;margin-bottom:26px;font-size:15px;font-weight:700;letter-spacing:.2px;color:#02093a}
.eyebrow i{width:5px;height:5px;border-radius:50%;background:#c9c4b8}
.eyebrow__muted{font-weight:500;color:#6d6860;letter-spacing:1.6px;text-transform:uppercase;font-size:12.5px}
h1{font-family:"Source Serif 4",Georgia,serif;font-weight:600;font-size:68px;line-height:1.02;letter-spacing:-2px;color:#0b1026;max-width:1100px}
.mark{position:relative;white-space:nowrap;z-index:0}
.mark::after{content:"";position:absolute;left:-6px;right:-8px;bottom:6px;height:24px;background:var(--c);opacity:.55;border-radius:6px;z-index:-1;transform:skew(-8deg) rotate(-1deg)}
.lead{margin-top:18px;max-width:820px;font-size:20.5px;line-height:1.5;color:#55514b}
.stats{display:flex;gap:14px;list-style:none}
.stats li{min-width:138px;padding:18px 20px;border-radius:20px;background:rgba(255,255,255,.75);backdrop-filter:blur(6px);border:1px solid rgba(11,16,38,.07);box-shadow:0 18px 40px -28px rgba(2,9,58,.45)}
.stats strong{display:block;font-family:"Source Serif 4",serif;font-size:40px;font-weight:600;line-height:1;letter-spacing:-1px;color:#02093a}
.stats span{display:block;margin-top:8px;font-size:13px;font-weight:600;color:#6d6860;line-height:1.3}
/* lane */
.lane{position:relative;z-index:1;margin-top:26px;padding:30px 34px 34px;border-radius:30px;background:#fff;
 border:1px solid rgba(11,16,38,.06);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 34px 70px -42px rgba(2,9,58,.38),0 8px 22px -16px rgba(2,9,58,.14)}
.lane::before{content:"";position:absolute;left:0;top:28px;bottom:28px;width:6px;border-radius:0 6px 6px 0;background:linear-gradient(180deg,var(--c-hi),var(--c),var(--c-lo))}
.lane__head{display:flex;align-items:center;gap:14px;margin-bottom:26px}
.lane__body{padding:6px 12px;border-radius:9px;background:#02093a;color:#fff;font-size:12.5px;font-weight:800;letter-spacing:1.4px}
.lane__title{font-size:23px;font-weight:700;letter-spacing:-.4px}
.lane__meta{margin-left:auto;display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:var(--c-wash);color:var(--c-tone);font-size:13.5px;font-weight:600}
.lane__flow{position:relative;display:grid;gap:22px;align-items:start}
.lane__track{position:absolute;left:36px;right:160px;top:35px;height:4px;border-radius:4px;
 background:linear-gradient(90deg,#e5e1d8 0%,var(--c-hi) 55%,var(--c) 100%)}
.lane__track::after{content:"";position:absolute;right:-6px;top:-5px;border:7px solid transparent;border-left:11px solid var(--c);}
/* step */
.step{position:relative;padding-right:6px}
.step__medal{position:relative;width:74px;height:74px;margin-bottom:18px;border-radius:50%;display:grid;place-items:center;background:#fff;
 box-shadow:0 0 0 7px #fff,0 0 0 9px var(--c-soft),0 14px 26px -12px rgba(2,9,58,.35)}
.step__icon{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:linear-gradient(145deg,var(--c-wash),var(--c-soft));color:var(--c-tone)}
.step__num{position:absolute;top:-6px;right:-8px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#02093a;color:#fff;font-size:13px;font-weight:800;box-shadow:0 0 0 3px #fff}
.step__kicker{font-size:11.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:var(--c-tone)}
.step__title{margin-top:6px;font-size:19.5px;line-height:1.2;font-weight:700;letter-spacing:-.3px}
.step__text{margin-top:7px;font-size:14.5px;line-height:1.5;color:#55514b}
.step__chip{display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:6px 11px;border-radius:999px;background:#f3f1ec;font-size:12.5px;font-weight:600;color:#3d3a35}
.step__option{padding:12px 14px;border-radius:14px;background:#f7f5f0;border:1px solid #ece8df}
.step--stack .step__kicker{margin-bottom:8px}
.step__or{margin:6px 0;font-size:11px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#a29d93;text-align:center}
.step--stack .step__title{margin-top:0;font-size:17px}
.step--stack .step__text{margin-top:3px;font-size:13.5px}
/* badge */
.lane__badge{display:flex;justify-content:center;margin-top:-8px}
.badge{position:relative;display:flex;flex-direction:column;align-items:center;}
.badge--lg .badge__shape{width:150px;height:172px}
.badge__text{position:absolute;top:0;left:0;right:0;height:150px;display:grid;place-items:center}
.badge--lg .badge__text{height:150px}
.badge__code{font-size:38px;font-weight:800;letter-spacing:-1px;line-height:1;text-shadow:0 1px 0 rgba(0,0,0,.08)}
.badge__name{margin-top:6px;max-width:220px;text-align:center;font-size:14.5px;font-weight:700;line-height:1.3;color:#0b1026}
.badge--sm .badge__shape{width:92px;height:106px}.badge--sm .badge__text{height:92px}.badge--sm .badge__code{font-size:22px}.badge--sm .badge__name{font-size:12.5px;max-width:150px}
/* outcome */
.outcome{align-self:center;padding:18px;border-radius:20px;border:2px dashed #d7d2c7;background:#faf8f4}
.outcome__icon{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:#fff;color:#02093a;box-shadow:0 8px 16px -10px rgba(2,9,58,.4)}
.outcome__kicker{margin-top:12px;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#8a857b}
.outcome h4{margin-top:4px;font-size:17px;font-weight:700}
.outcome p:last-child{margin-top:4px;font-size:13.5px;color:#55514b;line-height:1.45}
/* notes */
.notes{position:relative;z-index:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-flow:column;gap:18px;margin-top:26px}
.note{display:flex;gap:16px;align-items:flex-start;padding:22px 24px;border-radius:22px;background:rgba(255,255,255,.7);border:1px solid rgba(11,16,38,.07)}
.note__icon{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#02093a;color:#fff}
.note__icon[style]{background:linear-gradient(145deg,var(--c-hi),var(--c-lo));color:var(--c-ink)}
.note h5{font-size:16.5px;font-weight:700;letter-spacing:-.2px}
.note p{margin-top:4px;font-size:14.5px;line-height:1.5;color:#55514b}
.cpill{white-space:nowrap;display:inline-flex;align-items:center;gap:8px;padding:9px 16px 9px 12px;border-radius:999px;font-size:15px;font-weight:800;letter-spacing:-.1px;color:var(--c-ink);
 background:linear-gradient(135deg,var(--c-hi),var(--c) 55%,var(--c-lo));box-shadow:0 10px 18px -12px var(--c-lo),inset 0 1px 0 rgba(255,255,255,.35)}
.cpill::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c-ink);opacity:.55}
/* footer */
.foot{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:44px;padding-top:22px;border-top:1px solid #e6e2d8}
.foot__brand{display:flex;align-items:center;gap:12px;font-size:17px;color:#55514b}
.foot__brand b{color:#0b1026}.foot__brand em{font-style:normal;color:#8a857b;margin-left:8px;font-size:15px}
.foot p{font-size:13px;color:#8a857b;text-align:right}
`;

// ---------- overview, staircase, decision extras ----------
const extraCSS = `
.routes{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:84px}
.question{position:relative;z-index:2;margin:0 auto;width:640px;display:flex;align-items:center;gap:20px;padding:24px 30px;border-radius:26px;background:#02093a;color:#fff;box-shadow:0 30px 60px -30px rgba(2,9,58,.7)}
.question__icon{display:grid;place-items:center;width:62px;height:62px;border-radius:18px;background:#ffb110;color:#02093a}
.question h2{font-family:"Source Serif 4",serif;font-size:32px;font-weight:600;letter-spacing:-.6px}
.question p{margin-top:4px;font-size:15px;color:#c9cbe0}
.route{border-radius:30px;background:#fff;border:1px solid rgba(11,16,38,.06);box-shadow:0 34px 70px -42px rgba(2,9,58,.38);overflow:hidden}
.route__head{position:relative;padding:28px 32px;color:#fff;background:linear-gradient(135deg,#0d1a5c,#02093a)}
.route--b .route__head{background:linear-gradient(135deg,#ffc94d,#ffb110 55%,#e09400);color:#02093a}
.route__head .k{font-size:12px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;opacity:.8}
.route__head h3{margin-top:8px;font-family:"Source Serif 4",serif;font-size:32px;font-weight:600;letter-spacing:-.6px}
.route__head p{margin-top:6px;font-size:15px;opacity:.85}
.route__head .ic{position:absolute;right:28px;top:26px;width:58px;height:58px;border-radius:18px;display:grid;place-items:center;background:rgba(255,255,255,.14)}
.route--b .route__head .ic{background:rgba(2,9,58,.1)}
.area{display:grid;grid-template-columns:230px 1fr;align-items:center;gap:18px;padding:18px 32px;border-top:1px solid #efece5}
.area:first-of-type{border-top:0}
.area__name{display:flex;align-items:center;gap:12px;font-size:17px;font-weight:700}
.area__name span{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#f3f1ec;color:#02093a}
.chain{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.chain .arr{color:#02093a;opacity:.55;display:grid;place-items:center}
.chain .or{font-size:12px;font-weight:700;color:#a29d93;text-transform:uppercase;letter-spacing:1px}
/* staircase */
.stairs{position:relative;z-index:1;display:grid;grid-template-columns:1.05fr 1.25fr 1fr 1fr 1fr;align-items:end;gap:16px;margin-top:40px;padding:0 4px}
.stair{position:relative;display:flex;flex-direction:column;border-radius:26px 26px 18px 18px;background:#fff;border:1px solid rgba(11,16,38,.06);box-shadow:0 34px 70px -42px rgba(2,9,58,.4);overflow:visible}
.stair__top{height:10px;border-radius:26px 26px 0 0;background:linear-gradient(90deg,var(--c-hi),var(--c),var(--c-lo))}
.stair__body{flex:1;display:flex;flex-direction:column;gap:12px;padding:22px 22px 24px}
.stair__k{font-size:11.5px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#8a857b}
.stair h4{font-family:"Source Serif 4",serif;font-size:27px;font-weight:600;letter-spacing:-.5px;line-height:1.1}
.stair p{font-size:14.5px;line-height:1.5;color:#55514b}
.stair .pills{display:flex;flex-direction:column;align-items:flex-start;gap:9px}
.stair .badge{margin:4px auto 0}
.riser{position:absolute;left:-30px;top:44px;z-index:3;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#02093a;color:#fff;box-shadow:0 0 0 5px #fbfaf7}
.req{display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border-radius:12px;background:var(--c-wash);color:var(--c-tone);font-size:13px;font-weight:700;line-height:1.3}
.ground{position:relative;z-index:1;height:14px;margin:0 4px;border-radius:0 0 14px 14px;background:linear-gradient(180deg,#e8e4da,#f3f0e9)}
.sidebar{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:28px}
.mini{display:flex;align-items:center;gap:14px;padding:22px 26px;border-radius:22px;background:#fff;border:1px solid rgba(11,16,38,.06);box-shadow:0 20px 40px -30px rgba(2,9,58,.35)}
.mini h5{font-size:16.5px;font-weight:700}.mini p{margin-top:3px;font-size:14px;color:#55514b;line-height:1.45}
.mini .chain{margin-left:auto;flex-wrap:nowrap}
/* PMP merge */
.loop{display:flex;align-items:center;gap:14px;margin-top:18px;padding:14px 16px;border-radius:18px;background:var(--c-wash);color:var(--c-tone)}
.loop b{display:block;font-size:15px;color:#0b1026}.loop span{font-size:13px;color:#55514b}
`;

// ---------- the seven pages ----------
const P = {};
const SRC = 'Requirements summarised from the awarding bodies’ published rules · checked Dec 2026 · always confirm before you apply';

P.safety = page({ name: 'safety', eyebrow: 'Pathway guide · Safety', title: 'Routes to ASP, CSP and CFPS', mark: 'ASP, CSP', markCert: 'asp', stats: { glow: 'cfps', items: [['3', 'credentials on this map'], ['2', 'awarding bodies: BCSP, NFPA']] },
  lead: 'Every step from your degree to the credential, and how the Associate Safety Professional leads on to the Certified Safety Professional.',
  body: lane({ id: 'asp', cert: 'asp', body: 'BCSP', title: 'Associate Safety Professional', meta: 'Renew yearly · recertify every 5 years', metaIcon: 'refresh', code: 'ASP', name: 'Associate Safety Professional', steps: [
      { icon: 'school', kicker: 'Education', title: 'A qualifying degree', text: 'Bachelor’s in any field, or an associate degree in safety, health or environment.' },
      { icon: 'briefcase', kicker: 'Experience', title: '1 year in SH&E', text: 'At least half of it preventive, professional-level safety work.', chip: '12 months' },
      { icon: 'device-laptop', kicker: 'Apply', title: 'BCSP My Profile', text: 'Submit the application and fee; once approved you have a year to pass.' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the ASP exam', text: 'Computer-based at a Pearson VUE centre, results on submission.' }] })
    + lane({ id: 'csp', cert: 'csp', body: 'BCSP', title: 'Certified Safety Professional', meta: 'Renew yearly · recertify every 5 years', metaIcon: 'refresh', code: 'CSP', name: 'Certified Safety Professional', steps: [
      { icon: 'license', kicker: 'Qualified credential', title: 'ASP or equivalent', text: 'Also GSP, TSP, CIH, CMIOSH/CFIOSH, NEBOSH Diploma and others on BCSP’s list.', chip: 'ASP from the route above', chipIcon: 'arrow-guide' },
      { icon: 'school', kicker: 'Education', title: 'Bachelor’s degree', text: 'At least a bachelor’s; degrees from outside the US are evaluated for equivalency.' },
      { icon: 'briefcase', kicker: 'Experience', title: '4 years in SH&E', text: 'Half of it preventive, professional-level work with breadth and depth.', chip: '48 months' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the CSP exam', text: 'One year from approval to pass; retakes six weeks apart.' }] })
    + lane({ id: 'cfps', cert: 'cfps', body: 'NFPA', title: 'Certified Fire Protection Specialist', code: 'CFPS', name: 'Certified Fire Protection Specialist', meta: 'Open-book exam', metaIcon: 'book-2', steps: [
      { icon: 'flame', kicker: 'Eligibility', title: 'Education + experience', text: 'Fire-protection routes set out in NFPA’s CFPS Candidate Handbook.' },
      { icon: 'building-bank', kicker: 'Apply', title: 'NFPA online portal', text: 'Application steps, fees and exam rules are in the handbook.' },
      { icon: 'books', kicker: 'Prepare', title: 'Fire Protection Handbook®', text: 'The CFPS body of knowledge; bring an original printed copy to the exam.' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the CFPS exam', text: 'An open-book exam on fire prevention, protection systems and loss control.' }] }),
  source: SRC });

P['industrial-hygiene'] = page({ name: 'industrial-hygiene', eyebrow: 'Pathway guide · Industrial hygiene', title: 'Two routes into occupational hygiene', mark: 'occupational hygiene', markCert: 'cih', stats: { glow: 'certoh', items: [['2', 'credentials on this map'], ['4 yrs', 'IH experience for CIH']] },
  lead: 'The BGC Certified Industrial Hygienist and the BOHS International Certificate in Occupational Hygiene, step by step.',
  body: lane({ id: 'cih', cert: 'cih', body: 'BGC', title: 'Certified Industrial Hygienist', meta: 'Spring and fall exam windows', metaIcon: 'calendar-time', code: 'CIH', name: 'Certified Industrial Hygienist', steps: [
      { icon: 'flask', kicker: 'Education', title: 'A science degree', text: 'Bachelor’s or higher with 60 semester hours of science, maths or engineering.' },
      { icon: 'books', kicker: 'Coursework', title: 'Industrial hygiene', text: '180 academic or 240 CE contact hours, plus at least 2 hours of ethics.' },
      { icon: 'briefcase', kicker: 'Experience', title: '4 years in IH', text: 'Professional level, and in active practice when you apply.', chip: '48 months' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the CIH exam', text: '180 questions in two 2.5-hour sections, on-screen calculator.' }] })
    + lane({ id: 'icertoh', cert: 'certoh', body: 'BOHS', title: 'International Certificate in Occupational Hygiene', code: 'ICertOH', name: 'International Certificate in Occupational Hygiene', outcome: { icon: 'users-group', title: 'Licentiate', text: 'Join the Faculty of Occupational Hygiene.' }, steps: [
      { icon: 'school', kicker: 'Learning', title: 'BOHS modules', text: 'The appropriate BOHS occupational hygiene modules, or an accredited degree.' },
      { icon: 'briefcase', kicker: 'Experience', title: '3 years', text: 'Relevant professional occupational hygiene experience.', chip: '36 months' },
      { icon: 'writing', kicker: 'Assessment', title: 'Portfolio + discussion', text: 'A Personal Learning Portfolio, then a professional discussion.' }] })
    + notes([{ icon: 'bulb', title: 'Shorter route with an accredited degree', text: 'An ABET-accredited industrial hygiene degree can reduce the CIH experience requirement by up to one year.' },
      { icon: 'shield-check', cert: 'csp', title: 'CIH also opens the CSP', text: 'The CIH is on BCSP’s list of qualified credentials for the Certified Safety Professional.' }]),
  source: SRC });

P.environmental = page({ name: 'environmental', eyebrow: 'Pathway guide · Environmental', title: 'Becoming a Qualified Environmental Professional', mark: 'Qualified', markCert: 'qep', stats: { glow: 'epi', items: [['2', 'ways in'], ['7 yrs', 'to upgrade EPI to QEP']] },
  lead: 'Go straight to the QEP with experience, or start as a student with the EPI designation and upgrade later.',
  body: lane({ id: 'qep', cert: 'qep', body: 'BGC', title: 'Route 1 · Straight to QEP', meta: 'For experienced professionals', metaIcon: 'briefcase', code: 'QEP', name: 'Qualified Environmental Professional', steps: [
      { icon: 'school', kicker: 'Education + experience', options: [{ title: 'Science degree + 5 years', text: 'Environmental, science, engineering or maths.' }, { title: 'Any bachelor’s + 8 years', text: 'Professional environmental work.' }] },
      { icon: 'users', kicker: 'References', title: 'Three professionals', text: 'Environmental supervisors, co-workers or clients complete a questionnaire.' },
      { icon: 'clipboard-check', kicker: 'Exams', title: 'Pass GES + QEP', text: 'The General Environmental Science exam, then the QEP exam.' }] })
    + lane({ id: 'epi', cert: 'epi', body: 'BGC', title: 'Route 2 · Start with EPI', code: 'EPI', name: 'Environmental Professional In-training', steps: [
      { icon: 'school', kicker: 'Education', title: 'Final year or graduate', text: 'Environmental, physical, earth or natural science, engineering or maths.' },
      { icon: 'users', kicker: 'References', title: 'Three academic', text: 'Professors or course instructors who know your work.' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the GES exam', text: 'Passing awards the EPI designation.' }] })
    + notes([{ icon: 'stairs-up', cert: 'qep', title: 'EPI → QEP within seven years', text: 'Gain five years of professional environmental experience and pass the QEP exam. No GES retake.' },
      { icon: 'info-circle', title: 'EPI is a designation', text: 'EPI is an interim step towards QEP, not a certification in its own right.' }]),
  links: [['#badge-epi .badge__shape', '#badge-qep .badge__name', 'Upgrade within 7 years', { aside: 'top', bside: 'bottom', ax: .5, bx: .5, ady: 8, bdy: 10, lx: -100, dash: '6 6' }]],
  source: SRC });

P.training = page({ name: 'training', eyebrow: 'Pathway guide · Training', title: 'Your route to the CIT', mark: 'CIT', markCert: 'cit', stats: { glow: 'cit', items: [['135 h', 'of SH&E training work'], ['0', 'minimum education']] },
  lead: 'The BCSP Certified Instructional Trainer, for people who design, develop and deliver safety, health and environmental training.',
  body: lane({ id: 'cit', cert: 'cit', body: 'BCSP', title: 'Certified Instructional Trainer', meta: 'Renew yearly · recertify every 5 years', metaIcon: 'refresh', code: 'CIT', name: 'Certified Instructional Trainer', steps: [
      { icon: 'school', kicker: 'Education', title: 'No minimum', text: 'BCSP lists no minimum education requirement for the CIT.' },
      { icon: 'presentation', kicker: 'Experience', title: '135 hours', text: 'Teaching, training or training development in any SH&E specialty.', chip: 'Delivery or design' },
      { icon: 'device-laptop', kicker: 'Apply', title: 'BCSP My Profile', text: 'Application and fee; once approved, one year to pass.' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the CIT exam', text: 'Computer-based at Pearson VUE, with results on submission.' }] })
    + notes([{ icon: 'chalkboard', cert: 'cit', title: 'Who it suits', text: 'Safety trainers, and managers, supervisors and technicians who run SH&E training as part of their role.' },
      { icon: 'refresh', title: 'Keep it active', text: 'Annual renewal fee plus recertification points every five years.' }]),
  source: SRC });

P['project-management'] = page({ name: 'project-management', eyebrow: 'Pathway guide · Project management', title: 'Two ways to qualify for the PMP®', mark: 'PMP®', markCert: 'pmp', stats: { glow: 'pmp', items: [['35 h', 'PM education'], ['180', 'exam questions']] },
  lead: 'Your education sets how much project leadership you need. Both routes lead to the same PMI exam and the same credential.',
  body: lane({ id: 'pmp', cert: 'pmp', body: 'PMI', title: 'Project Management Professional', meta: '60 PDUs every 3 years', metaIcon: 'refresh', code: 'PMP', name: 'Project Management Professional', steps: [
      { icon: 'briefcase', kicker: 'Leading projects · past 8 years', options: [{ title: '36 months', text: 'with a four-year degree' }, { title: '60 months', text: 'with a high school diploma or associate degree' }] },
      { icon: 'certificate', kicker: 'Education', title: '35 hours', text: 'Project management training, or an active CAPM® certification.' },
      { icon: 'device-laptop', kicker: 'Apply', title: 'PMI.org', text: 'List each project you led and your training; pay once approved.' },
      { icon: 'clipboard-check', kicker: 'Exam', title: 'Pass the PMP exam', text: '180 questions on People, Process and Business Environment.', chip: 'Up to 3 attempts in a year', chipIcon: 'refresh' }] })
    + notes([{ icon: 'hierarchy-2', cert: 'pmp', title: 'Predictive, agile and hybrid', text: 'The exam covers all three delivery approaches across its three domains.' },
      { icon: 'refresh', title: 'Keep it active', text: 'Earn 60 professional development units (PDUs) in each three-year cycle and renew with PMI.' }]),
  source: 'Summarised from the PMI PMP Certification Handbook · checked Dec 2026 · PMP® and CAPM® are registered marks of PMI' });

{ // certificate courses staircase
  const st = (id, n, k, title, text, inner, h, req) => `<div class="stair" style="${vars(id)};min-height:${h}px"><span class="riser">${n}</span><div class="stair__top"></div><div class="stair__body"><p class="stair__k">${k}</p><h4>${title}</h4>${text ? `<p>${text}</p>` : ''}${inner}${req ? `<span class="req">${icon('stairs-up', 15, 2.2)}${req}</span>` : ''}</div></div>`;
  const body = `<div class="stairs">
    ${st('igc', 1, 'Stage 1 · Starting out', 'Level 3 certificate', 'A first recognised qualification for supervisors and new practitioners.', `<div class="pills">${pill('igc', 'NEBOSH IGC')}${pill('iosh-certificate', 'IOSH Level 3')}</div>`, 330, '')}
    ${st('nebosh-diploma', 2, 'Stage 2 · Advancing', 'Level 6 diploma', 'Degree-level study for practitioners who lead safety or environmental management.', `<div class="pills">${pill('nebosh-diploma', 'NEBOSH Diploma')}${pill('iosh-diploma', 'IOSH Level 6')}${pill('nebosh-env-diploma', 'NEBOSH Env Diploma')}</div>`, 430, 'Level 3 recommended first')}
    ${st('certiosh', 3, 'Stage 3 · Membership', 'CertIOSH', '', badge('certiosh', 'Cert', 'Certified member', 'sm'), 520, 'Level 6 + 2 years + CPD')}
    ${st('cmiosh', 4, 'Stage 4 · Chartered', 'CMIOSH', '', badge('cmiosh', 'CM', 'Chartered member', 'sm'), 600, 'PDA or experiential route')}
    ${st('cfiosh', 5, 'Stage 5 · Fellowship', 'CFIOSH', '', badge('cfiosh', 'CF', 'Chartered Fellow', 'sm'), 680, '5 years as CMIOSH')}
  </div><div class="ground"></div>
  <div class="sidebar">
    <div class="mini"><span class="note__icon" style="${vars('certoh')}">${icon('microscope', 22)}</span><div><h5>Occupational hygiene route</h5><p>BOHS modules + 3 years’ experience lead to the ICertOH.</p></div><div class="chain">${pill('bohs', 'BOHS modules')}<span class="arr"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>${pill('certoh', 'ICertOH')}</div></div>
    <div class="mini"><span class="note__icon" style="${vars('csp')}">${icon('shield-check', 22)}</span><div><h5>Also counts towards the CSP</h5><p>The NEBOSH Diploma and CMIOSH/CFIOSH are BCSP qualified credentials (with a bachelor’s and 4 years’ experience).</p></div></div>
  </div>`;
  P['certificate-courses'] = page({ name: 'certificate-courses', eyebrow: 'Pathway guide · Certificate courses', title: 'From first certificate to Chartered Fellow', mark: 'Chartered Fellow', markCert: 'cfiosh', stats: { glow: 'igc', items: [['5', 'stages'], ['3', 'IOSH membership grades']] },
    lead: 'Taught qualifications build your knowledge; professional membership recognises your experience. Here is how they stack up.', body, source: 'Summarised from NEBOSH, IOSH, BOHS and BCSP information · checked Dec 2026 · always confirm before you enrol' });
}

{ // overview
  const area = (ic, name, chain) => `<div class="area"><p class="area__name"><span>${icon(ic, 22)}</span>${name}</p><div class="chain">${chain}</div></div>`;
  const ar = `<span class="arr"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>`;
  const body = `<div class="question" id="q"><span class="question__icon">${icon('compass', 34, 1.9)}</span><div><h2>What do you need to show?</h2><p>Start with your goal, not with the course someone is selling.</p></div></div>
  <div class="routes">
    <div class="route" id="ra"><div class="route__head"><p class="k">Route A</p><h3>Proven competence</h3><p>Professional certification: degree, experience and an exam, kept current with CPD.</p><span class="ic">${icon('rosette-discount-check', 30)}</span></div>
      ${area('shield-check', 'Safety', `${pill('asp')}${ar}${pill('csp')}<span class="or">and</span>${pill('cfps')}`)}
      ${area('microscope', 'Industrial hygiene', `${pill('cih')}<span class="or">or</span>${pill('certoh')}`)}
      ${area('leaf', 'Environmental', `${pill('epi', 'EPI')}${ar}${pill('qep')}`)}
      ${area('presentation', 'Training', pill('cit'))}
      ${area('hierarchy-2', 'Project management', pill('pmp'))}
    </div>
    <div class="route route--b" id="rb"><div class="route__head"><p class="k">Route B</p><h3>New knowledge and skills</h3><p>Certificate or diploma course: study a syllabus and pass its assessments.</p><span class="ic">${icon('books', 30)}</span></div>
      ${area('school', 'Level 3', `${pill('igc', 'NEBOSH IGC')}<span class="or">or</span>${pill('iosh-certificate', 'IOSH Level 3')}`)}
      ${area('certificate', 'Level 6', `${pill('nebosh-diploma', 'NEBOSH Diploma')}${pill('iosh-diploma', 'IOSH Level 6')}${pill('nebosh-env-diploma', 'NEBOSH Env Diploma')}`)}
      ${area('stairs-up', 'IOSH membership', `${pill('certiosh')}${ar}${pill('cmiosh')}${ar}${pill('cfiosh')}`)}
      ${area('microscope', 'Occupational hygiene', `${pill('bohs', 'BOHS modules')}${ar}${pill('certoh')}`)}
    </div>
  </div>`;
  P.overview = page({ name: 'overview', eyebrow: 'Pathway guide · Overview', title: 'Find your HSE pathway', mark: 'HSE pathway', markCert: 'asp', stats: { glow: 'pmp', items: [['8', 'certifications'], ['10', 'courses and grades']] },
    lead: 'Professional certifications and certificate courses on one map. Each credential keeps its own colour across iparkar.com.',
    body, links: [['#q', '#ra .route__head', '', { ax: .3, bx: .5 }], ['#q', '#rb .route__head', '', { ax: .7, bx: .5 }]],
    source: 'iParkar Learning is independent of the awarding bodies shown · checked Dec 2026 · always confirm current requirements' });
}

// ---------- iParkar design system layer (tokens from styles.css) ----------
const DS = `
:root{--midnight:#02093a;--marigold:#ffb110;--action-blue:#0075de;--paper:#f6f5f4;--ink:#000;--graphite:#615d59;--hair:rgba(0,0,0,.08);--sky-tint:#e6f3fe;--r-card:12px;--r-btn:8px}
html,body{background:var(--paper)}
body{color:var(--ink)}
.sheet{background:var(--paper)}
.glow{display:none}
h1{font-family:Inter,sans-serif;font-weight:600;font-size:64px;line-height:1.08;letter-spacing:-2.2px;color:var(--ink)}
.mark{display:inline-block;padding:.06em .32em .12em;border-radius:9999px;background:var(--c);color:var(--c-ink);line-height:1;white-space:nowrap}
.mark::after{display:none}
.lead{font-family:"Source Serif 4",Georgia,serif;font-size:21px;line-height:1.55;color:var(--graphite)}
.eyebrow{font-size:15px;color:var(--ink)}
.eyebrow__muted{letter-spacing:0;text-transform:none;font-size:15px;font-weight:500;color:var(--graphite)}
.stats li{background:#fff;border:1px solid var(--hair);border-radius:var(--r-card);box-shadow:none;backdrop-filter:none}
.stats strong{font-family:Inter,sans-serif;font-weight:700;font-size:36px;letter-spacing:-1.2px;color:var(--midnight)}
.stats span{color:var(--graphite);font-weight:500}
.lane,.route,.stair,.mini,.note{border-radius:var(--r-card);border:1px solid var(--hair);background:#fff;box-shadow:0 .7px 1.5px rgba(0,0,0,.015),0 3px 9px rgba(0,0,0,.03)}
.lane{padding:30px 32px 32px;border-top:6px solid var(--c)}
.lane::before{display:none}
.lane__body{border-radius:9999px;padding:5px 12px;font-size:12px;font-weight:600;letter-spacing:.12px;background:var(--midnight)}
.lane__title{font-size:22px;font-weight:700;letter-spacing:-.242px}
.lane__meta{border-radius:9999px;background:var(--paper);color:var(--ink);font-weight:500;font-size:13px}
.lane__meta svg{color:var(--c-tone)}
.lane__track{height:3px;background:var(--c);opacity:1}
.lane__track::after{border-left-color:var(--c)}
.step__medal{box-shadow:0 0 0 6px #fff,0 0 0 7px var(--hair)}
.step__icon{background:var(--c-soft);color:var(--c-tone)}
.step__num{background:var(--midnight)}
.step__kicker{font-size:12px;letter-spacing:.12px;text-transform:none;font-weight:600;color:var(--graphite)}
.step__title{font-size:19px;letter-spacing:-.242px}
.step__text{color:var(--graphite)}
.step__chip{border-radius:9999px;background:var(--sky-tint);color:var(--midnight);font-weight:500}
.step__option{border-radius:var(--r-btn);background:var(--paper);border:0}
.step__or{letter-spacing:.12px;text-transform:none;font-weight:600;color:var(--graphite)}
.badge__name{font-weight:600}
.outcome{border-radius:var(--r-card);border:1px dashed rgba(0,0,0,.2);background:var(--paper)}
.outcome__icon{border-radius:var(--r-btn);box-shadow:none;border:1px solid var(--hair)}
.outcome__kicker{text-transform:none;letter-spacing:.12px;font-weight:600;color:var(--graphite)}
.note{background:#fff}
.note__icon{border-radius:var(--r-btn);background:var(--midnight)}
.note__icon[style]{background:var(--c);color:var(--c-ink)}
.note p,.mini p,.stair p{color:var(--graphite)}
.cpill{background:var(--c);box-shadow:none;font-weight:600;font-size:14.5px;padding:8px 15px 8px 12px}
.cpill::before{opacity:.45}
.question{border-radius:var(--r-card);box-shadow:none;background:var(--midnight)}
.question__icon{border-radius:var(--r-btn);background:var(--marigold)}
.question h2{font-family:Inter,sans-serif;font-weight:700;font-size:30px;letter-spacing:-.8px}
.question p{color:#c9cbe0}
.route{overflow:hidden}
.route__head{background:var(--midnight)}
.route--b .route__head{background:var(--marigold);color:var(--ink)}
.route__head .k{text-transform:none;letter-spacing:.12px;font-weight:600;font-size:13px}
.route__head h3{font-family:Inter,sans-serif;font-weight:700;font-size:30px;letter-spacing:-.8px}
.route__head p{font-family:"Source Serif 4",serif;font-size:17px}
.route__head p.k{font-family:Inter,sans-serif;font-size:13px}
.route__head .ic{border-radius:var(--r-btn)}
.area__name span{border-radius:var(--r-btn);background:var(--paper)}
.chain .or{text-transform:none;letter-spacing:0;font-weight:500;color:var(--graphite);font-size:13px}
.stair{border-radius:var(--r-card) var(--r-card) var(--r-btn) var(--r-btn)}
.stair__top{height:6px;border-radius:var(--r-card) var(--r-card) 0 0;background:var(--c)}
.stair__k{text-transform:none;letter-spacing:.12px;font-weight:600;color:var(--graphite);font-size:13px}
.stair h4{font-family:Inter,sans-serif;font-weight:700;font-size:25px;letter-spacing:-.6px}
.riser{background:var(--midnight);box-shadow:0 0 0 5px var(--paper)}
.req{border-radius:9999px;background:var(--paper);color:var(--ink);font-weight:500}
.req svg{color:var(--c-tone)}
.ground{background:rgba(0,0,0,.06);height:6px;border-radius:0 0 6px 6px}
.foot{border-top:1px solid var(--hair)}
.foot__brand{color:var(--graphite)}
.foot p{color:var(--graphite)}
`;

fs.mkdirSync(root + 'diagrams/out', { recursive: true });
for (const [name, html] of Object.entries(P)) fs.writeFileSync(root + `diagrams/out/${name}.html`, html.replace('</style>', extraCSS + DS + '</style>'));
console.log('Wrote', Object.keys(P).map(n => `diagrams/out/${n}.html`).join(', '));
