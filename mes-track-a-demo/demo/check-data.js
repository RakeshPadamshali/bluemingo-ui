/* Data consistency guard for MES_DATA.
   Run: node check-data.js      (exits non-zero on any failure)
   Added after a slab recorded at 26.4 MT / 210 x 1250 x 9200 mm turned out to be
   physically ~19 MT. Width was the wrong figure; this stops it coming back. */
global.window = {};
require('./assets/mes-data.js');
const D = global.window.MES_DATA;
const STEEL = 7.85;                              // t/m3
let fail = 0;
const ok = (label, cond, detail) => {
  console.log('  ' + (cond ? 'PASS' : 'FAIL') + '  ' + label + (detail ? '   ' + detail : ''));
  if (!cond) fail++;
};

console.log('\n[slab geometry vs weight]');
const sl = D.schedule.slab;
const perM = sl.thk / 1000 * sl.width / 1000 * STEEL;
ok('schedule slab section declared', sl.thk > 0 && sl.width > 0, sl.thk + ' x ' + sl.width + ' mm -> ' + perM.toFixed(3) + ' MT/m');
D.hsmInv.forEach(r => {
  const calc = r.wt / (r.thk / 1000 * r.width / 1000 * STEEL) * 1000;
  const dev = Math.abs(100 * (calc - r.len) / r.len);
  ok(r.id + ' length matches its weight', dev <= 2, r.wt + ' MT, stated ' + r.len + ' mm, physics ' + calc.toFixed(0) + ' mm (' + dev.toFixed(1) + '%)');
});
D.slabs.forEach(s => {
  const m = /(\d+)\s*\u00d7\s*(\d+)\s*\u00d7\s*(\d+)/.exec(s.size);
  if (!m) return ok(s.id + ' section parses', false, s.size);
  const calc = s.wt / (+m[1] / 1000 * +m[2] / 1000 * STEEL) * 1000;
  const dev = Math.abs(100 * (calc - +m[3]) / +m[3]);
  ok(s.id + ' section matches its weight', dev <= 2, s.size + ' vs ' + s.wt + ' MT (' + dev.toFixed(1) + '%)');
});
const inv = D.hsmInv.find(r => r.id === D.slabs[0].id);
ok('hsmInv and slabs agree on the shared slab', inv && inv.wt === D.slabs[0].wt && D.slabs[0].size.indexOf(String(inv.width)) > -1);

console.log('\n[roll-down: slab -> coil]');
const src = D.hsmInv.find(r => r.id === D.coil.fromSlab);
ok('coil names a slab that exists', !!src, D.coil.fromSlab);
if (src) {
  const yld = 100 * D.coil.wt / src.wt;
  ok('coil is lighter than its slab', D.coil.wt < src.wt, src.wt + ' MT -> ' + D.coil.wt + ' MT (' + yld.toFixed(1) + '% yield)');
  ok('mill yield is plausible (94-100%)', yld >= 94 && yld <= 100, yld.toFixed(1) + '%');
  const cw = parseInt(D.coil.width, 10);
  const red = src.width - cw;
  ok('width reduction is within a sizing press (<= 500 mm)', red >= 0 && red <= 500,
     'slab ' + src.width + ' mm -> coil ' + cw + ' mm (' + red + ' mm reduction)');
}

console.log('\n[heat roster]');
ok('every past heat has a PDO', D.heatHistory.every(x => x.pdo && x.pdo.tapWt != null), D.heatHistory.length + ' heats');
ok('every practice grade is a known grade', Object.keys(D.bofPractice).every(g => !!D.gradeSpecs[g]));
ok('every scheduled heat has a practice', D.schedule.heats.every(x => !!D.bofPractice[x.grade]));
ok('current heat is in the schedule', D.schedule.heats.some(x => x.no === D.heat.no), D.heat.no);

console.log('\n' + (fail ? fail + ' FAILURE(S)' : 'all data checks pass') + '\n');
process.exit(fail ? 1 : 0);
