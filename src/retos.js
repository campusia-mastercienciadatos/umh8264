/* ══ Generadores de retos de la 8264. ══ */
const PLANTILLAS = {nash: ['puros', 'mejor', 'mixto', 'valor'], turnos: ['induccion', 'pago', 'espera', 'corte'], nucleo: ['estable', 'exceso', 'minimo', 'vacio'], shapley: ['marginal', 'tres', 'aero', 'falta'], bancarrota: ['prop', 'cea', 'cel', 'talmud'], votos: ['pivote', 'critico', 'indice', 'nulo'], red: ['arbol', 'bird', 'ahorro', 'separa'], atribucion: ['suma', 'lineal', 'interac', 'ordenes']};
const TEMA_PL = {nash: _tm('A1', PLANTILLAS.nash), turnos: _tm('A2', PLANTILLAS.turnos), nucleo: _tm('B1', PLANTILLAS.nucleo), shapley: _tm('B2', PLANTILLAS.shapley), bancarrota: _tm('B3', PLANTILLAS.bancarrota), votos: _tm('B4', PLANTILLAS.votos), red: _tm('C1', PLANTILLAS.red), atribucion: _tm('C2', PLANTILLAS.atribucion)};
const ABC = 'ABCDEFGH', nomS = m => ABC.split('').filter((_c, i) => m >> i & 1).join('');
const vTxt = v => v.map((x, m) => m ? `v(${nomS(m)}) = ${x}` : '').filter(Boolean).join(', ');
const jTxt = J => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => `(${['X', 'Y'][i]}, ${['I', 'D'][j]}) → (${J[i][j].join('; ')})`).join(', ');
const jReto = r => { for (;;) { const J = [0, 1].map(() => [0, 1].map(() => [entre(r, 0, 9), entre(r, 0, 9)])); if (J[0][0][0] !== J[1][0][0] && J[0][1][0] !== J[1][1][0] && J[0][0][1] !== J[0][1][1] && J[1][0][1] !== J[1][1][1]) return J; } };
const v3 = r => { const a = [entre(r, 0, 3) * 6, entre(r, 0, 3) * 6, entre(r, 0, 3) * 6], p = (i, j) => a[i] + a[j] + entre(r, 1, 5) * 6, AB = p(0, 1), AC = p(0, 2), BC = p(1, 2); return [0, a[0], a[1], AB, a[2], AC, BC, Math.max(AB + a[2], AC + a[1], BC + a[0]) + entre(r, 1, 5) * 6]; };
const ordTxt = o => o.map(i => ABC[i]).join(', ');
const GEN = {
  nash: {
    pre: r => { const O = LABS.nash.op, a = entre(r, 3, 5), t0 = a + entre(r, 1, 3), c = entre(r, 1, 2); return {tipo: 'om', ...om(r, O.peor, [O.coop, O.ninguno, O.dos]), a: [a, t0, c], solA: [t0, a, c], clave: [O.peor], data: {a, t0, c}}; },
    puros: r => { const J = jReto(r), N = purosNash(J); return {tipo: 'num', ok: N.length, tolAbs: 0.01, a: [jTxt(J)], solA: [N.length ? N.map(([i, j]) => `(${['X', 'Y'][i]}, ${['I', 'D'][j]})`).join(', ') : LABS.nash.op.nin, N.length], data: {J}}; },
    mejor: r => { const J = jReto(r), j = entre(r, 0, 1), k = J[0][j][0] > J[1][j][0] ? 0 : 1; return {tipo: 'om', ...om(r, ['X', 'Y'][k], [['X', 'Y'][1 - k], LABS.nash.op.igual]), a: [jTxt(J), ['I', 'D'][j]], solA: [J[0][j][0], J[1][j][0], ['X', 'Y'][k]], data: {J, j}}; },
    mixto: r => { let J, m; do { J = jReto(r); m = mixto(J); } while (!m || purosNash(J).length); return {tipo: 'num', ok: m.p, tolAbs: 0.011, a: [jTxt(J)], solA: [J[0][0][1], J[1][0][1], J[0][1][1], J[1][1][1], fx(m.p, 3)], numeros: [m.p], data: {J}}; },
    valor: r => { const q = entre(r, 1, 9) / 10, a = entre(r, 0, 9), b = entre(r, 0, 9), x = q * a + (1 - q) * b; return {tipo: 'num', ok: x, tolAbs: 0.02, a: [num2(q), a, b], solA: [num2(q), a, num2(R2(1 - q)), b, num2(R2(x))], numeros: [x], data: {q, a, b}}; }
  },
  turnos: {
    pre: r => { const O = LABS.turnos.op, g = entre(r, 1, 4); return {tipo: 'om', ...om(r, O.nocreible, [O.creible, O.depende, O.siempre]), a: [g, g + entre(r, 2, 5)], solA: [g], clave: [O.nocreible], data: {g}}; },
    induccion: r => { const O = LABS.turnos.op, s = turnoReto(r), e = entrada(s), k = !e.entra ? 0 : e.guerra ? 2 : 1, B = [O.fuera, O.reparto, O.guerra]; return {tipo: 'om', ...om(r, B[k], B.filter((_b, i) => i !== k)), a: tA(s), solA: [s.gt, s.rt, e.guerra ? O.elGuerra : O.elReparto, e.guerra ? s.ge : s.re, B[k]], data: {s}}; },
    pago: r => { const O = LABS.turnos.op, s = turnoReto(r), e = entrada(s); return {tipo: 'num', ok: e.pago[1], tolAbs: 0.01, a: tA(s), solA: [e.guerra ? O.elGuerra : O.elReparto, e.entra ? O.entra : O.noentra, e.pago[1]], numeros: [e.pago[1]], data: {s}}; },
    espera: r => { const p = entre(r, 1, 9) / 10, g = entre(r, 2, 10), b = entre(r, 2, 12), x = (1 - p) * b - p * g; return {tipo: 'num', ok: x, tolAbs: 0.02, a: [num2(p), g, b], solA: [num2(R2(1 - p)), b, num2(p), g, num2(R2(x))], numeros: [x], data: {p, g, b}}; },
    corte: r => { const g = entre(r, 2, 10), b = entre(r, 2, 12), x = b / (b + g); return {tipo: 'num', ok: x, tolAbs: 0.011, a: [g, b], solA: [b, g, fx(x, 3)], numeros: [x], data: {g, b}}; }
  },
  nucleo: {
    pre: r => { const O = LABS.nucleo.op, V = entre(r, 6, 20) * 10; return {tipo: 'om', ...om(r, O.vacio, [O.igual, O.uno, O.todo]), a: [V], solA: [V, V / 2 % 1 ? num2(V / 2) : V / 2, num2(1.5 * V)], clave: [O.vacio], data: {V}}; },
    estable: r => { const O = LABS.nucleo.op, si = r() < 0.5; let v, x, k = 0; do { v = v3(r); const a = entre(r, 0, v[7] / 6) * 6, b = entre(r, 0, (v[7] - a) / 6) * 6; x = [a, b, v[7] - a - b]; } while (enNucleo(v, 3, x) !== si && ++k < 4000); const E = excesos(v, 3, x), m = E.indexOf(Math.max(...E)) + 1; return {tipo: 'vf', ok: enNucleo(v, 3, x), a: [vTxt(v), x.join('; ')], solA: [nomS(m), sumaS(x, m), v[m], enNucleo(v, 3, x) ? O.si : O.no], data: {v, x}}; },
    exceso: r => { const v = v3(r), a = entre(r, 1, 8) * 3, b = entre(r, 1, 8) * 3, s = elige(r, [3, 5, 6]), x = [a, b, v[7] - a - b]; return {tipo: 'num', ok: v[s] - sumaS(x, s), tolAbs: 0.01, a: [nomS(s), v[s], x.join('; ')], solA: [v[s], sumaS(x, s) < 0 ? `(${sumaS(x, s)})` : sumaS(x, s), v[s] - sumaS(x, s)], numeros: [v[s] - sumaS(x, s)], data: {v, x, s}}; },
    minimo: r => { let q; do { q = [entre(r, 4, 12) * 10, entre(r, 4, 12) * 10, entre(r, 4, 12) * 10]; } while (Math.max(...q) > suma(q) / 2); return {tipo: 'num', ok: suma(q) / 2, tolAbs: 0.01, a: q, solA: [...q, suma(q) / 2], numeros: [suma(q) / 2], data: {q}}; },
    vacio: r => { const O = LABS.nucleo.op, c = entre(r, 4, 12) * 10, si = r() < 0.5, V = si ? Math.round(1.5 * c - entre(r, 1, 4) * 5) : Math.round(1.5 * c + entre(r, 0, 4) * 5); return {tipo: 'vf', ok: si, a: [c, V], solA: [num2(1.5 * c), V, si ? O.vac : O.novac], data: {c, V}}; }
  },
  shapley: {
    pre: r => { const O = LABS.shapley.op, k = entre(r, 10, 60, 5); return {tipo: 'om', ...om(r, O.solo, [O.media, O.cero, O.mas]), a: [k], solA: [k], clave: [O.solo], data: {k}}; },
    marginal: r => { const v = v3(r), o = mezcla([0, 1, 2], r), k = entre(r, 1, 2), i = o[k], m = o.slice(0, k).reduce((s, j) => s | 1 << j, 0); return {tipo: 'num', ok: v[m | 1 << i] - v[m], tolAbs: 0.01, a: [vTxt(v), ordTxt(o), ABC[i]], solA: [nomS(m | 1 << i), v[m | 1 << i], nomS(m), v[m], v[m | 1 << i] - v[m]], data: {v, o, k}}; },
    tres: r => { const v = v3(r), x = shapley(v, 3), i = entre(r, 0, 2), M = permuta([0, 1, 2]).map(o => marginales(v, o)[i]); return {tipo: 'num', ok: x[i], tolAbs: 0.02, a: [vTxt(v), ABC[i]], solA: [M.join(' + '), num2(R3(x[i]))], numeros: [x[i]], data: {v, i}}; },
    aero: r => { const a = entre(r, 2, 6) * 6, b = a + entre(r, 1, 5) * 6, c = b + entre(r, 1, 5) * 6, i = entre(r, 1, 2), x = aeropuerto([a, b, c]); return {tipo: 'num', ok: x[i], tolAbs: 0.02, a: [a, b, c, ABC[i]], solA: i === 1 ? [`${a}/3 + ${b - a}/2`, num2(R2(x[1]))] : [`${a}/3 + ${b - a}/2 + ${c - b}`, num2(R2(x[2]))], numeros: [x[i]], data: {c: [a, b, c], i}}; },
    falta: r => { const V = entre(r, 100, 300, 10), a = entre(r, 20, 60, 5), b = entre(r, 10, 40, 5); return {tipo: 'num', ok: V - a - b, tolAbs: 0.01, a: [V, a, b], solA: [V, a, b, V - a - b], numeros: [V - a - b], data: {V, a, b}}; }
  },
  bancarrota: {
    pre: r => { const O = LABS.bancarrota.op, d = [entre(r, 1, 3) * 100, entre(r, 5, 9) * 100]; return {tipo: 'om', ...om(r, O.cea, [O.cel, O.prop, O.da]), a: [d[0], d[1], (d[0] * 2 + 50)], clave: [O.cea], data: {d}}; },
    prop: r => { const d = bancReto(r), E = entre(r, 2, 8) * 50, i = entre(r, 0, 2), x = REGLA.prop(E, d)[i]; return {tipo: 'num', ok: x, tolAbs: 0.1, a: [E, d.join('; '), ABC[i]], solA: [d[i], suma(d), E, num2(R2(x))], numeros: [x], data: {d, E, i}}; },
    cea: r => { const {d, E} = bancE(r, 'cea'), x = cea(E, d); return {tipo: 'num', ok: x[2], tolAbs: 0.1, a: [E, d.join('; ')], solA: [lst(x, 2), num2(R2(x[2]))], numeros: [x[2]], data: {d, E}}; },
    cel: r => { const {d, E} = bancE(r, 'cel'), x = cel(E, d); return {tipo: 'num', ok: x[2], tolAbs: 0.1, a: [E, d.join('; ')], solA: [suma(d) - E, lst(d.map((v, i) => v - x[i]), 2), num2(R2(x[2]))], numeros: [x[2]], data: {d, E}}; },
    talmud: r => { const O = LABS.bancarrota.op, {d, E} = bancE(r, 'talmud'), x = REGLA.talmud(E, d), M = suma(d) / 2; return {tipo: 'num', ok: x[0], tolAbs: 0.1, a: [E, d.join('; ')], solA: [M, E <= M ? O.bajo : O.alto, lst(x, 2), num2(R2(x[0]))], numeros: [x[0]], data: {d, E}}; }
  },
  votos: {
    pre: r => { const O = LABS.votos.op, k = entre(r, 1, 9); return {tipo: 'om', ...om(r, O.igual, [O.menos, O.nada, O.prop]), a: [50 - k + 0, 49 - 0, k + 1 - 0, 51], solA: [k + 1], clave: [O.igual], data: {k}}; },
    pivote: r => { const {q, w} = votoReto(r, 4), o = mezcla([0, 1, 2, 3], r); let s = 0, p = -1; o.forEach(i => { s += w[i]; if (p < 0 && s >= q) p = i; }); let ac = 0; const t0 = o.map(i => ac += w[i]); return {tipo: 'om', ...om(r, ABC[p], [0, 1, 2, 3].filter(i => i !== p).map(i => ABC[i])), a: [q, w.join('; '), ordTxt(o)], solA: [t0.join(', '), q, ABC[p]], data: {q, w, o}}; },
    critico: r => { const {q, w} = votoReto(r, 3), i = entre(r, 0, 2), v = juegoVoto(q, w), C = [1, 2, 3, 4, 5, 6, 7].filter(m => m >> i & 1 && v[m] && !v[m & ~(1 << i)]); return {tipo: 'num', ok: C.length, tolAbs: 0.01, a: [q, w.join('; '), ABC[i]], solA: [C.length ? C.map(nomS).join(', ') : LABS.votos.op.ninguna, C.length], data: {q, w, i}}; },
    indice: r => { const {q, w} = votoReto(r, 3), i = entre(r, 0, 2), v = juegoVoto(q, w), x = 100 * shapley(v, 3)[i], n = permuta([0, 1, 2]).filter(o => marginales(v, o)[i] === 1).length; return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [q, w.join('; '), ABC[i]], solA: [n, fx(x, 1)], numeros: [x], data: {q, w, i}}; },
    nulo: r => { const O = LABS.votos.op, si = r() < 0.5; let q, w, b; do { ({q, w} = votoReto(r, 3)); b = shapley(juegoVoto(q, w), 3)[2] === 0; } while (b !== si); return {tipo: 'vf', ok: si, a: [q, w.join('; ')], solA: [si ? O.esnulo : O.nonulo], data: {q, w}}; }
  },
  red: {
    pre: r => { const O = LABS.red.op, n = entre(r, 4, 12); return {tipo: 'om', ...om(r, O.estable, [O.inestable, O.igual, O.nose]), a: [n], solA: [n], clave: [O.estable], data: {n}}; },
    arbol: r => { const D = redReto(r), p = prim(D); return {tipo: 'num', ok: p.coste, tolAbs: 0.01, a: redTxt(D), solA: [p.ar.map(e => `${nR(e.a)}–${nR(e.c)} (${e.d})`).join(', '), p.coste], numeros: [p.coste], data: {D}}; },
    bird: r => { const D = redReto(r), x = bird(D), i = entre(r, 0, 2), p = prim(D); return {tipo: 'num', ok: x[i], tolAbs: 0.01, a: [...redTxt(D), ABC[i]], solA: [p.ar.map(e => `${nR(e.a)}–${nR(e.c)} (${e.d})`).join(', '), ABC[i], x[i]], numeros: [x[i]], data: {D, i}}; },
    ahorro: r => { const D = redReto(r), s = D[0][1] + D[0][2] + D[0][3], c = prim(D).coste; return {tipo: 'num', ok: s - c, tolAbs: 0.01, a: redTxt(D), solA: [s, c, s - c], numeros: [s - c], data: {D}}; },
    separa: r => { const O = LABS.red.op, c = entre(r, 20, 60), si = r() < 0.5, a = entre(r, 5, c - 5), b = si ? c - a + entre(r, 1, 8) : c - a - entre(r, 0, 4); return {tipo: 'vf', ok: si, a: [a, b, c], solA: [a + b, c, si ? O.sale : O.queda], data: {a, b, c}}; }
  },
  atribucion: {
    pre: r => { const O = LABS.atribucion.op, m = entre(r, 150, 250, 10), p = m + entre(r, 20, 90, 5); return {tipo: 'om', ...om(r, O.dif, [O.pred, O.uno, O.error]), a: [p, m], solA: [p, m, p - m], clave: [O.dif], data: {p, m}}; },
    suma: r => { const m = entre(r, 150, 250, 10), a = entre(r, 5, 50), b = -entre(r, 5, 40), c = entre(r, 5, 30), x = m + a + b + c; return {tipo: 'num', ok: x, tolAbs: 0.01, a: [m, a, b, c], solA: [m, a, `(${b})`, c, x], numeros: [x], data: {m, a, b, c}}; },
    lineal: r => { const b = entre(r, 1, 5), m = entre(r, 60, 100, 5), x = m + elige(r, [-20, -10, 10, 20, 30, 35]), v = b * (x - m); return {tipo: 'num', ok: v, tolAbs: 0.01, a: [b, x, m], solA: [b, x, m, v], numeros: [v], data: {b, m, x}}; },
    interac: r => { const a = entre(r, 10, 40, 2), b = entre(r, 10, 40, 2), g = entre(r, 4, 30, 2), x = a + g / 2; return {tipo: 'num', ok: x, tolAbs: 0.01, a: [a, b, a + b + g], solA: [a, a + b + g, b, a + g, num2(x)], numeros: [x], data: {a, b, g}}; },
    ordenes: r => { const n = entre(r, 3, 6), S0 = r() < 0.5, x = S0 ? 2 ** n : fact(n), O = LABS.atribucion.op; return {tipo: 'num', ok: x, tolAbs: 0.01, a: [n, S0 ? O.coal : O.ord], solA: [S0 ? `2^${n}` : `${n}!`, x], data: {n, S0}}; }
  }
};
function turnoReto(r) { for (;;) { const s = {M: entre(r, 6, 15), ge: entre(r, -6, 3), gt: entre(r, 0, 9), re: entre(r, -2, 8), rt: entre(r, 0, 9)}; if (s.gt !== s.rt && s.ge && s.re) return s; } }
function tA(s) { return [s.M, s.ge, s.gt, s.re, s.rt]; }
function bancReto(r) { const a = entre(r, 1, 4) * 50, b = a + entre(r, 1, 4) * 50; return [a, b, b + entre(r, 1, 5) * 50]; }
function bancE(r, k) { for (;;) { const d = bancReto(r), E = entre(r, 2, (suma(d) - 50) / 50) * 50, x = REGLA[k](E, d); if (x.some((v, i) => Math.abs(v - REGLA.prop(E, d)[i]) > 5) && x.every(v => Math.abs(v * 3 - Math.round(v * 3)) < 1e-6)) return {d, E}; } }
function votoReto(r, n) { for (;;) { const w = Array.from({length: n}, () => entre(r, 5, 50)).sort((a, b) => b - a), q = Math.floor(suma(w) / 2) + 1; if (w[0] < q || r() < 0.15) return {q, w}; } }
function redReto(r) { for (;;) { const D = [0, 1, 2, 3].map(() => [0, 0, 0, 0]), u = eligeN(r, Array.from({length: 24}, (_x, i) => i + 4), 6); let k = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) D[i][j] = D[j][i] = u[k++]; if (prim(D).ar.some(e => e.a !== 0)) return D; } }
const nR = i => i ? ABC[i - 1] : 'F';
function redTxt(D) { const s = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) s.push(`${nR(i)}–${nR(j)} ${D[i][j]}`); return [s.join(', ')]; }
