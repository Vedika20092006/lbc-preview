/* The Rose Journal: a magazine-style homepage built from the same data.js as the rest of the site. */
(function(){
  const $ = (s, r = document) => r.querySelector(s);
  const R = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  const byId = id => PIECES.find(p => p.id === id);
  const L = MEDIA.lookbook.map(l => ({ ...l, p: byId(l.id) })).filter(l => l.p);

  // contents: like a magazine's "in this issue", page numbers are the spread anchors
  $("[data-contents]").innerHTML = L.map((l, i) =>
    `<li><a href="#piece-${i + 1}"><span class="r">${R[i]}</span><span class="n">${l.p.name}</span><span class="dots"></span><span class="pg">${String(i * 2 + 4).padStart(2, "0")}</span></a></li>`).join("");

  // cover plate: changes piece every few seconds
  const cov = $("[data-cover]"), S = MEDIA.salon.map(s => ({ ...s, p: byId(s.id) })).filter(s => s.p);
  cov.innerHTML = S.map((s, i) => `<img class="${i ? "" : "on"}" src="${s.src}" alt="${s.p.name}">`).join("");
  let at = 0;
  const show = i => {
    at = i % S.length;
    cov.querySelectorAll("img").forEach((im, k) => im.classList.toggle("on", k === at));
    $("[data-cover-no]").textContent = `No. ${R[at]} ·`;
    $("[data-cover-name]").textContent = S[at].p.name;
    $("[data-cover-link]").href = `piece.html?id=${S[at].p.id}`;
  };
  show(0); setInterval(() => { if (!document.hidden) show(at + 1); }, 4800);

  $("[data-standfirst]").textContent = STORY.standfirst;
  $("[data-quote]").textContent = STORY.oneOfOne;
  $("[data-letter]").textContent = STORY.bench && STORY.bench.body ? STORY.bench.body : STORY.standfirst;
  $("[data-films]").textContent = (STORY.screen.films || []).join(" · ");
  $("[data-year]").textContent = new Date().getFullYear();

  // ribbon of materials
  const words = ["Swarovski", "Miyuki", "Toho", "Preciosa", "Fireline thread", "Hand-beaded", "Made once"];
  const run = words.map(w => `<span>${w}</span><i>✿</i>`).join("");
  $("[data-ribbon]").innerHTML = run + run + run + run;

  // spreads: each piece gets its own layout and mount — scalloped, oval cameo, or a lace-hemmed print
  const mounts = ["scallop", "oval", "hem", "scallop", "oval"];
  const extra = { "aqua-drop": "p80", "topaz-rose": "p84", "aqua-drop-earrings": "p82" };
  $("[data-spreads]").innerHTML = L.map((l, i) => {
    const p = l.p, m = mounts[i % mounts.length];
    const img = `<img src="${l.src}" alt="${p.name}" loading="lazy">`;
    const plate = m === "scallop" ? `<a class="scallop" href="piece.html?id=${p.id}"><span class="scallop__img">${img}</span></a>`
      : m === "oval" ? `<a class="oval" href="piece.html?id=${p.id}">${img}</a>`
      : `<a class="hem" href="piece.html?id=${p.id}"><span class="hem__img">${img}</span></a>`;
    const second = extra[p.id] ? `<a class="oval oval--small" href="piece.html?id=${p.id}"><img src="assets/media/pieces/${extra[p.id]}.jpg" alt="${p.name}, detail" loading="lazy"></a>` : "";
    return `<article class="spread spread--${i % 2 ? "r" : "l"}" id="piece-${i + 1}">
      <div class="spread__plates">${plate}${second}</div>
      <div class="spread__text">
        <p class="spread__pg">Page ${String(i * 2 + 4).padStart(2, "0")}</p>
        <p class="spread__no">No. <em>${R[i]}</em></p>
        <h3 class="spread__name">${p.name}</h3>
        <p class="label">${p.category} · One of one</p>
        <p class="spread__blurb">${p.blurb}</p>
        <ul class="spread__mat">${p.materials.slice(0, 4).map(x => `<li>${x}</li>`).join("")}</ul>
        <a class="ink-link" href="piece.html?id=${p.id}">View the piece</a>
      </div></article>`;
  }).join("");

  // category cameos
  const cats = [...new Set(PIECES.map(p => p.category))];
  $("[data-cameos]").innerHTML = cats.map(c => {
    const p = PIECES.find(x => x.category === c), k = PIECES.filter(x => x.category === c).length;
    return `<a class="cameo" href="collection.html?cat=${encodeURIComponent(c)}"><span class="oval">${p ? `<img src="${p.images[0]}" alt="${c}" loading="lazy">` : ""}</span>
      <span class="cameo__name">${c}</span><span class="label">${k} ${k === 1 ? "piece" : "pieces"}</span></a>`;
  }).join("");

  // newsletter (no backend yet)
  const f = $("[data-news]");
  f && f.addEventListener("submit", e => { e.preventDefault(); f.innerHTML = `<p class="write__thanks">Thank you — you will hear first.</p>`; });

  // colourway switcher state
  const dark = document.documentElement.classList.contains("dark");
  document.querySelectorAll("[data-tone]").forEach(a => a.classList.toggle("on", (a.dataset.tone === "dark") === dark));
})();
