/* Shared by the sample websites: gentle entrances, the "sample website" button and the last section. */
(() => {
  const me = document.currentScript, { slug, kind, side } = me.dataset;
  const root = document.documentElement, LIST = "/website-designs", KEY = "ojas-sample-name";
  root.classList.add("js");
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  window.kit = {
    calm,
    $: (s, el = document) => el.querySelector(s),
    $$: (s, el = document) => [...el.querySelectorAll(s)],
    rs: (n) => "Rs " + Math.round(n).toLocaleString("en-IN"),
    clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
    /** Calls fn at most once per frame while the page scrolls or changes size, and once at the start. */
    onScroll(fn) {
      let on = 0;
      const run = () => (on ||= requestAnimationFrame(() => { on = 0; fn(); }));
      addEventListener("scroll", run, { passive: true }); addEventListener("resize", run); run();
    },
    say: (t) => say(t),
  };
  let say = () => {};
  const read = () => { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } };
  const save = (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch {} };

  document.addEventListener("DOMContentLoaded", () => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    kit.$$("[data-r]").forEach((el) => io.observe(el));

    const brand = kit.$$("[data-brand]");
    brand.forEach((el) => (el.dataset.was = el.textContent));
    const show = (n) => brand.forEach((el) => (el.textContent = n || el.dataset.was));
    show(read());
    // The design list types the name in its own page: follow it here at once.
    addEventListener("storage", (e) => { if (e.key === KEY) show(read()); });

    const end = document.createElement("section");
    end.className = "sample-end"; end.setAttribute("aria-labelledby", "sample-end");
    end.innerHTML = `<div><div><p>This is a sample website</p><h2 id="sample-end">We build websites for ${kind}</h2><p>Designed by Ojas Technologies in Kathmandu. The business, people and prices here are invented. We can build this one for you, with your own name, photos and words.</p></div><div class="sample-btns"><a target="_top" href="${LIST}/${slug}#build">Ask for this design</a><a target="_top" href="${LIST}">See all designs</a></div></div>`;
    document.body.append(end);

    const bar = document.createElement("div");
    bar.className = "sample-bar"; if (side) bar.dataset.side = side;
    bar.innerHTML = `<p class="sample-note" role="status"></p>`;
    const note = bar.firstChild; let t;
    say = (m) => { note.textContent = m; clearTimeout(t); t = setTimeout(() => (note.textContent = ""), 4500); };
    if (self === top) {
      bar.insertAdjacentHTML("beforeend", `<div class="sample-panel" id="sample-panel" hidden><label for="sample-name">See it with your business’s name</label><input id="sample-name" maxlength="32" placeholder="Your business’s name" autocomplete="off"><span>Only you can see this. It stays in this browser.</span><a href="${LIST}/${slug}#build">Ask for this design</a><a href="${LIST}">See all designs</a></div><button type="button" aria-expanded="false" aria-controls="sample-panel">Sample website</button>`);
      const p = kit.$(".sample-panel", bar), b = kit.$("button", bar), i = kit.$("input", bar);
      i.value = read();
      i.oninput = () => { const v = i.value.trim(); save(v); show(v); };
      b.onclick = () => { p.hidden = !p.hidden; b.setAttribute("aria-expanded", !p.hidden); b.textContent = p.hidden ? "Sample website" : "Close"; };
    }
    document.body.append(bar);

    // Nobody should ring, write to or pay a made-up business.
    document.addEventListener("click", (e) => {
      const a = e.target.closest?.("a[href]"); if (!a) return;
      const h = a.getAttribute("href");
      if (/^(tel:|mailto:|https:\/\/wa\.me)/.test(h) || h === "#") { e.preventDefault(); say("This is a sample website, so this link does not go anywhere."); }
    }, true);
    document.addEventListener("submit", (e) => { e.preventDefault(); if (!e.defaultPrevented || !e.target.dataset.own) say("This is a sample website, so nothing was sent."); }, true);
  });
})();
