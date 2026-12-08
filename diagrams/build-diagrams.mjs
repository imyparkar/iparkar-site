// Pathway diagrams for iparkar.com (Dec 2026).
// Run: node diagrams/build-diagrams.mjs  → writes assets/pathways/<name>.svg
// Each SVG is self-contained (Inter embedded as WOFF2, OFL licence in diagrams/fonts/), so it can be
// downloaded and dropped into slides, documents or posts with the iParkar design-system font intact.
// Colours come from site-config.js `certColors`: the same dedicated colour as everywhere else on the site.
// Requirements are summarised from site-config.js (certifications.items, courses.items) and the
// membership data in build.mjs; when those change, update the matching diagram below and re-run.
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname;
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root + 'site-config.js', 'utf8'), ctx);
const CC = ctx.window.SITE.certColors;
const font = w => fs.readFileSync(root + `diagrams/fonts/inter-latin-${w}-normal.woff2`).toString('base64');
const FONTS = `@font-face{font-family:"Inter";font-weight:400;src:url(data:font/woff2;base64,${font(400)}) format("woff2")}@font-face{font-family:"Inter";font-weight:600;src:url(data:font/woff2;base64,${font(600)}) format("woff2")}@font-face{font-family:"Inter";font-weight:700;src:url(data:font/woff2;base64,${font(700)}) format("woff2")}`;
const INK = '#000000', MID = '#02093a', GRAPH = '#615d59', STONE = '#757575', LINE = '#d6d5d3', PAPER = '#f6f5f4';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const W = 1200, M = 48;

