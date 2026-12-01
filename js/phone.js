/* Phone safety net.
   Some Android phones open the app in Chrome's "Desktop site" mode, which ignores
   the page's mobile viewport and lays everything out 980px wide, then shrinks it
   to fit: the desktop layout in tiny text. When a touch phone reports a page far
   wider than its screen, this switches on the phone layout and scales it back up
   to real size. It copies the stylesheet's phone rules under html.phone, so the
   phone design has one source and nothing else changes on real phones,
   tablets or computers. */
(function phoneSafetyNet() {
  const root = document.documentElement;
  const sw = Math.min(screen.width, screen.height);
  const coarse = matchMedia("(pointer: coarse)").matches;
  if (!coarse || !sw || sw >= 600 || innerWidth <= sw * 1.25) return;
  const zoom = innerWidth / sw;
  const prefix = (sel) => sel.split(",").map(x => {
    x = x.trim();
    if (x.startsWith(":root")) return ":root.phone" + x.slice(5);
    if (/^html\b/.test(x)) return "html.phone" + x.slice(4);
    return "html.phone " + x;
  }).join(", ");
  const out = [];
  const applies = (cond) => {
    if (/min-width|orientation|max-height|print/.test(cond)) return false;
    const m = cond.match(/max-width:\s*(\d+)px/);
    return !!m && sw <= Number(m[1]);
  };
  const walk = (rules, inside) => {
    for (const r of rules) {
      if (r.type === CSSRule.MEDIA_RULE) { if (applies(r.conditionText || r.media.mediaText)) walk(r.cssRules, true); }
      else if (inside && r.type === CSSRule.STYLE_RULE) out.push(`${prefix(r.selectorText)} { ${r.style.cssText} }`);
    }
  };
  for (const sheet of document.styleSheets) { try { walk(sheet.cssRules, false); } catch (e) { /* other-origin sheet */ } }
  // Zoom scales viewport units too, so full-screen pieces divide by it.
  out.push(`html.phone { zoom: ${zoom}; --phone-zoom: ${zoom}; }`);
  out.push(`html.phone body { min-height: calc(100dvh / ${zoom}); }`);
  out.push(`html.phone main { min-height: calc(100dvh / ${zoom} - var(--bar-h)); }`);
  out.push(`html.phone .feed-card { height: calc(100dvh / ${zoom}); }`);
  out.push(`html.phone .sheet { height: min(calc(88dvh / ${zoom}), 820px); }`);
  const style = document.createElement("style");
  style.id = "phone-safety-net";
  style.textContent = out.join("\n");
  document.head.appendChild(style);
  root.classList.add("phone");
})();
