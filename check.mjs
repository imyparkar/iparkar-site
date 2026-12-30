import assert from 'node:assert/strict';
import fs from 'node:fs';
const newPages=['resources/study-courses/index.html','resources/study-courses/asp/index.html','resources/study-courses/csp/index.html','resources/study-courses/cih/index.html','resources/study-courses/pmp/index.html','resources/sat/index.html','resources/occupational-hygiene/index.html','resources/learning-resources/index.html',...['asp','csp','cih','ges-epi','qep','cit','pmp','english-b2'].map(c=>`practice-exams/${c}/index.html`)];
const pages=[...newPages,'contact/index.html','verify/index.html','resources/reference-books/index.html','certificate-courses/nebosh/index.html','certificate-courses/iosh/index.html','certificate-courses/level-3/index.html','certificate-courses/level-6/index.html','certificate-courses/membership-pathways/index.html','certification-pathways/environmental/epi/index.html','certification-pathways/environmental/qep/index.html','certification-pathways/safety/asp/index.html','certification-pathways/safety/csp/index.html','certification-pathways/safety/cfps/index.html','certification-pathways/industrial-hygiene/cih/index.html','certificate-courses/bohs/index.html','certification-pathways/industrial-hygiene/certoh/index.html','certification-pathways/select/index.html','certification-pathways/safety/index.html','certification-pathways/industrial-hygiene/index.html','certification-pathways/environmental/index.html','certification-pathways/training/index.html','certification-pathways/training/cit/index.html','certification-pathways/project-management/index.html','certification-pathways/project-management/pmp/index.html','index.html','about/index.html','certification-pathways/index.html','certificate-courses/index.html','resources/index.html','live-quiz/index.html','practice-exams/index.html'];
const titles=new Set(), descriptions=new Set();
for (const path of pages) {
 const html=fs.readFileSync(path,'utf8');
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${path}: one H1`);
 const title=html.match(/<title>(.*?)<\/title>/)[1]; assert(!titles.has(title)); titles.add(title);
 const desc=html.match(/name="description" content="([^"]+)"/)[1]; assert(!descriptions.has(desc)); descriptions.add(desc);
 assert(html.includes('rel="canonical"')); assert(!html.includes('noindex'));
 const url='/'+path.replace(/index\.html$/,''); const inNav=html.includes(`href="${url}" aria-current="page"`);
 assert.equal((html.match(/aria-current="page"/g)||[]).length,(inNav?1:0)+(path==='index.html'?0:1),`${path}: aria-current`);
 // Navigation (Dec 2026): Pathways, Resources and Practice exams have dropdown menus, in this order.
 const toggles=[...html.matchAll(/aria-label="([^"]+) menu" data-nav-toggle/g)].map(m=>m[1]); assert.deepEqual(toggles,['Pathways','Resources','Practice exams'],`${path}: toggles`);
 const menu=id=>{const m=html.match(new RegExp(`id="nav-menu-${id}">([\\s\\S]*?)</div></li>`)); return [...m[1].matchAll(/class="nav-(?:menu__link|col__head)[^"]*" href="([^"]+)"/g)].map(x=>x[1]);};
 assert.deepEqual(menu('resources'),['/resources/study-courses/','/resources/study-courses/asp/','/resources/study-courses/csp/','/resources/study-courses/cih/','/resources/study-courses/pmp/','/resources/#free-courses','/resources/sat/','/resources/occupational-hygiene/','/resources/reference-books/','/resources/learning-resources/','/live-quiz/'],`${path}: resources menu`);
 assert.deepEqual(menu('practice'),['asp','csp','cih','ges-epi','qep','cit','pmp','english-b2'].map(c=>`/practice-exams/${c}/`),`${path}: practice menu`);
 assert(html.includes('href="/resources/" ') || html.includes('href="/resources/">'), `${path}: Resources label links to overview`);
 assert(html.includes('src="/nav.js"'),`${path}: nav.js`);
 for(const match of html.matchAll(/(?:src|href)="(\/(?!\/)[^"?#]*)(?:[?#]([^" ]*))?"/g)) {
  const target=match[1].slice(1); let file=target.endsWith('/')?target+'index.html':target||'index.html'; if(!fs.existsSync(file)&&fs.existsSync(file+'.html')) file+='.html';
  assert(fs.existsSync(file),`${path}: missing ${file}`);
  if(match[2] && !match[0].includes('?')) assert(fs.readFileSync(file,'utf8').includes(`id="${match[2]}"`),`${path}: missing fragment ${match[2]}`);
 }
 const schema=JSON.parse(html.match(/type="application\/ld\+json">(.*?)<\/script>/)[1]); assert(schema.length>=2);
}
assert(!fs.readFileSync('resources/index.html','utf8').includes('data-tab="quiz"'));
assert(!fs.readFileSync('certification-pathways/index.html','utf8').includes('finder-results'));
assert(!fs.readFileSync('resources/index.html','utf8').includes('Start practising'));
assert(fs.readFileSync('certificate-courses/index.html','utf8').includes('/certificate-courses/bohs/'));
assert(!fs.readFileSync('certification-pathways/industrial-hygiene/index.html','utf8').includes('/certificate-courses/bohs/'));
assert(!fs.readFileSync('certificate-courses/bohs/index.html','utf8').includes('Build knowledge of workplace exposures'));
assert(fs.readFileSync('certificate-courses/bohs/index.html','utf8').includes('M507'));
{const h=fs.readFileSync('certificate-courses/index.html','utf8'); for(const r of ['/certificate-courses/level-3/','/certificate-courses/level-6/','/certificate-courses/membership-pathways/']) assert(h.includes(`href="${r}"`),'stage link '+r);}
{const h=fs.readFileSync('certificate-courses/iosh/index.html','utf8'); assert(h.indexOf('id="iosh-certificate"')<h.indexOf('id="iosh-diploma"'),'IOSH Level 3 card first');}
for(const p of ['terms','privacy','refunds']){const h=fs.readFileSync(p+'.html','utf8'); assert(h.includes(`rel="canonical" href="https://iparkar.com/${p}"`),p+': canonical'); assert(!/href="[^"]*\.html"/.test(h),p+': .html link');}
assert(!fs.readFileSync('live-quiz/index.html','utf8').includes('<iframe')); // click-to-load only
assert.equal((fs.readFileSync('sitemap.xml','utf8').match(/<loc>/g)||[]).length,50);
{const sm=fs.readFileSync('sitemap.xml','utf8'); for(const p of newPages) assert(sm.includes(`<loc>https://iparkar.com/${p.replace(/index\.html$/,'')}</loc>`),'sitemap '+p);}
// Resources overview links to all four courses and both resource pages; practice overview lists all seven packages.
{const h=fs.readFileSync('resources/index.html','utf8'); for(const r of ['/resources/study-courses/asp/','/resources/study-courses/csp/','/resources/study-courses/cih/','/resources/study-courses/pmp/','/resources/sat/','/resources/occupational-hygiene/','/resources/reference-books/','/resources/learning-resources/']) assert(h.split('<main')[1].includes(`href="${r}"`),'resources overview → '+r);
{const h=fs.readFileSync('resources/index.html','utf8'); assert(h.includes('id="free-oh"')&&h.includes('href="https://app.iparkar.com/free/ohf"'),'resources → free OH course card');}
 for(const id of ['study-courses','study-guides','free-courses']) assert(h.includes(`id="${id}"`),'old anchor #'+id);}
{const h=fs.readFileSync('practice-exams/index.html','utf8').split('<main')[1]; for(const c of ['asp','csp','cih','ges-epi','qep','cit','pmp']) assert(h.includes(`href="/practice-exams/${c}/"`),'practice overview → '+c); assert(h.includes('id="sample"'));}
// PMP practice exam: on sale at the ASP/CSP exam-tier prices, buying through app.iparkar.com/courses/PMP?plan=<days>.
{const h=fs.readFileSync('practice-exams/pmp/index.html','utf8').split('<main')[1].split('</main>')[0]; assert(!h.includes('Coming soon'),'PMP practice: no longer coming soon'); assert(/app\.iparkar\.com\/courses\/PMP/.test(h),'PMP practice: buy link');
 const o=fs.readFileSync('practice-exams/index.html','utf8'); assert(/app\.iparkar\.com\/courses\/PMP/i.test(o),'PMP practice checkout on overview');}
// Study courses and practice exams keep separate destinations and product identifiers.
{const h=fs.readFileSync('resources/study-courses/pmp/index.html','utf8'); assert(h.includes('https://app.iparkar.com/learn/pmp-sps/buy')); assert(h.includes('data-local-price="PMP-SPS" data-usd="299"')); assert(h.includes('35-hour')); assert(h.includes('3 Days Free Trial')&&!h.includes('7 Days Free Trial'),'PMP: 3-day trial'); assert(fs.readFileSync('resources/study-courses/asp/index.html','utf8').includes('7 Days Free Trial'),'ASP keeps 7 days');
 for(const c of ['asp','csp']){const x=fs.readFileSync(`resources/study-courses/${c}/index.html`,'utf8'); assert(x.includes(`https://app.iparkar.com/learn/${c}-sps/buy`));}
 for(const c of ['ASP','CSP','CIH','QEP','CIT']){const x=fs.readFileSync(`practice-exams/${c.toLowerCase()}/index.html`,'utf8'); assert(x.includes(`https://app.iparkar.com/courses/${c}?plan=90`),c);}
 assert(fs.readFileSync('practice-exams/ges-epi/index.html','utf8').includes('https://app.iparkar.com/courses/EPI?plan=180'));}
for(const p of ['terms.html','privacy.html','refunds.html','404.html']){const h=fs.readFileSync(p,'utf8'); assert(h.includes('data-nav-toggle')&&h.includes('src="/nav.js"'),p+': shared header');}
// Search metadata: descriptions fit, legal pages have one, no page says "coming soon" for a product on sale, and no page skips H2.
for(const p of [...pages,'terms.html','privacy.html','refunds.html']){const h=fs.readFileSync(p,'utf8'); const d=h.match(/name="description" content="([^"]+)"/); assert(d&&d[1].replace(/&amp;/g,'&').length<=160,p+': description missing or over 160 characters'); assert(!/coming soon/i.test(d[1]),p+': description says coming soon'); assert(/<h2\b/.test(h),p+': no H2');}
console.log('Passed: '+pages.length+' pages checked for titles, descriptions, H1s, canonical links, structured data and local links; legal pages use clean canonical URLs.');
// CIH study course (CIH SPS Course/CLAUDE.md §12): page, links from the study-courses grid, the CIH practice exam and the CIH pathway card.
{const h=fs.readFileSync('resources/study-courses/cih/index.html','utf8');
 assert(h.includes('<title>CIH Self Paced Study Course | CIH® exam preparation | iParkar Learning</title>'),'CIH course title');
 assert(h.includes('data-local-price="SPS"') && h.includes('Board for Global EHS Credentialing (BGC)'),'CIH price and BGC mark');
 assert((h.match(/class="module-list__num"/g)||[]).length===17,'CIH outline has 17 modules');
 for (const f of ['resources/study-courses/index.html','practice-exams/cih/index.html','certification-pathways/industrial-hygiene/cih/index.html'])
   assert(fs.readFileSync(f,'utf8').split('<main')[1].includes('href="/resources/study-courses/cih/"'), f+' → CIH course');
 assert(fs.readFileSync('sitemap.xml','utf8').includes('https://iparkar.com/resources/study-courses/cih/'),'sitemap has CIH course');}

// Course pages (Dec 2026): every course page must be indexable (no noindex, canonical, in the sitemap) and carry schema.org Course data.
{
  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  const coursePages = ['resources/study-courses/asp/','resources/study-courses/csp/','resources/study-courses/cih/','resources/study-courses/pmp/','resources/sat/','resources/occupational-hygiene/',
    'practice-exams/asp/','practice-exams/csp/','practice-exams/cih/','practice-exams/ges-epi/','practice-exams/qep/','practice-exams/cit/','practice-exams/pmp/'];
  for (const p of coursePages) {
    const h = fs.readFileSync(p + 'index.html', 'utf8');
    assert.ok(!/noindex/i.test(h), `${p}: must not be noindex`);
    assert.ok(h.includes(`<link rel="canonical" href="https://iparkar.com/${p}">`), `${p}: canonical`);
    assert.ok(sitemap.includes(`<loc>https://iparkar.com/${p}</loc>`), `${p}: in sitemap.xml`);
    const type = p.startsWith('practice-exams/') ? 'Product' : 'Course'; // question banks are Products; taught courses are Courses
    assert.ok(h.includes(`"@type":"${type}"`), `${p}: ${type} structured data`);
    if (type === 'Product') assert.ok(!h.includes('"@type":"Course"'), `${p}: a practice exam is not a Course`);
  }
  console.log(`Passed: ${coursePages.length} course pages are indexable and carry Course or Product structured data.`);
}
// Free B2 English practice tests (Dec 2026): links from the overviews, header photo, and the independence note.
{
  const p = 'practice-exams/english-b2/', h = fs.readFileSync(p + 'index.html', 'utf8'), main = h.split('<main')[1];
  for (const f of ['index.html', 'resources/index.html', 'practice-exams/index.html']) assert.ok(fs.readFileSync(f, 'utf8').split('<main')[1].includes(`href="/${p}"`), `${f} → English tests`);
  assert.ok(main.includes('https://app.iparkar.com/english"') && main.includes('https://app.iparkar.com/signup?next=%2Fenglish"'), 'English: app links');
  assert.ok(main.includes('https://app.iparkar.com/english/practice"'), 'English: link to the practice modules');
  assert.ok(main.includes('not produced or endorsed by PSI Services'), 'English: independence note');
  assert.match(main, /<img src="[^"]+" alt="[^"]{20,}" width="\d+" height="\d+"/, 'English: header photo with alt text and size');
  const image = h.match(/property="og:image" content="https:\/\/iparkar\.com\/([^"]+)"/)[1]; assert.ok(fs.existsSync(image), 'English: og:image file');
  for (const m of main.matchAll(/srcset="([^"]+)"/g)) for (const c of m[1].split(',')) assert.ok(fs.existsSync(c.trim().split(' ')[0].slice(1)), `English: missing ${c}`);
  console.log('Passed: English practice tests page.');
}
