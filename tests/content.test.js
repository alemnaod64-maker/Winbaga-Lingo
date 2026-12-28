// Checks that every lesson, grammar drill, conversation and explanation is complete. Run: node tests/content.test.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '../app/src/main/assets/www');
const src = ['course', 'course2', 'grammar', 'verbs', 'i18n'].map(f => fs.readFileSync(path.join(dir, f + '.js'), 'utf8')).join('\n');
const { COURSES, GSTEP, CSTEP, GRAMMAR, VERBS, UIT, whyIn } = new Function(src + '\nreturn { COURSES, GSTEP, CSTEP, GRAMMAR, VERBS, UIT, whyIn };')();
const bad = [], no = (ok, msg) => { if (!ok) bad.push(msg); }, ids = new Set();
for (const c of COURSES) for (const u of c.units) {
  no(!ids.has(u.id), 'double id ' + u.id); ids.add(u.id);
  const w = u.w.split('\n').map(l => l.split('|')); no(w.length === 8 && w.every(x => x.length === 4 && x.every(Boolean)), 'words ' + u.id);
  for (let k = 0; k < 4; k++) no(new Set(w.map(x => x[k])).size === 8, `repeated word ${u.id} column ${k}`);
  const s = u.s.split('\n').map(l => l.split('~')); no(s.length === 5, 'sentences ' + u.id);
  for (const x of s) { const g = x[0].split('*'); no(g.length === 3 && new Set([g[1], ...x[1].split(',')]).size === 3 && x[2], `sentence ${u.id}: ${x[0]}`); }
  const g = GSTEP[u.id].split('\n'); no(g.length === 5 && (g[0][0] === '-' || GRAMMAR.some(t => t.id === g[0])), 'grammar step ' + u.id);
  for (const l of g.slice(1)) { const [q, o, why] = l.split('|'); no(q.includes('___') && why && new Set(o.split(',')).size === 3, `drill ${u.id}: ${q}`); }
  const t = CSTEP[u.id].split('\n').map(l => l.split('~')); no(t.length === 4 && t.every(x => x.length >= 6 && new Set([x[2], x[4], x[5]]).size === 3), 'conversation ' + u.id);
}
for (const g of GRAMMAR) for (const d of g.d) no(d.o.length === 3 && whyIn(d.why, 'ti') !== d.why && whyIn(d.why, 'am') !== d.why, `untranslated: ${d.why}`);
for (const v of VERBS) no(v.pres.length === 6 && v.past.length === 6 && v.exEn, 'verb ' + v.id);
const forms = Object.fromEntries(VERBS.map(v => [v.id, v]));
no(forms.einladen.pres[1] === 'lädst ein' && forms.arbeiten.past[1] === 'arbeitetest' && forms.lesen.pres[1] === 'liest' && forms.sein.pres[4] === 'seid', 'conjugation rules');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`OK: ${ids.size} stations, ${ids.size * 5 + COURSES.length} lessons, ${GRAMMAR.length} grammar topics, ${VERBS.length} verbs`);
