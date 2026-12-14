// Top-10 word frequency over raw bytes: one scan, open-addressing table.
// Words are never materialised as strings until the final ten are known.
const fs = require("fs");

const names = fs.readdirSync("/input");
let name = names[0];
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith(".in")) { name = names[i]; break; }
}
const buf = fs.readFileSync("/input/" + name);
const n = buf.length;

let cap = 1 << 15;
while (cap < n >> 2 && cap < (1 << 19)) cap <<= 1;
const mask = cap - 1;
const starts = new Int32Array(cap).fill(-1);
const lens = new Int32Array(cap);
const counts = new Int32Array(cap);
const hashes = new Uint32Array(cap);

let i = 0;
while (i < n) {
  let c = buf[i];
  if (c < 97 || c > 122) { i++; continue; }
  const start = i;
  let h = 2166136261;
  do {
    h ^= c;
    h = Math.imul(h, 16777619);
    i++;
    c = i < n ? buf[i] : 0;
  } while (c >= 97 && c <= 122);
  const len = i - start;
  const hash = h >>> 0;
  let slot = (hash ^ (hash >>> 13)) & mask;
  for (;;) {
    const s = starts[slot];
    if (s === -1) {
      starts[slot] = start;
      lens[slot] = len;
      counts[slot] = 1;
      hashes[slot] = hash;
      break;
    }
    if (lens[slot] === len && hashes[slot] === hash) {
      let same = true;
      for (let j = 0; j < len; j++) {
        if (buf[s + j] !== buf[start + j]) { same = false; break; }
      }
      if (same) { counts[slot]++; break; }
    }
    slot = (slot + 1) & mask;
  }
}

// Keep the best ten: count descending, then word ascending byte order.
const topSlot = new Int32Array(10).fill(-1);
let topLen = 0;
function wordLess(a, b) {
  const la = lens[a], lb = lens[b];
  const sa = starts[a], sb = starts[b];
  const m = la < lb ? la : lb;
  for (let j = 0; j < m; j++) {
    const d = buf[sa + j] - buf[sb + j];
    if (d !== 0) return d < 0;
  }
  return la < lb;
}
for (let slot = 0; slot < cap; slot++) {
  if (starts[slot] === -1) continue;
  const cnt = counts[slot];
  if (topLen === 10) {
    const worst = topSlot[9];
    if (cnt < counts[worst]) continue;
    if (cnt === counts[worst] && !wordLess(slot, worst)) continue;
  }
  let pos = topLen < 10 ? topLen++ : 9;
  while (pos > 0) {
    const prev = topSlot[pos - 1];
    if (counts[prev] > cnt) break;
    if (counts[prev] === cnt && wordLess(prev, slot)) break;
    topSlot[pos] = prev;
    pos--;
  }
  topSlot[pos] = slot;
}

let out = "";
for (let k = 0; k < topLen; k++) {
  const slot = topSlot[k];
  out += buf.toString("ascii", starts[slot], starts[slot] + lens[slot]);
  out += " " + counts[slot] + "\n";
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", out);
