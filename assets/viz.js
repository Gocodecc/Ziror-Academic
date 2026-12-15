/* ------------------------------------------------------------------
   Numbers first, sentences second.
   A real fixed-point Gram–Schmidt runs in the browser: every operation
   is rounded to b fractional bits, and we measure how far Q drifts from
   orthogonality. The chart on the page is that measurement, not a sketch.
------------------------------------------------------------------ */

/* deterministic PRNG so the page looks the same on every load */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r) {
  let u = 0, v = 0;
  while (u === 0) u = r();
  while (v === 0) v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/* quantize to b fractional bits — this is the whole simulation */
const q = (x, b) => Math.round(x * 2 ** b) / 2 ** b;

/* an n×n matrix with a chosen condition number: columns are a shared
   direction plus an independent one, then rotated. kappa ~ 1/eps. */
function matrix(n, kappa, r) {
  const eps = 1 / kappa;
  const col = () => Array.from({ length: n }, () => gauss(r));
  const base = col();
  const A = Array.from({ length: n }, () => Array(n).fill(0));
  for (let j = 0; j < n; j++) {
    const own = col();
    const mix = Math.sqrt(1 - eps * eps);
    for (let i = 0; i < n; i++) A[i][j] = mix * base[i] + eps * own[i];
  }
  return A;
}

/* classical Gram–Schmidt, every product and sum rounded to b bits.
   Returns max |QᵀQ − I| — the number a testbench usually never checks. */
function gramSchmidt(A, b) {
  const n = A.length;
  const Q = [];
  for (let j = 0; j < n; j++) {
    let v = A.map((row) => q(row[j], b));
    for (let i = 0; i < j; i++) {
      let dot = 0;
      for (let k = 0; k < n; k++) dot += q(Q[i][k], b) * q(v[k], b);
      dot = q(dot, b);
      for (let k = 0; k < n; k++) v[k] = q(v[k] - q(dot * Q[i][k], b), b);
    }
    let nrm = 0;
    for (let k = 0; k < n; k++) nrm += q(v[k] * v[k], b);
    const len = q(Math.sqrt(nrm), b);          // the sqrt that bit me
    if (!isFinite(len) || len <= 0) return 1;   // the factorisation simply failed
    Q.push(v.map((x) => q(x / len, b)));
  }
  let err = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let dot = 0;
      for (let k = 0; k < n; k++) dot += q(Q[i][k], b) * q(Q[j][k], b);
      const d = i === j ? Math.abs(dot - 1) : Math.abs(dot);
      if (d > err) err = d;
    }
  }
  return err;
}

/* the same factorisation, but it hands back Q so the page can draw the
   whole |QᵀQ − I| matrix instead of only its largest entry */
function gramSchmidtMap(A, b) {
  const n = A.length;
  const Q = [];
  for (let j = 0; j < n; j++) {
    let v = A.map((row) => q(row[j], b));
    for (let i = 0; i < j; i++) {
      let dot = 0;
      for (let k = 0; k < n; k++) dot += q(Q[i][k], b) * q(v[k], b);
      dot = q(dot, b);
      for (let k = 0; k < n; k++) v[k] = q(v[k] - q(dot * Q[i][k], b), b);
    }
    let nrm = 0;
    for (let k = 0; k < n; k++) nrm += q(v[k] * v[k], b);
    const len = q(Math.sqrt(nrm), b);
    if (!isFinite(len) || len <= 0) return null;
    Q.push(v.map((x) => q(x / len, b)));
  }
  const E = [];
  let err = 0;
  for (let i = 0; i < n; i++) {
    E.push([]);
    for (let j = 0; j < n; j++) {
      let dot = 0;
      for (let k = 0; k < n; k++) dot += q(Q[i][k], b) * q(Q[j][k], b);
      const d = i === j ? Math.abs(dot - 1) : Math.abs(dot);
      E[i].push(d);
      if (d > err) err = d;
    }
  }
  return { err: Math.min(1, err), E };
}

/* worst case over the SAME few matrices at every bit width — otherwise
   the curve compares different problems at different precisions */
function sweep(kappa, bits, trials = 5) {
  const mats = [];
  for (let t = 0; t < trials; t++) mats.push(matrix(8, kappa, rng(1000 + t * 37)));
  return bits.map((b) => ({
    b,
    err: Math.min(1, Math.max(...mats.map((A) => gramSchmidt(A, b)))),
  }));
}

/* classic script: publish the engine so the module in figures.js can call it */
window.FPQR = {
  sweep, gramSchmidt, gramSchmidtMap, matrix,
  areaBits: (b) => ((b / 8) ** 2) * 0.5,
  /* a reproducible 8×8 test matrix with a chosen condition number */
  matrixFor: (kappa, trial = 0) => matrix(8, kappa, rng(1000 + trial * 37)),
};
