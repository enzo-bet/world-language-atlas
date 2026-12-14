/* World Language Atlas: drawings for entries with no free picture. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const glyph = s => { const m = String(s).match(/[^\s(\-–,]/u); return m ? m[0].toUpperCase() : "A"; };
  const E = {
    bubble: (h, n) => `<path d="M58 34h104a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-58l-24 20v-20h-22a14 14 0 0 1-14-14V48a14 14 0 0 1 14-14z" fill="hsl(${h} 60% 45%)" stroke="#04201c" stroke-width="3"/><text x="110" y="82" text-anchor="middle" font-size="38" font-weight="800" fill="#f2fbf9" font-family="serif">${esc(glyph(n || "A"))}</text>`,
    tree: h => `<path d="M110 120V70M110 80L80 52M110 80l30-28M110 96L78 84M110 96l32-12" stroke="hsl(${h} 40% 60%)" stroke-width="5" stroke-linecap="round"/>${[[80, 48], [140, 48], [74, 82], [146, 82], [110, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" fill="hsl(${(h + i * 30) % 360} 60% 55%)" stroke="#04201c" stroke-width="2.5"/>`).join("")}`,
    hand: h => `<path d="M90 120V74l-10-26q-3-8 4-10t10 6l8 20V36q0-8 8-8t8 8v34l4-40q1-8 8-7t7 8l-3 40 8-26q3-8 10-6t5 9l-12 44v34z" fill="hsl(${h % 40 + 20} 55% 70%)" stroke="#04201c" stroke-width="3" stroke-linejoin="round"/>`,
    gear: h => `<circle cx="110" cy="74" r="36" fill="hsl(${h} 50% 50%)" stroke="#04201c" stroke-width="3"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="104" y="28" width="12" height="16" fill="hsl(${h} 50% 50%)" stroke="#04201c" stroke-width="2.5" transform="rotate(${a} 110 74)"/>`).join("")}<circle cx="110" cy="74" r="14" fill="#f2fbf9"/>`,
    tablet: (h, n) => `<rect x="68" y="28" width="84" height="100" rx="10" fill="hsl(${h % 50 + 20} 35% 55%)" stroke="#04201c" stroke-width="3"/>${[48, 62, 76, 90, 104].map(y => `<path d="M80 ${y}h60" stroke="#04201c" stroke-width="3" stroke-dasharray="6 4"/>`).join("")}`,
    letter: (h, n) => `<rect x="62" y="30" width="96" height="96" rx="18" fill="hsl(${h} 60% 50%)" stroke="#04201c" stroke-width="3"/><text x="110" y="98" text-anchor="middle" font-size="62" font-weight="800" fill="#f2fbf9" font-family="serif">${esc(glyph(n || "A"))}</text>`,
    book: h => `<path d="M110 44q-22-12-46-8v72q24-4 46 8q22-12 46-8V36q-24-4-46 8z" fill="#f2fbf9" stroke="hsl(${h} 50% 35%)" stroke-width="3" stroke-linejoin="round"/><path d="M110 44v72" stroke="hsl(${h} 50% 35%)" stroke-width="3"/>`,
    cap: h => `<path d="M110 38l58 24-58 24-58-24z" fill="hsl(${h} 50% 30%)" stroke="#04201c" stroke-width="3"/><path d="M80 74v22q30 16 60 0V74" fill="hsl(${h} 50% 40%)" stroke="#04201c" stroke-width="3"/><path d="M160 66v30" stroke="#f59e0b" stroke-width="4"/>`,
    pen: h => `<path d="M80 120l8-30 50-50 22 22-50 50z" fill="hsl(${h} 60% 55%)" stroke="#04201c" stroke-width="3" stroke-linejoin="round"/><path d="M80 120l8-30 22 22z" fill="#f2fbf9" stroke="#04201c" stroke-width="3" stroke-linejoin="round"/>`
  };
  function pick(k) { return ({ language: "bubble", dialect: "bubble", family: "tree", sign: "hand", conlang: "gear", script: "letter", letter: "letter", text: "tablet", dictionary: "book", linguist: "cap", calligrapher: "pen" })[k] || "bubble"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h, name)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f2fbf9" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.LangArt = { draw, E };
})();