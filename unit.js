// prova delle funzioni di conteggio, senza pagina e senza rete
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(process.argv[2], 'utf8');
const a = src.indexOf('function desYearDays'), b = src.indexOf('function desCellHtml(');
const ctx = { desAllow: () => ({ co: 30, sp: 6 }), SHIFT_YEAR: 2026, desYear: 2027, finalData: [1], buildDaysIndex: () => [],
  absCountFor: () => ({ max: { co: 30 }, allow: { co: 26 } }), desDaysOf: d => d.days, desOkOf: d => d.ok || {} };
vm.createContext(ctx); vm.runInContext(src.slice(a, b), ctx);
const days = {}; ['01-12','01-13','01-14','01-15','01-16'].forEach(k => days[k] = 'S'); days['07-01'] = 'F';
console.log('conteggio', JSON.stringify(ctx.desCount(days, 2027)), 'risolte 16/01:', JSON.stringify(ctx.desResolve(days, 2027)['01-16']));
const d = { days, ok: { '01-12': 1 } };
console.log('limiti', JSON.stringify(ctx.desLimits(d)));
const L = ctx.desLimits(d), bC = ctx.desCount(days, 2027);
const more = Object.assign({}, days, { '01-20':'S','01-21':'S','01-22':'S','01-23':'S' }); console.log('9 residue su 5 max (4 + 1 già importata):', ctx.desOverLim(bC, ctx.desCount(more, 2027), L));
const ok4 = Object.assign({}, days, { '01-20':'S' }); console.log('6 residue (5 contate):', ctx.desOverLim(bC, ctx.desCount(ok4, 2027), L));
ctx.desYear = 2026; console.log('anno 2026 (residue del 2025 non note):', JSON.stringify(ctx.desLimits(d)));
