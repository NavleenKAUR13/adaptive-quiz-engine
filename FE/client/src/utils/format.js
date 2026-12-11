export function fmtTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

// remark bands copied from Phase 2 result.js
export function remarkFor(pct) {
  if (pct >= 90) return { title: "Excellent!", sub: "You've nailed almost everything here." };
  if (pct >= 70) return { title: "Good — keep it up!", sub: "Solid grasp, a couple of gaps to close." };
  if (pct >= 50) return { title: "Keep practicing", sub: "You're halfway there — the misses will resurface next test." };
  return { title: "Needs work — don't stop", sub: "Tough round. Every wrong answer comes right back next time." };
}