// ---------- primitives ----------
// step: white card. cert: filled with the credential's colour. out: dashed outcome card.
function node(n) {
  const { x, y, w } = n, lines = n.lines || [];
  if (n.kind === 'cert') {
    const c = CC[n.cert]; const h = n.h || 84;
    return { ...n, h, svg: `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c.hex}"/><text x="${x + 18}" y="${y + h / 2 - (lines.length * 17) / 2 + 6}" font-size="${Math.min(24, Math.floor((w - 36) / (n.title.length * 0.62)))}" font-weight="700" fill="${c.ink}">${esc(n.title)}</text>${lines.map((l, i) => `<text x="${x + 18}" y="${y + h / 2 - (lines.length * 17) / 2 + 28 + i * 17}" font-size="12.5" font-weight="600" fill="${c.ink}" fill-opacity="0.86">${esc(l)}</text>`).join('')}</g>` };
  }
  const h = n.h || 26 + (n.tag ? 18 : 0) + 20 + lines.length * 18;
  const dash = n.kind === 'out' ? ' stroke-dasharray="6 5"' : '';
  const fill = n.kind === 'out' ? PAPER : '#ffffff';
  let ty = y + 22;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${n.kind === 'out' ? '#b9b7b4' : LINE}" stroke-width="1.5"${dash}/>`;
  if (n.dot) s += `<circle cx="${x + w - 16}" cy="${y + 16}" r="6" fill="${CC[n.dot].hex}"/>`;
  if (n.tag) { s += `<text x="${x + 16}" y="${ty + 2}" font-size="10.5" font-weight="600" letter-spacing="0.8" fill="${STONE}">${esc(n.tag.toUpperCase())}</text>`; ty += 20; }
  s += `<text x="${x + 16}" y="${ty + 4}" font-size="15" font-weight="700" fill="${INK}">${esc(n.title)}</text>`; ty += 24;
  lines.forEach((l, i) => { s += `<text x="${x + 16}" y="${ty + i * 18}" font-size="13" font-weight="400" fill="${GRAPH}">${esc(l)}</text>`; });
  return { ...n, h, svg: `<g>${s}</g>` };
}
// row: every card in a row gets the same top and height, so arrows run straight.
function row(specs) {
  const h = Math.max(...specs.map(sp => node(sp).h));
  return specs.map(sp => node({ ...sp, h }));
}
const anchor = (n, side) => side === 'r' ? [n.x + n.w, n.y + n.h / 2] : side === 'l' ? [n.x, n.y + n.h / 2] : side === 't' ? [n.x + n.w / 2, n.y] : [n.x + n.w / 2, n.y + n.h];
// edge: a → b. mode 'h' straight/elbow horizontal-first, 'v' vertical-first, 'down-left' for snake rows.
function edge(a, b, o = {}) {
  const from = o.from || 'r', to = o.to || 'l';
  const [x1, y1] = anchor(a, from), [x2, y2] = anchor(b, to);
  let d;
  if (from === 'r' && to === 'l') { const mx = o.mx ?? (x1 + x2) / 2; d = Math.abs(y1 - y2) < 1 ? `M${x1},${y1} H${x2 - 2}` : `M${x1},${y1} H${mx} V${y2} H${x2 - 2}`; }
  else if (from === 'b' && to === 't') { const my = o.my ?? (y1 + y2) / 2; d = Math.abs(x1 - x2) < 1 ? `M${x1},${y1} V${y2 - 2}` : `M${x1},${y1} V${my} H${x2} V${y2 - 2}`; }
  else if (from === 'b' && to === 'l') { d = `M${x1},${y1} V${y2} H${x2 - 2}`; }
  else if (from === 't' && to === 'b') { d = `M${x1},${y1} V${y2 + 2}`; }
  else if (from === 'r' && to === 'b') { d = `M${x1},${y1} H${x2} V${y2 + 2}`; }
  else if (from === 'r' && to === 't') { d = `M${x1},${y1} H${x2} V${y2 - 2}`; }
  else d = `M${x1},${y1} L${x2},${y2}`;
  const dash = o.dashed ? ' stroke-dasharray="5 5"' : '';
  let s = `<path d="${d}" fill="none" stroke="${o.dashed ? '#8f8d8a' : MID}" stroke-width="1.8"${dash} marker-end="url(#${o.dashed ? 'arr-soft' : 'arr'})"/>`;
  if (o.label) { const [lx, ly] = o.lpos || [(x1 + x2) / 2, Math.min(y1, y2) - 8]; s += `<text x="${lx}" y="${ly}" font-size="11.5" font-weight="600" fill="${GRAPH}" text-anchor="middle">${esc(o.label)}</text>`; }
  return s;
}
const lane = (x, y, text, dot) => `<g>${dot ? `<circle cx="${x + 5}" cy="${y - 4}" r="5" fill="${dot}"/>` : ''}<text x="${x + (dot ? 16 : 0)}" y="${y}" font-size="12" font-weight="700" letter-spacing="1" fill="${MID}">${esc(text.toUpperCase())}</text></g>`;
const note = (x, y, text, anchorEnd) => `<text x="${x}" y="${y}" font-size="12" font-weight="400" fill="${GRAPH}"${anchorEnd ? ' text-anchor="end"' : ''}>${esc(text)}</text>`;
const LOGO = `<rect width="100" height="100" rx="14" fill="#02093a"/><circle cx="26" cy="27" r="7" fill="#ffb110"/><rect x="19.5" y="40" width="13" height="38" rx="2" fill="#ffffff"/><rect x="41" y="22" width="13" height="56" rx="2" fill="#ffffff"/><path d="M47 28.5 H59 C68 28.5 74 34.5 74 42.5 C74 50.5 68 56.5 59 56.5 H47" fill="none" stroke="#ffffff" stroke-width="13"/>`;

