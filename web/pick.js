// Vælger dagens ord ud fra datoen. Samme dato giver samme ord på web og Android.
const START = Date.UTC(2026, 11, 27); // dag 0
const dayNumber = d => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - START) / 864e5);

function rng(seed) { // mulberry32
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Runde 0 følger listen. Hver ny runde blandes inden for fire fjerdedele af den forrige,
// så der altid går mindst ca. tre fjerdedele af en hel runde, før et ord vender tilbage.
const rounds = {};
function order(round, n) {
  const key = n + ':' + round;
  if (rounds[key]) return rounds[key];
  let a = Array.from({ length: n }, (_, i) => i);
  for (let r = 1; r <= round; r++) {
    const rand = rng(r * 7919), size = Math.ceil(n / 4);
    for (let lo = 0; lo < n; lo += size) {
      for (let i = Math.min(lo + size, n) - 1; i > lo; i--) {
        const j = lo + Math.floor(rand() * (i - lo + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
    }
  }
  return rounds[key] = a;
}
function wordIndex(day, n) {
  if (day < 0) return ((day % n) + n) % n; // før startdagen: bagfra i listen
  return order(Math.floor(day / n), n)[day % n];
}
