/* ══ Núcleo de la 8264: juegos en forma normal, por turnos y cooperativos. Coaliciones como máscaras de bits. Lógica pura. ══ */
/* bimatriz 2×2: J[i][j] = [pago fila, pago columna] */
const purosNash = J => [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([i, j]) => J[i][j][0] >= J[1 - i][j][0] && J[i][j][1] >= J[i][1 - j][1]);
/* p: probabilidad de la fila 1 que deja indiferente a la columna; q: de la columna 1 que deja indiferente a la fila */
function mixto(J) { const dq = J[0][0][0] - J[0][1][0] - J[1][0][0] + J[1][1][0], dp = J[0][0][1] - J[1][0][1] - J[0][1][1] + J[1][1][1]; if (!dq || !dp) return null; const q = (J[1][1][0] - J[0][1][0]) / dq, p = (J[1][1][1] - J[1][0][1]) / dp; return p > 0 && p < 1 && q > 0 && q < 1 ? {p, q, vf: q * J[0][0][0] + (1 - q) * J[0][1][0], vc: p * J[0][0][1] + (1 - p) * J[1][0][1]} : null; }
/* entrada: no entrar da [0, M]; si entra, el titular elige guerra [ge, gt] o reparto [re, rt] */
function entrada(s) { const guerra = s.gt > s.rt; const pago = guerra ? [s.ge, s.gt] : [s.re, s.rt]; const entra = pago[0] > 0; return {guerra, entra, pago: entra ? pago : [0, s.M]}; }
const nb = m => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };
const fact = n => n < 2 ? 1 : n * fact(n - 1);
const sumaS = (x, S0) => x.reduce((s, v, i) => s + (S0 >> i & 1 ? v : 0), 0);
function shapley(v, n) { return Array.from({length: n}, (_x, i) => { let s = 0; for (let m = 0; m < 1 << n; m++) if (!(m >> i & 1)) s += fact(nb(m)) * fact(n - nb(m) - 1) / fact(n) * (v[m | 1 << i] - v[m]); return s; }); }
const banzhaf = (v, n) => Array.from({length: n}, (_x, i) => { let s = 0; for (let m = 0; m < 1 << n; m++) if (!(m >> i & 1)) s += v[m | 1 << i] - v[m]; return s; });
const marginales = (v, o) => { let m = 0; const x = []; o.forEach(i => { x[i] = v[m | 1 << i] - v[m]; m |= 1 << i; }); return x; };
const permuta = a => a.length < 2 ? [a] : a.flatMap((x, i) => permuta([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
/* excesos de las coaliciones propias: v(S) − x(S); en el núcleo ninguno es positivo */
const excesos = (v, n, x) => Array.from({length: (1 << n) - 2}, (_e, k) => v[k + 1] - sumaS(x, k + 1));
const enNucleo = (v, n, x) => Math.abs(suma(x) - v[(1 << n) - 1]) < 1e-6 && excesos(v, n, x).every(e => e <= 1e-6);
/* tres jugadores: v = [0, A, B, AB, C, AC, BC, ABC] */
const nucleoVacio3 = v => { const V = v[7]; return V < v[1] + v[2] + v[4] - 1e-9 || V < v[3] + v[4] - 1e-9 || V < v[5] + v[2] - 1e-9 || V < v[6] + v[1] - 1e-9 || V < (v[3] + v[5] + v[6]) / 2 - 1e-9; };
const convexo = (v, n) => { for (let a = 0; a < 1 << n; a++) for (let b = 0; b < 1 << n; b++) if (v[a] + v[b] > v[a | b] + v[a & b] + 1e-9) return false; return true; };
/* nucléolo con tres jugadores: minimiza lexicográficamente los excesos ordenados, afinando la malla */
function nucleolo3(v) {
  const V = v[7], cmp = (a, b) => { for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-7) return a[i] - b[i]; return 0; };
  let c = [(V + 2 * v[1] - v[2] - v[4]) / 3, (V + 2 * v[2] - v[1] - v[4]) / 3], h = Math.max(1, V) / 2, m = null; const ev = (a, b) => ({x: [a, b, V - a - b], e: excesos(v, 3, [a, b, V - a - b]).sort((p, q) => q - p)});
  m = ev(...c); for (let k = 0; k < 200 && h > 1e-7; k++) { let s = false; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const q = ev(c[0] + i * h / 4, c[1] + j * h / 4); if (q.x[0] >= v[1] - 1e-9 && q.x[1] >= v[2] - 1e-9 && q.x[2] >= v[4] - 1e-9 && cmp(q.e, m.e) < 0) { m = q; s = true; } } c = [m.x[0], m.x[1]]; if (!s) h /= 2; } return m.x;
}
/* bancarrota */
const cea = (E, d) => { let lo = 0, hi = Math.max(...d); for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; suma(d.map(x => Math.min(x, m))) < E ? lo = m : hi = m; } return d.map(x => Math.min(x, hi)); };
const cel = (E, d) => { const p = cea(suma(d) - E, d); return d.map((x, i) => x - p[i]); };
const REGLA = {prop: (E, d) => d.map(x => x * E / suma(d)), cea, cel, talmud: (E, d) => { const m = d.map(x => x / 2), M = suma(m); return E <= M ? cea(E, m) : cel(E - M, m).map((x, i) => x + m[i]); }};
const juegoBanc = (E, d) => Array.from({length: 1 << d.length}, (_x, S0) => Math.max(0, E - suma(d) + sumaS(d, S0)));
/* votación ponderada */
const juegoVoto = (q, w) => Array.from({length: 1 << w.length}, (_x, S0) => sumaS(w, S0) >= q ? 1 : 0);
/* aeropuerto: cada uno necesita c[i] de pista; Shapley = repartir cada tramo entre quienes lo usan */
const juegoAero = c => Array.from({length: 1 << c.length}, (_x, S0) => Math.max(0, ...c.filter((_v, i) => S0 >> i & 1)));
function aeropuerto(c) { const o = [...new Set(c)].sort((a, b) => a - b); return c.map(v => { let p = 0, s = 0; o.forEach(t => { if (t <= v) s += (t - p) / c.filter(z => z >= t).length; p = t; }); return s; }); }
/* red: P[0] es la fuente. Prim desde la fuente; Bird: cada nodo paga la arista por la que se conecta */
function prim(D, S0 = null) { const n = D.length, V = S0 || Array.from({length: n - 1}, (_x, i) => i + 1), dentro = [0], fuera = V.slice(), ar = []; while (fuera.length) { let b = null; dentro.forEach(a => fuera.forEach(c => { if (!b || D[a][c] < b.d) b = {a, c, d: D[a][c]}; })); ar.push(b); dentro.push(b.c); fuera.splice(fuera.indexOf(b.c), 1); } return {ar, coste: suma(ar.map(e => e.d))}; }
const bird = D => { const x = new Array(D.length - 1).fill(0); prim(D).ar.forEach(e => { x[e.c - 1] = e.d; }); return x; };
const juegoRed = D => Array.from({length: 1 << (D.length - 1)}, (_x, S0) => S0 ? prim(D, Array.from({length: D.length - 1}, (_y, i) => i + 1).filter(i => S0 >> (i - 1) & 1)).coste : 0);
const establecoste = (c, n, x) => excesos(c, n, x).every(e => e >= -1e-6);
/* atribución: modelo de precio con interacción; v(S) = predicción fijando S y promediando el resto (variables independientes) */
const MOD = {b0: 60, b: [2, 20, 30], mu: [80, 0.5, 0.4]};
const precioMod = (x, g) => MOD.b0 + suma(x.map((v, i) => MOD.b[i] * v)) + g * x[1] * x[2];
const juegoSHAP = (x, g) => Array.from({length: 8}, (_x, S0) => precioMod(x.map((v, i) => S0 >> i & 1 ? v : MOD.mu[i]), g));   // con independencia, el promedio de un producto es el producto de medias
/* recorta el triángulo con x(S) ≥ v(S) para las seis coaliciones propias */
function poliNucleo(v) { const V = v[7]; let P = [[V, 0, 0], [0, V, 0], [0, 0, V]]; for (let m = 1; m < 7; m++) { const g = x => sumaS(x, m) - v[m], Q = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], ga = g(a), gb = g(b); if (ga >= -1e-9) Q.push(a); if ((ga > 1e-9 && gb < -1e-9) || (ga < -1e-9 && gb > 1e-9)) { const t = ga / (ga - gb); Q.push(a.map((z, k) => z + t * (b[k] - z))); } }); P = Q; if (!P.length) break; } return P; }