function svg({ title, subtitle, height, body, source }) {
  const H = height;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d" font-family="Inter, 'Helvetica Neue', Arial, sans-serif">
<title id="t">${esc(title)}</title><desc id="d">${esc(subtitle)} ${esc(source)}</desc>
<defs><style>${FONTS}</style>
<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${MID}"/></marker>
<marker id="arr-soft" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8f8d8a"/></marker></defs>
<rect width="${W}" height="${H}" fill="#ffffff"/>
<rect x="0" y="0" width="${W}" height="6" fill="${MID}"/>
<text x="${M}" y="64" font-size="30" font-weight="700" fill="${INK}" letter-spacing="-0.6">${esc(title)}</text>
<text x="${M}" y="94" font-size="15.5" font-weight="400" fill="${GRAPH}">${esc(subtitle)}</text>
${body}
<line x1="${M}" y1="${H - 58}" x2="${W - M}" y2="${H - 58}" stroke="#ebeae8" stroke-width="1"/>
<svg x="${M}" y="${H - 44}" width="26" height="26" viewBox="0 0 100 100">${LOGO}</svg>
<text x="${M + 36}" y="${H - 26}" font-size="14" font-weight="700" fill="${INK}">iParkar <tspan font-weight="400" fill="${GRAPH}">Learning™</tspan><tspan font-weight="400" fill="${STONE}" dx="10">iparkar.com</tspan></text>
<text x="${W - M}" y="${H - 26}" font-size="11.5" font-weight="400" fill="${STONE}" text-anchor="end">${esc(source)}</text>
</svg>
`;
}

// ---------- diagrams ----------
const D = {};
const arrowDown = (x, y1, y2, dashed) => `<path d="M${x},${y1} V${y2 - 2}" fill="none" stroke="${dashed ? '#8f8d8a' : MID}" stroke-width="1.8"${dashed ? ' stroke-dasharray="5 5"' : ''} marker-end="url(#${dashed ? 'arr-soft' : 'arr'})"/>`;
const chain = ns => ns.slice(1).map((n, i) => edge(ns[i], n)).join('');

// 1. Safety: BCSP ASP → CSP, and NFPA CFPS
{
  const y1 = 160, y2 = 340, y3 = 540, X = [M, 336, 610, 900], ww = [256, 240, 256, 252];
  const A = row([
    { kind: 'step', x: X[0], y: y1, w: ww[0], tag: 'Education', title: 'Degree', lines: ['Bachelor’s in any field, or an', 'associate degree in SH&E'] },
    { kind: 'step', x: X[1], y: y1, w: ww[1], tag: 'Experience', title: '1 year in SH&E', lines: ['At least half preventive,', 'professional-level work'] },
    { kind: 'step', x: X[2], y: y1, w: ww[2], tag: 'Exam', title: 'Pass the ASP exam', lines: ['Apply in BCSP My Profile,', 'then sit at Pearson VUE'] },
    { kind: 'cert', cert: 'asp', x: X[3], y: y1, w: ww[3], title: 'ASP', lines: ['Associate Safety Professional'] }]);
  const B = row([
    { kind: 'step', x: X[0], y: y2, w: ww[0], tag: 'Qualified credential', title: 'ASP or equivalent', lines: ['GSP, TSP, CIH, CMIOSH, NEBOSH', 'Diploma and others on BCSP’s list'] },
    { kind: 'step', x: X[1], y: y2, w: ww[1], tag: 'Education + experience', title: 'Bachelor’s + 4 years', lines: ['Four years of SH&E work,', 'half of it preventive'] },
    { kind: 'step', x: X[2], y: y2, w: ww[2], tag: 'Exam', title: 'Pass the CSP exam', lines: ['One year from approval', 'to pass'] },
    { kind: 'cert', cert: 'csp', x: X[3], y: y2, w: ww[3], title: 'CSP', lines: ['Certified Safety Professional'] }]);
  const C = row([
    { kind: 'step', x: X[0], y: y3, w: ww[0], tag: 'Eligibility', title: 'Education + experience', lines: ['Fire-protection routes in the', 'NFPA CFPS Candidate Handbook'] },
    { kind: 'step', x: X[1], y: y3, w: ww[1], tag: 'Apply', title: 'NFPA online portal', lines: ['Application, fees and', 'exam rules in the handbook'] },
    { kind: 'step', x: X[2], y: y3, w: ww[2], tag: 'Exam', title: 'Pass the CFPS exam', lines: ['Open book: bring the', 'Fire Protection Handbook®'] },
    { kind: 'cert', cert: 'cfps', x: X[3], y: y3, w: ww[3], title: 'CFPS', lines: ['Certified Fire Protection Specialist'] }]);
  const asp = A[3], b1 = B[0];
  const body = [
    lane(M, y1 - 22, 'BCSP · Associate Safety Professional', CC.asp.hex),
    lane(M, y2 - 22, 'BCSP · Certified Safety Professional', CC.csp.hex),
    lane(M, y3 - 22, 'NFPA · Certified Fire Protection Specialist', CC.cfps.hex),
    ...[...A, ...B, ...C].map(n => n.svg), chain(A), chain(B), chain(C),
    `<path d="M${asp.x + asp.w / 2},${asp.y + asp.h} V${y2 - 46} H${b1.x + b1.w / 2} V${b1.y - 2}" fill="none" stroke="${MID}" stroke-width="1.8" marker-end="url(#arr)"/>`,
    note(asp.x + asp.w / 2 + 10, asp.y + asp.h + 20, 'ASP counts towards CSP'),
    note(M, B[0].y + B[0].h + 28, 'ASP and CSP: annual renewal fee + recertification points every five years.'),
  ].join('\n');
  D.safety = svg({ title: 'Safety certification pathways', subtitle: 'How to reach ASP, CSP and CFPS: education, experience, exam, credential.', height: C[0].y + C[0].h + 110, body, source: 'Summarised from BCSP and NFPA requirements · checked Dec 2026 · confirm current rules before you apply' });
}

// 2. Industrial hygiene: BGC CIH and BOHS ICertOH
{
  const y1 = 160, y2 = 410, w = 206, g = 24, xs = i => M + i * (w + g), wl = W - M - xs(4);
  const A = row([
    { kind: 'step', x: xs(0), y: y1, w, tag: 'Education', title: 'Science degree', lines: ['Bachelor’s or higher with', '60 semester hours of', 'science, maths or engineering'] },
    { kind: 'step', x: xs(1), y: y1, w, tag: 'Coursework', title: 'IH coursework', lines: ['180 academic or 240 CE', 'contact hours, plus at', 'least 2 hours of ethics'] },
    { kind: 'step', x: xs(2), y: y1, w, tag: 'Experience', title: '4 years in IH', lines: ['Professional level, and in', 'active practice when you', 'apply'] },
    { kind: 'step', x: xs(3), y: y1, w, tag: 'Exam', title: 'Pass the CIH exam', lines: ['Spring or fall window,', '180 questions in two', '2.5-hour sections'] },
    { kind: 'cert', cert: 'cih', x: xs(4), y: y1, w: wl, title: 'CIH', lines: ['Certified Industrial', 'Hygienist'] }]);
  const B = row([
    { kind: 'step', x: xs(0), y: y2, w, tag: 'Learning', title: 'BOHS modules', lines: ['The appropriate BOHS', 'occupational hygiene modules', 'or an accredited degree'] },
    { kind: 'step', x: xs(1), y: y2, w, tag: 'Experience', title: '3 years', lines: ['Relevant professional', 'occupational hygiene', 'experience'] },
    { kind: 'step', x: xs(2), y: y2, w, tag: 'Assessment', title: 'Portfolio + discussion', lines: ['Personal Learning Portfolio,', 'then a professional', 'discussion'] },
    { kind: 'cert', cert: 'certoh', x: xs(3), y: y2, w, title: 'ICertOH', lines: ['International Certificate in', 'Occupational Hygiene'] },
    { kind: 'out', x: xs(4), y: y2, w: wl, title: 'Licentiate', lines: ['Faculty of Occupational', 'Hygiene'] }]);
  const body = [
    lane(M, y1 - 22, 'BGC · Certified Industrial Hygienist', CC.cih.hex),
    lane(M, y2 - 22, 'BOHS · International Certificate in Occupational Hygiene', CC.certoh.hex),
    ...[...A, ...B].map(n => n.svg), chain(A), chain(B.slice(0, 4)), edge(B[3], B[4], { dashed: true }),
    note(M, A[0].y + A[0].h + 30, 'An ABET-accredited IH degree can reduce the experience by up to one year. CIH also counts as a BCSP qualified credential towards CSP.'),
  ].join('\n');
  D['industrial-hygiene'] = svg({ title: 'Industrial hygiene pathways', subtitle: 'Two routes: the BGC Certified Industrial Hygienist and the BOHS ICertOH.', height: B[0].y + B[0].h + 110, body, source: 'Summarised from BGC and BOHS requirements · checked Dec 2026 · confirm current rules before you apply' });
}

// 3. Environmental: EPI → QEP and direct QEP
{
  const y1 = 160, y2 = 430, X = [M, 384, 656, 928], ww = [300, 236, 236, 224];
  const A = row([
    { kind: 'step', x: X[0], y: y1, w: ww[0], tag: 'Route 1 · education + experience', title: 'Degree + experience', lines: ['Environmental, science, engineering or', 'maths degree + 5 years’ experience', '(or any bachelor’s + 8 years)'] },
    { kind: 'step', x: X[1], y: y1, w: ww[1], tag: 'References', title: '3 professional', lines: ['Environmental supervisors,', 'co-workers or clients'] },
    { kind: 'step', x: X[2], y: y1, w: ww[2], tag: 'Exams', title: 'Pass GES + QEP', lines: ['General Environmental', 'Science, then the QEP exam'] },
    { kind: 'cert', cert: 'qep', x: X[3], y: y1, w: ww[3], title: 'QEP', lines: ['Qualified Environmental', 'Professional'] }]);
  const B = row([
    { kind: 'step', x: X[0], y: y2, w: ww[0], tag: 'Route 2 · students and early career', title: 'Final year or recent graduate', lines: ['Environmental, physical, earth or', 'natural science, engineering or maths'] },
    { kind: 'step', x: X[1], y: y2, w: ww[1], tag: 'References', title: '3 academic', lines: ['Professors or course', 'instructors'] },
    { kind: 'step', x: X[2], y: y2, w: ww[2], tag: 'Exam', title: 'Pass the GES exam', lines: ['Passing awards the EPI', 'designation'] },
    { kind: 'cert', cert: 'epi', x: X[3], y: y2, w: ww[3], title: 'EPI', lines: ['Environmental Professional', 'In-training'] }]);
  const qep = A[3], epi = B[3], midY = (qep.y + qep.h + epi.y) / 2;
  const body = [
    lane(M, y1 - 22, 'BGC · Qualified Environmental Professional', CC.qep.hex),
    lane(M, y2 - 22, 'BGC · EPI interim designation', CC.epi.hex),
    ...[...A, ...B].map(n => n.svg), chain(A), chain(B),
    `<path d="M${epi.x + epi.w / 2},${epi.y} V${qep.y + qep.h + 2}" fill="none" stroke="${MID}" stroke-width="1.8" marker-end="url(#arr)"/>`,
    `<rect x="${epi.x - 218}" y="${midY - 36}" width="204" height="72" rx="10" fill="${PAPER}"/>`,
    `<text x="${epi.x - 204}" y="${midY - 12}" font-size="12.5" font-weight="700" fill="${INK}">EPI → QEP within 7 years</text>`,
    `<text x="${epi.x - 204}" y="${midY + 6}" font-size="12" fill="${GRAPH}">5 years’ experience + pass</text>`,
    `<text x="${epi.x - 204}" y="${midY + 22}" font-size="12" fill="${GRAPH}">the QEP exam (no GES retake)</text>`,
    note(M, B[0].y + B[0].h + 34, 'EPI is an interim designation towards QEP, not a certification.'),
  ].join('\n');
  D.environmental = svg({ title: 'Environmental pathways', subtitle: 'Go straight to QEP with experience, or start with the EPI designation and upgrade.', height: B[0].y + B[0].h + 120, body, source: 'Summarised from BGC QEP and EPI requirements · checked Dec 2026 · confirm current rules before you apply' });
}

// 4. Training: CIT
{
  const y = 170, w = 206, g = 24, xs = i => M + i * (w + g);
  const A = row([
    { kind: 'step', x: xs(0), y, w, tag: 'Education', title: 'No minimum', lines: ['BCSP lists no minimum', 'education requirement'] },
    { kind: 'step', x: xs(1), y, w, tag: 'Experience', title: '135 hours', lines: ['Teaching, training or', 'training development in', 'any SH&E specialty'] },
    { kind: 'step', x: xs(2), y, w, tag: 'Apply', title: 'BCSP My Profile', lines: ['Application + fee, then', 'one year to pass'] },
    { kind: 'step', x: xs(3), y, w, tag: 'Exam', title: 'Pass the CIT exam', lines: ['Computer-based at', 'Pearson VUE; results', 'on submission'] },
    { kind: 'cert', cert: 'cit', x: xs(4), y, w: W - M - xs(4), title: 'CIT', lines: ['Certified Instructional', 'Trainer'] }]);
  const body = [lane(M, y - 22, 'BCSP · Certified Instructional Trainer', CC.cit.hex), ...A.map(n => n.svg), chain(A),
    note(M, A[0].y + A[0].h + 32, 'Keep it active: annual renewal fee + recertification points every five years.')].join('\n');
  D.training = svg({ title: 'Training certification pathway', subtitle: 'The BCSP Certified Instructional Trainer, for people who design and deliver SH&E training.', height: A[0].y + A[0].h + 120, body, source: 'Summarised from BCSP CIT requirements · checked Dec 2026 · confirm current rules before you apply' });
}

// 5. Project management: PMP
{
  const yA = 160, yB = 300, yM = 230;
  const [a, b] = row([
    { kind: 'step', x: M, y: yA, w: 270, tag: 'Four-year degree', title: '36 months leading projects', lines: ['Within the past eight years'] },
    { kind: 'step', x: M, y: yB, w: 270, tag: 'High school or associate', title: '60 months leading projects', lines: ['Within the past eight years'] }]);
  const mid = (a.y + a.h / 2 + b.y + b.h / 2) / 2;
  const R = row([
    { kind: 'step', x: 372, y: 0, w: 200, tag: 'Education', title: '35 hours', lines: ['PM training, or an', 'active CAPM®'] },
    { kind: 'step', x: 600, y: 0, w: 200, tag: 'Apply', title: 'PMI.org', lines: ['List each project', 'you led'] },
    { kind: 'step', x: 828, y: 0, w: 324, tag: 'Exam', title: 'Pass the PMP exam', lines: ['180 questions: People, Process', 'and Business Environment'] }]).map(n => node({ ...n, y: mid - n.h / 2 }));
  const pmp = node({ kind: 'cert', cert: 'pmp', x: 828, y: R[2].y + R[2].h + 44, w: 324, h: 84, title: 'PMP®', lines: ['Project Management Professional'] });
  const pdu = node({ kind: 'out', x: 828, y: pmp.y + pmp.h + 40, w: 324, title: 'Keep it active', lines: ['60 PDUs in each three-year cycle'] });
  const body = [lane(M, yA - 22, 'PMI · Project Management Professional', CC.pmp.hex), ...[a, b, ...R, pmp, pdu].map(n => n.svg),
    edge(a, R[0], { mx: 346 }), edge(b, R[0], { mx: 346 }), chain(R),
    edge(R[2], pmp, { from: 'b', to: 't' }), edge(pmp, pdu, { from: 'b', to: 't', dashed: true })].join('\n');
  D['project-management'] = svg({ title: 'Project management pathway', subtitle: 'Two eligibility sets lead to the same PMI exam and PMP® credential.', height: pdu.y + pdu.h + 100, body, source: 'Summarised from the PMI PMP Certification Handbook · checked Dec 2026 · PMP® and CAPM® are marks of PMI' });
}

// 6. Certificate courses and membership: Level 3 → Level 6 → IOSH membership
{
  const top = 190, H = 92, gap = 20, x1 = M, x2 = 344, x3 = 680, w1 = 256, w2 = 272;
  const yr = i => top + i * (H + gap);
  const igc = node({ kind: 'cert', cert: 'igc', x: x1, y: yr(0), w: w1, h: H, title: 'NEBOSH IGC', lines: ['International General Certificate'] });
  const i3 = node({ kind: 'cert', cert: 'iosh-certificate', x: x1, y: yr(1), w: w1, h: H, title: 'IOSH Level 3', lines: ['Certificate'] });
  const nd = node({ kind: 'cert', cert: 'nebosh-diploma', x: x2, y: yr(0), w: w2, h: H, title: 'NEBOSH Diploma', lines: ['Level 6 International Diploma', 'in OHS Management'] });
  const id6 = node({ kind: 'cert', cert: 'iosh-diploma', x: x2, y: yr(1), w: w2, h: H, title: 'IOSH Level 6', lines: ['Diploma'] });
  const env = node({ kind: 'cert', cert: 'nebosh-env-diploma', x: x2, y: yr(2), w: w2, h: H, title: 'NEBOSH Env Diploma', lines: ['International Diploma in', 'Environmental Management'] });
  const my = (yr(0) + yr(1) + H) / 2 - H / 2;
  const cert = node({ kind: 'cert', cert: 'certiosh', x: x3, y: my, w: 150, h: H, title: 'CertIOSH', lines: ['Certified'] });
  const cm = node({ kind: 'cert', cert: 'cmiosh', x: 858, y: my, w: 140, h: H, title: 'CMIOSH', lines: ['Chartered'] });
  const cf = node({ kind: 'cert', cert: 'cfiosh', x: 1024, y: my, w: 128, h: H, title: 'CFIOSH', lines: ['Chartered Fellow'] });
  const stage = (x, label, n) => `<text x="${x}" y="${top - 44}" font-size="11.5" font-weight="700" letter-spacing="1" fill="${STONE}">STAGE ${n}</text><text x="${x}" y="${top - 24}" font-size="15" font-weight="700" fill="${MID}">${esc(label)}</text>`;
  const body = [
    stage(x1, 'Starting out · Level 3', 1), stage(x2, 'Advancing · Level 6', 2), stage(x3, 'Professional membership', 3),
    ...[igc, i3, nd, id6, env, cert, cm, cf].map(n => n.svg),
    edge(igc, nd, { dashed: true }), edge(i3, id6, { dashed: true }),
    note(x1, yr(2) + 24, 'Dashed arrows: recommended before Level 6,'),
    note(x1, yr(2) + 42, 'not an entry requirement.'),
    edge(nd, cert, { mx: 648 }), edge(id6, cert, { mx: 648 }), edge(cert, cm), edge(cm, cf),
    note(x3, cert.y - 14, 'Level 6 + 2 years’ experience and CPD'),
    note(858, cm.y + H + 22, 'PDA or experiential route'),
    note(1024, cf.y + H + 22, '5 years as CMIOSH'),
    `<rect x="${x3}" y="${yr(2) + 4}" width="${W - M - x3}" height="${H - 8}" rx="12" fill="${PAPER}"/>`,
    `<circle cx="${x3 + 22}" cy="${yr(2) + 30}" r="7" fill="${CC.csp.hex}"/>`,
    `<text x="${x3 + 38}" y="${yr(2) + 35}" font-size="13.5" font-weight="700" fill="${INK}">Also counts towards CSP</text>`,
    `<text x="${x3 + 16}" y="${yr(2) + 58}" font-size="12.5" fill="${GRAPH}">The NEBOSH Diploma and CMIOSH/CFIOSH are BCSP qualified</text>`,
    `<text x="${x3 + 16}" y="${yr(2) + 75}" font-size="12.5" fill="${GRAPH}">credentials (with a bachelor’s degree and 4 years’ experience).</text>`,
  ].join('\n');
  D['certificate-courses'] = svg({ title: 'Certificate courses to professional membership', subtitle: 'From a first Level 3 certificate to Chartered Fellowship of IOSH.', height: yr(2) + H + 100, body, source: 'Summarised from NEBOSH, IOSH and BCSP information · checked Dec 2026 · confirm current rules before you enrol' });
}

// 7. Overview: which route fits you?
{
  const y0 = 140, bx = 600;
  const start = node({ kind: 'step', x: 420, y: y0, w: 360, title: 'What do you need to show?', lines: ['Start with your goal, not the course on offer'], h: 72 });
  const [A, B] = row([
    { kind: 'step', x: M, y: y0 + 130, w: 504, tag: 'Route A', title: 'Proven competence → certification', lines: ['Degree, experience and an exam; renewed with CPD'] },
    { kind: 'step', x: bx, y: y0 + 130, w: W - M - bx, tag: 'Route B', title: 'New knowledge and skills → certificate course', lines: ['Study a syllabus and pass its assessments'] }]);
  const chip = (x, y, id, w) => { const c = CC[id]; return `<rect x="${x}" y="${y}" width="${w}" height="34" rx="17" fill="${c.hex}"/><text x="${x + w / 2}" y="${y + 22}" font-size="12.5" font-weight="700" fill="${c.ink}" text-anchor="middle">${esc(c.label.replace('GES/EPI', 'EPI'))}</text>`; };
  const arrowR = (x, y) => `<path d="M${x},${y + 17} h9" stroke="${MID}" stroke-width="1.6" marker-end="url(#arr)"/>`;
  const rows = (x0, labelW, list, y) => { let s = ''; list.forEach(([label, ids, ws, arrows]) => { s += `<text x="${x0 + 4}" y="${y + 22}" font-size="14" font-weight="600" fill="${INK}">${esc(label)}</text>`; let x = x0 + labelW; ids.forEach((id, i) => { if (i && arrows) s += arrowR(x - 14, y); s += chip(x, y, id, ws[i]); x += ws[i] + 18; }); y += 52; }); return s; };
  const yr0 = y0 + 272;
  const sa = rows(M, 186, [['Safety', ['asp', 'csp', 'cfps'], [88, 88, 88], false], ['Industrial hygiene', ['cih', 'certoh'], [88, 96]], ['Environmental', ['epi', 'qep'], [88, 88], true], ['Training', ['cit'], [88]], ['Project management', ['pmp'], [88]]], yr0)
    + arrowR(M + 186 + 88 + 4, yr0);
  const sb = rows(bx, 136, [['Level 3', ['igc', 'iosh-certificate'], [116, 110]], ['Level 6', ['nebosh-diploma', 'iosh-diploma', 'nebosh-env-diploma'], [124, 100, 146]], ['Membership', ['certiosh', 'cmiosh', 'cfiosh'], [92, 92, 92], true], ['Hygiene', ['bohs', 'certoh'], [120, 92], true]], yr0)
    + `<path d="M${bx + 136 + 58},${yr0 + 36} v14" stroke="${MID}" stroke-width="1.6" marker-end="url(#arr)"/><path d="M${bx + 136 + 46},${yr0 + 88} v14" stroke="${MID}" stroke-width="1.6" marker-end="url(#arr)"/>`;
  const body = [start.svg, A.svg, B.svg, edge(start, A, { from: 'b', to: 't' }), edge(start, B, { from: 'b', to: 't' }),
    `<line x1="${(M + 504 + bx) / 2}" y1="${yr0 - 12}" x2="${(M + 504 + bx) / 2}" y2="${yr0 + 250}" stroke="#ebeae8" stroke-width="1.5"/>`, sa, sb,
    note(M, yr0 + 286, 'Arrows show the usual order. Each colour is that credential’s own colour across iparkar.com.')].join('\n');
  D.overview = svg({ title: 'Find your HSE pathway', subtitle: 'Professional certifications and certificate courses at a glance.', height: yr0 + 380, body, source: 'iParkar Learning is independent of the awarding bodies shown · checked Dec 2026' });
}

fs.mkdirSync(root + 'assets/pathways', { recursive: true });
for (const [name, s] of Object.entries(D)) fs.writeFileSync(root + `assets/pathways/${name}.svg`, s);
console.log('Wrote', Object.keys(D).map(n => `assets/pathways/${n}.svg`).join(', '));
