/* Shared helpers for the alternative homepages (plates / editorial / cabinet). Reads data.js. */
const HK = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const R = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  const byId = id => PIECES.find(p => p.id === id);
  const looks = MEDIA.lookbook.map(l => ({ ...l, p: byId(l.id) })).filter(l => l.p);
  const cats = [...new Set(PIECES.map(p => p.category))];
  const count = c => { const k = PIECES.filter(x => x.category === c).length; return `${k} ${k === 1 ? "piece" : "pieces"}`; };
  const extra = { "aqua-drop": "p80", "topaz-rose": "p84", "aqua-drop-earrings": "p82" };
  // crossfading stage; calls onShow(index, look) each change
  function cycle(stage, list, onShow, ms = 5000){
    stage.innerHTML = list.map((l, i) => `<img class="${i ? "" : "on"}" src="${l.src}" alt="${l.p.name}">`).join("");
    const imgs = $$("img", stage); let at = 0, t;
    const go = i => { at = (i + list.length) % list.length; imgs.forEach((im, k) => im.classList.toggle("on", k === at)); onShow && onShow(at, list[at]); };
    const tick = () => { clearInterval(t); t = setInterval(() => { if (!document.hidden) go(at + 1); }, ms); };
    go(0); tick();
    return { go: i => { go(i); tick(); }, get at(){ return at; } };
  }
  // colourway switch (?tone=light|dark), remembered per page
  function tone(key, defaultTone){
    const m = location.search.match(/tone=(light|dark)/); let t;
    try { if (m) localStorage[key] = m[1]; t = localStorage[key]; } catch (e) { t = m && m[1]; }
    t = t || defaultTone;
    document.documentElement.classList.add(t);
    $$("[data-tone]").forEach(a => a.classList.toggle("on", a.dataset.tone === t));
  }
  function news(){
    const f = $("[data-news]");
    f && f.addEventListener("submit", e => { e.preventDefault(); f.innerHTML = `<p class="thanks">Thank you — you will hear first.</p>`; });
    const y = $("[data-year]"); y && (y.textContent = new Date().getFullYear());
  }
  return { $, $$, R, byId, looks, cats, count, extra, cycle, tone, news };
})();
