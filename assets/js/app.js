/* Luxe Bead Couture — front-end behaviour. Vanilla, no build step. */

/* --- BACKEND WIRING (part two of the build; front-end is complete without it) --- */
const CHECKOUT = {
  razorpayKey: "",                    // rzp_live_xxx — Navneet's account, money reaches her directly
  createOrderEndpoint: "",            // POST {items, customer} -> {razorpayOrderId, amount}
  confirmEndpoint: ""                 // POST payment id -> marks piece sold + WhatsApp alert to Navneet
};

const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => [...r.querySelectorAll(s)];
const inr = n => "₹" + new Intl.NumberFormat("en-IN").format(n);
const byId = id => PIECES.find(p => p.id === id);
const priced = p => typeof p.price === "number";
const priceText = p => p.status === "sold" ? "Sold" : priced(p) ? inr(p.price) : "On request";
const clamp01 = v => Math.min(1, Math.max(0, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad2 = n => String(n).padStart(2, "0");
const pad3 = n => String(n).padStart(3, "0");
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/* an image slot: the photograph if there is one, an empty frame if not */
const EMPTY = `<div class="frame__empty">Photograph to come</div>`;
const small = src => src ? src.replace(/\.jpg$/, "-s.jpg") : src;
const codeOf = p => p.code ? `No. ${p.code}` : "";
function media(src, alt = ""){
  if (!src) return EMPTY;
  return /\.(mp4|webm|mov)$/i.test(src)
    ? `<video src="${src}" muted playsinline loop autoplay preload="metadata"></video>`
    : `<img src="${src}" alt="${alt}" loading="lazy">`;
}

/* ---------------- theme ---------------- */
const theme = {
  get(){ try { return localStorage.getItem("lbc_theme"); } catch { return null; } },
  set(v){ try { localStorage.setItem("lbc_theme", v); } catch {} document.documentElement.setAttribute("data-theme", v); paintTheme(); },
  current(){ return this.get() || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); },
  toggle(){ this.set(this.current() === "dark" ? "light" : "dark"); }
};
function paintTheme(){ qsa("[data-theme-btn]").forEach(b => b.textContent = theme.current() === "dark" ? "Light" : "Dark"); }

/* ---------------- bag ---------------- */
const BAG_KEY = "lbc_bag";
const bag = {
  read(){ try { return JSON.parse(localStorage.getItem(BAG_KEY)) || []; } catch { return []; } },
  write(v){ try { localStorage.setItem(BAG_KEY, JSON.stringify(v)); } catch {} paintCount(); },
  has(id){ return this.read().includes(id); },
  add(id){ const p = byId(id); if (!p || p.status === "sold" || !priced(p) || this.has(id)) return false;
           this.write([...this.read(), id]); return true; },
  remove(id){ this.write(this.read().filter(x => x !== id)); },
  items(){ return this.read().map(byId).filter(Boolean); },
  total(){ return this.items().reduce((s, p) => s + (p.price || 0), 0); }
};
function paintCount(){ qsa("[data-bag-count]").forEach(el => el.textContent = bag.read().length); }

/* ---------------- chrome ---------------- */
const NAV_L = [["collection.html", "Collection"], ["atelier.html", "The Atelier"], ["materials.html", "Materials"], ["exhibitions.html", "Exhibitions"]];
const NAV_R = [];
const ALL = [["index.html", "Home"], ...NAV_L, ...NAV_R, ["bag.html", "Bag"]];
const ICON_BAG = `<svg class="icon" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;

function chrome(){
  const here = location.pathname.split("/").pop() || "index.html";
  const a = ([h, t], cls = "") => `<a${cls ? ` class="${cls}"` : ""} href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`;
  const bar = document.createElement("div");
  bar.className = "announce";
  bar.textContent = SITE.announce || "Hand-beaded in India · Every piece made once";
  const nav = document.createElement("header");
  nav.className = "nav";
  nav.innerHTML = `
    <div class="nav__bar">
      <div class="nav__side nav__side--left"><button class="nav__burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>${NAV_L.map(x => a(x)).join("")}</div>
      <a class="wordmark" href="index.html"><img src="assets/brand/mark-gold.svg" alt=""><span><b>Luxe Bead Couture</b><small>Navneet Nishan</small></span></a>
      <div class="nav__side nav__side--right">
        ${NAV_R.map(x => a(x, "hide-m")).join("")}
        <a class="bag-link" href="bag.html" aria-label="Bag">${ICON_BAG}<sup data-bag-count>0</sup></a>
      </div>
    </div>
    <nav class="nav__drawer">${ALL.map(x => a(x)).join("")}</nav>`;
  document.body.prepend(nav);
  document.body.prepend(bar);
  const burger = qs(".nav__burger", nav);
  burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("is-open")));

  const foot = document.createElement("footer");
  foot.className = "footer";
  foot.innerHTML = `
    <div class="wrap">
      <span class="orn footer__orn" aria-hidden="true"></span>
      <img class="footer__logo" src="assets/brand/mark-gold.svg" alt="">
      <div class="footer__cols">
        <div><h4>The Maison</h4>${ALL.slice(0, 5).map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
        <div><h4>Client care</h4><a href="mailto:${SITE.email}">Enquiries</a><a href="mailto:${SITE.email}?subject=Commission">Commissions</a><a href="bag.html">Your bag</a></div>
        <div><h4>Follow</h4><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></div>
        <div><h4>Contact</h4><a href="mailto:${SITE.email}">${SITE.email}</a></div>
      </div>
      <p class="footer__mark">Luxe Bead Couture</p>
      <div class="footer__base"><span>© ${new Date().getFullYear()} ${SITE.name} · Navneet Nishan</span><span>Each piece made once</span><span>Site by TEN%</span></div>
    </div>`;
  document.body.append(foot);
  paintCount();
}

/* ---------------- reveals ---------------- */
let io;
function reveals(){
  io = io || new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { threshold:.12, rootMargin:"0px 0px -5% 0px" });
  qsa(".rv:not(.is-in), .rv-img:not(.is-in)").forEach(el => io.observe(el));
}

let toastT;
function toast(msg){
  let t = qs(".toast");
  if (!t){ t = document.createElement("div"); t.className = "toast"; document.body.append(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("is-up"));
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-up"), 2600);
}

/* ---------------- scroll scenes ---------------- */
const scenes = [];
const scenesPush = f => scenes.push(f);
function loop(){
  let ticking = false;
  const run = () => { scenes.forEach(f => f()); ticking = false; };
  addEventListener("scroll", () => { if (!ticking){ ticking = true; requestAnimationFrame(run); } }, { passive:true });
  addEventListener("resize", run);
  run();
}

/* hero reel: her pieces revolve — slow crossfade with a gentle drift, caption names the piece */
function heroReel(){
  const box = qs("[data-hero-reel]");
  if (!box) return;
  const slides = (MEDIA.reel || []).map(src => ({ src, p: PIECES.find(x => x.images.includes(src)) }));
  if (!slides.length){ box.innerHTML = EMPTY; return; }
  box.innerHTML = slides.map((s, i) => `<a class="reel__slide${i ? "" : " is-on"}" href="${s.p ? `piece.html?id=${s.p.id}` : "collection.html"}">
    <img src="${s.src}" alt="${s.p ? s.p.name : ""}"${i ? ' loading="lazy"' : ""}></a>`).join("");
  const name = qs("[data-reel-name]"), count = qs("[data-reel-count]"), dots = qs("[data-reel-dots]");
  if (dots) dots.innerHTML = slides.map((_, i) => `<button aria-label="Piece ${i + 1}"${i ? "" : ' aria-current="true"'}></button>`).join("");
  let at = 0, t;
  const go = i => {
    at = (i + slides.length) % slides.length;
    qsa(".reel__slide", box).forEach((el, k) => el.classList.toggle("is-on", k === at));
    dots && qsa("button", dots).forEach((d, k) => d.toggleAttribute("aria-current", k === at));
    const p = slides[at].p;
    if (name) name.textContent = p ? p.name : "";
    if (count) count.textContent = `${pad2(at + 1)} / ${pad2(slides.length)}`;
  };
  const tick = () => { clearInterval(t); t = setInterval(() => { if (!document.hidden) go(at + 1); }, 4800); };
  dots && dots.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; go([...dots.children].indexOf(b)); tick(); });
  go(0); tick();
}

/* salon wall: her photographs hung in gilt frames on damask; the centre frame changes piece,
   the brass plaque beneath names it */
function salon(){
  const mat = qs("[data-salon]");
  if (!mat || !MEDIA.salon) return;
  const S = MEDIA.salon;
  mat.innerHTML = S.map((f, i) => `<img class="${i ? "" : "is-on"}" src="${f.src}" alt="${byId(f.id) ? byId(f.id).name : ""}"${i > 1 ? ' loading="lazy"' : ""}>`).join("");
  const imgs = qsa("img", mat);
  let at = 0;
  const go = i => {
    at = i % S.length;
    imgs.forEach((im, k) => im.classList.toggle("is-on", k === at));
    const p = byId(S[at].id);
    qs("[data-salon-no]").textContent = `No. ${ROMAN[at]}`;
    qs("[data-salon-name]").textContent = p ? p.name : "";
    qs("[data-salon-cat]").textContent = p ? `${p.category} · One of one` : "";
    qs("[data-salon-link]").href = p ? `piece.html?id=${p.id}` : "collection.html";
  };
  go(0);
  setInterval(() => { if (!document.hidden) go(at + 1); }, 5000);
  Object.entries(MEDIA.walls || {}).forEach(([k, id]) => {
    const fr = qs(`.g-${k}`), p = byId(id); if (!fr || !p) return;
    fr.href = `piece.html?id=${p.id}`; fr.querySelector(".gilt__mat").innerHTML = `<img src="${small(p.images[0])}" alt="${p.name}">`;
  });
}

/* hero layouts: each [data-hero] cycles MEDIA.salon — crossfading photos, with its own index / runway / piece details */
function heroes(){
  const S = MEDIA.salon || [];
  if (!S.length) return;
  qsa("[data-hero]").forEach(h => {
    if (getComputedStyle(h).display === "none") return;
    const run = qs("[data-runway]", h);
    if (run) {  // runway: the line of pieces, doubled so the drift loops seamlessly
      const item = (f, i) => { const p = byId(f.id);
        return `<a class="hv2__item" href="piece.html?id=${f.id}"><figure style="margin:0"><img src="${f.src}" alt="${p ? p.name : ""}"${i > 3 ? ' loading="lazy"' : ""}>
          <figcaption><span class="r">No. ${ROMAN[i % S.length]}</span><span class="n">${p ? p.name : ""}</span></figcaption></figure></a>`; };
      run.innerHTML = S.map(item).join("") + S.map((f, i) => item(f, i).replace("<a ", '<a aria-hidden="true" tabindex="-1" ')).join("");
      return;
    }
    const stage = qs("[data-h-stage]", h), index = qs("[data-h-index]", h);
    stage.innerHTML = S.map((f, i) => `<img class="${i ? "" : "is-on"}" src="${f.src}" alt="${byId(f.id) ? byId(f.id).name : ""}"${i > 1 ? ' loading="lazy"' : ""}>`).join("");
    if (index) index.innerHTML = S.map((f, i) => { const p = byId(f.id);
      return `<li><button type="button"><span class="r">${ROMAN[i]}</span><span class="n">${p ? p.name : ""}</span><span class="c">${p ? p.category : ""}</span></button></li>`; }).join("");
    const imgs = qsa("img", stage), rows = index ? qsa("li", index) : [];
    const set = (sel, v) => { const el = qs(sel, h); if (el) el.textContent = v; };
    let at = 0, t;
    const go = i => {
      at = (i + S.length) % S.length;
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === at));
      rows.forEach((r, k) => r.classList.toggle("is-on", k === at));
      const p = byId(S[at].id);
      h.classList.add("is-swap");
      setTimeout(() => {
        set("[data-h-no]", ROMAN[at]); set("[data-h-name]", p ? p.name : "");
        set("[data-h-cat]", p ? `${p.category} · One of one` : ""); set("[data-h-blurb]", p ? p.blurb || "" : "");
        set("[data-h-count]", `${ROMAN[at]} / ${ROMAN[S.length - 1]}`);
        h.classList.remove("is-swap");
      }, h.classList.contains("hv3") && t ? 450 : 0);
      const link = qs("[data-h-link]", h); if (link) link.href = p ? `piece.html?id=${p.id}` : "collection.html";
    };
    const tick = () => { clearInterval(t); t = setInterval(() => { if (!document.hidden) go(at + 1); }, 5200); };
    rows.forEach((r, k) => { r.addEventListener("click", () => { go(k); tick(); }); r.addEventListener("mouseenter", () => { go(k); tick(); }); });
    const prev = qs("[data-h-prev]", h), next = qs("[data-h-next]", h);
    prev && prev.addEventListener("click", () => { go(at - 1); tick(); });
    next && next.addEventListener("click", () => { go(at + 1); tick(); });
    go(0); tick();
  });
}

/* lookbook: catalogue pages that glide sideways as you scroll (desktop); a swipe on phones */
function lookbook(){
  const root = qs("[data-lookbook]");
  if (!root || !MEDIA.lookbook) return;
  const slot = qs("[data-looks]", root);
  slot.outerHTML = MEDIA.lookbook.map((l, i) => { const p = byId(l.id); if (!p) return "";
    return `<article class="lb-page">
      <a class="lb-page__plate gilt g-plate" href="piece.html?id=${p.id}"><span class="gilt__mat"><img src="${l.src}" alt="${p.name}" loading="lazy"></span></a>
      <div class="lb-page__text">
        <span class="lb-page__no">No.</span><span class="lb-page__roman">${ROMAN[i]}</span>
        <h3 class="lb-page__name">${p.name}</h3>
        <p class="lb-page__cat">${p.category} &nbsp;·&nbsp; One of one</p>
        <p class="lb-page__desc">${p.blurb}</p>
        <ul class="lb-page__mat">${p.materials.slice(0, 4).map(m => `<li>${m}</li>`).join("")}</ul>
        <a class="lb-page__link" href="piece.html?id=${p.id}">View the piece</a>
      </div></article>`; }).join("");
  const track = qs("[data-track]", root);
  const flat = () => innerWidth <= 800 || document.documentElement.classList.contains("O1");  // option 1 reads top to bottom
  const size = () => {
    if (flat()){ root.style.height = ""; track.style.transform = ""; return; }
    root.style.height = (track.scrollWidth - innerWidth + innerHeight) + "px";
  };
  size(); addEventListener("resize", size); addEventListener("load", size);
  scenesPush(() => {
    if (flat()) return;
    const r = root.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight);
    track.style.transform = `translate3d(${-clamp01(-r.top / span) * (track.scrollWidth - innerWidth)}px,0,0)`;
  });
}

/* categories: one tile per category, first photo of a piece in it (empty frame until photos land) */
function renderCategories(){
  const el = qs("[data-cats]");
  if (!el) return;
  const cats = [...new Set(PIECES.map(p => p.category))].slice(0, 4);
  el.innerHTML = cats.map((c, i) => {
    const p = PIECES.find(x => x.category === c && x.images.length);
    return `<a class="cat rv" data-d="${i}" href="collection.html?cat=${encodeURIComponent(c)}">
      <div class="frame">${p ? media(p.images[0], c) : ""}</div><span class="cat__label"><span class="cat__script">${c}</span><span class="cat__caps">${(k => k + (k === 1 ? " piece" : " pieces"))(PIECES.filter(x => x.category === c).length)}</span></span></a>`;
  }).join("");
}

function newsletter(){
  qsa("[data-news]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault(); f.reset(); toast("Thank you — you'll hear from the atelier first");
    /* BACKEND: store the address (Google Sheet / mailing tool) */
  }));
}

/* ---------------- products ---------------- */
function productHTML(p, i = 0, reveal = true){
  const sold = p.status === "sold";
  return `<a class="product${sold ? " product--sold" : ""}${reveal ? " rv" : ""}" data-d="${i % 3}" href="piece.html?id=${p.id}">
    <div class="frame r-34${reveal ? " rv-img" : ""}">${media(small(p.images[0]), p.name)}<span class="product__tag">${sold ? "Sold" : "One of one"}</span></div>
    <div class="product__info">
      <span class="product__name">${p.name}</span><span class="product__sub">${codeOf(p)}</span>
      <span class="product__meta">${priceText(p)}</span>
    </div></a>`;
}

function renderCollection(){
  const grid = qs("[data-collection]");
  if (!grid) return;
  const limit = +grid.dataset.limit || 0;
  const tabs = qs("[data-tabs]");
  const want = new URLSearchParams(location.search).get("cat");
  let active = want && PIECES.some(p => p.category === want) ? want : "All";
  const sortSel = qs("[data-sort]"), count = qs("[data-count]");
  const paint = () => {
    let list = active === "All" ? [...PIECES] : PIECES.filter(p => p.category === active);
    const s = sortSel ? sortSel.value : "";
    if (s === "low") list.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
    if (s === "high") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (s === "new") list.sort((a, b) => b.serial - a.serial);
    if (limit) list = list.slice(0, limit);
    if (count) count.textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    grid.innerHTML = list.map((p, i) => productHTML(p, i)).join("");
    reveals();
  };
  sortSel && sortSel.addEventListener("change", paint);
  if (tabs){
    const order = ["Necklaces", "Earrings", "Bracelets", "Rings"];
    const cats = [...new Set(PIECES.map(p => p.category))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    tabs.innerHTML = ["All", ...cats].map(c => `<button aria-pressed="${c === active}">${c}</button>`).join("");
    tabs.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      active = b.textContent;
      qsa("button", tabs).forEach(x => x.setAttribute("aria-pressed", x === b));
      paint();
    });
  }
  paint();
}

function renderPiece(){
  const root = qs("[data-piece]");
  if (!root) return;
  const p = byId(new URLSearchParams(location.search).get("id")) || PIECES[0];
  document.title = `${p.name} · ${SITE.name}`;
  const sold = p.status === "sold", inBag = bag.has(p.id);
  const shots = p.images.length ? p.images : [null];
  const lede = p.blurb.length <= 170 ? p.blurb : "";
  const rest = lede && p.description.startsWith(lede) ? p.description.slice(lede.length).trim() : p.description;
  root.innerHTML = `
    <div class="pdp__gallery pdp__gallery--n${Math.min(shots.length, 3)}">${shots.map((src, i) =>
      `<div class="frame ${i === 0 ? "r-11 pdp__main" : "r-11"} rv-img">${media(src, i ? `${p.name}, view ${i + 1}` : p.name)}</div>`).join("")}</div>
    <div class="pdp__info rv">
      <a class="link back" href="collection.html?cat=${encodeURIComponent(p.category)}">${p.category}</a>
      <p class="kicker">${codeOf(p)} · One of one</p>
      <h1 class="d-l">${p.name}</h1>
      ${lede ? `<p class="lede" style="margin-top:1.4rem">${lede}</p>` : ""}
      <p class="pdp__price">${priceText(p)}</p>
      <p class="small">Made once, by hand. There is no second.</p>
      <div style="margin-top:2rem">
        ${priced(p) || sold ? `<button class="btn btn--solid btn--wide" data-add ${sold || inBag ? "disabled" : ""}>${sold ? "Sold" : inBag ? "In your bag" : "Add to bag"}</button>`
          : `<a class="btn btn--solid btn--wide" href="mailto:${SITE.email}?subject=${encodeURIComponent(p.name + " " + codeOf(p))}">Enquire</a>`}
      </div>
      <table class="spec">
        ${p.materials.length ? `<tr><th>Materials</th><td>${p.materials.join(" · ")}</td></tr>` : ""}
        ${p.dimensions ? `<tr><th>Size</th><td>${p.dimensions}</td></tr>` : ""}
        <tr><th>Thread</th><td>Fireline, for strength</td></tr>
        <tr><th>Made</th><td>By Navneet Nishan, by hand, once</td></tr>
        <tr><th>Delivery</th><td>Packed by the maker and sent by courier</td></tr>
      </table>
      ${rest ? `<p class="body">${rest}</p>` : ""}
    </div>`;
  const add = qs("[data-add]", root);
  add && add.addEventListener("click", () => {
    if (bag.add(p.id)){ add.disabled = true; add.textContent = "In your bag"; toast(`${p.name} — added to your bag`); }
  });
  const pairs = (p.pairs || []).map(byId).filter(Boolean);
  const pairBox = qs("[data-pairs]");
  if (pairBox){
    pairBox.hidden = !pairs.length;
    const g = qs("[data-pairs-grid]", pairBox); if (g) g.innerHTML = pairs.map((x, i) => productHTML(x, i)).join("");
  }
  const more = qs("[data-more]");
  if (more) more.innerHTML = PIECES.filter(x => x.id !== p.id && x.category === p.category && !pairs.includes(x)).slice(0, 4).map(productHTML).join("");
  const moreHead = qs("[data-more-title]"); if (moreHead) moreHead.innerHTML = `<em>More</em> ${p.category}`;
}

function renderBag(){
  const root = qs("[data-bag]");
  if (!root) return;
  const items = bag.items();
  if (!items.length){
    root.innerHTML = `<div class="empty">
      <p class="kicker">Your bag</p><h1 class="d-l">Nothing chosen <em>yet.</em></h1>
      <p class="lede" style="margin:1.6rem auto 2.8rem">Every piece in the collection exists once.</p>
      <a class="btn" href="collection.html">The Collection</a></div>`;
    return;
  }
  root.innerHTML = `
    <div class="bag-grid">
      <div>
        <p class="kicker">Your bag</p>
        ${items.map(p => `<div class="bag-line">
            <div class="frame r-34">${media(small(p.images[0]), p.name)}</div>
            <div><div class="bag-line__name">${p.name}</div><div class="bag-line__meta">${codeOf(p)} · One of one</div></div>
            <div class="bag-line__price">${inr(p.price)}<button class="bag-line__rm" data-rm="${p.id}">Remove</button></div>
          </div>`).join("")}
        <div class="total"><span class="kicker" style="margin:0">Total</span><b>${inr(bag.total())}</b></div>
        <p class="small" style="margin-top:18px">Prices in INR. Each piece is packed by Navneet and sent by courier within India.</p>
      </div>
      <form class="panel" data-checkout>
        <p class="kicker">Delivery</p>
        <div class="field"><label for="n">Full name</label><input id="n" name="name" required></div>
        <div class="field--half">
          <div class="field"><label for="ph">Phone</label><input id="ph" name="phone" inputmode="tel" required></div>
          <div class="field"><label for="em">Email</label><input id="em" name="email" type="email" required></div>
        </div>
        <div class="field"><label for="ad">Address</label><textarea id="ad" name="address" rows="2" required></textarea></div>
        <div class="field--half">
          <div class="field"><label for="ci">City</label><input id="ci" name="city" required></div>
          <div class="field"><label for="pc">Pincode</label><input id="pc" name="pincode" inputmode="numeric" required></div>
        </div>
        <button class="btn btn--solid btn--wide" style="margin-top:14px">${CHECKOUT.razorpayKey ? "Pay " + inr(bag.total()) : "Send order request · " + inr(bag.total())}</button>
        <p class="small" style="margin-top:18px">${CHECKOUT.razorpayKey ? "Razorpay · UPI, card, netbanking. The piece is marked sold the moment payment clears." : "Online payment (UPI, card, netbanking) opens at launch. Until then your request goes straight to the atelier, and the piece is held for you."}</p>
      </form>
    </div>`;
  qsa("[data-rm]", root).forEach(b => b.addEventListener("click", () => { bag.remove(b.dataset.rm); renderBag(); toast("Removed"); }));
  qs("[data-checkout]", root).addEventListener("submit", e => {
    e.preventDefault();
    if (!CHECKOUT.razorpayKey){
      /* until Razorpay is live: send the order to the atelier as a request */
      const f = new FormData(e.target), items = bag.items();
      const body = [`Order request`, ``, ...items.map(x => `${x.name} (${codeOf(x)}) — ${inr(x.price)}`), `Total: ${inr(bag.total())}`, ``,
        `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`, `Email: ${f.get("email")}`, `Address: ${f.get("address")}, ${f.get("city")} ${f.get("pincode")}`].join("\n");
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Order request — " + items.map(x => codeOf(x)).join(", "))}&body=${encodeURIComponent(body)}`;
      toast("Your order request is ready to send");
      return;
    }
    /* BACKEND: create order -> open Razorpay -> confirm -> mark sold -> WhatsApp Navneet */
  });
}

/* ---------------- story + lists ---------------- */
function renderStory(){
  qsa("[data-story]").forEach(el => {
    const v = el.dataset.story.split(".").reduce((a, k) => a && a[k], STORY);
    if (typeof v === "string") el.innerHTML = v;
  });
  const f = qs("[data-figures]");
  if (f) f.innerHTML = STORY.numbers.slice(0, 3).map((x, i) => `<div class="rv" data-d="${i}"><b>${x.n}</b><span>${x.l}</span></div>`).join("");
  const c = qs("[data-credits]");
  if (c) c.textContent = STORY.screen.films.join(" · ");
  qsa("[data-media]").forEach(el => { const src = MEDIA[el.dataset.media]; el.insertAdjacentHTML("afterbegin", media(src, el.dataset.alt || "")); });
}

function renderLists(){
  qsa("[data-materials]").forEach(m => {
    const limit = +m.dataset.limit || MATERIALS.length;
    m.innerHTML = MATERIALS.slice(0, limit).map((x, i) => `
      <div class="index__row rv" data-d="${i % 3}">
        <span class="index__name">${x.name}</span><span class="index__origin">${x.origin}</span>
        <div class="index__note"><div><p>${x.note}</p></div></div>
      </div>`).join("");
  });
  const o = qs("[data-origins]");
  if (o) o.textContent = ORIGINS.join("  ·  ");
  qsa("[data-exhibitions]").forEach(e => e.innerHTML = !EXHIBITIONS.length
    ? `<div class="list__empty rv"><p class="lede">The next showing is being arranged.</p><p class="small">Subscribe below and you will hear first where the collection can be seen in person.</p></div>`
    : EXHIBITIONS.map((x, i) => `
    <div class="list__row rv${x.upcoming ? " list__row--next" : ""}" data-d="${i % 3}">
      <span class="list__year">${x.year}</span><span class="list__name">${x.name}</span>
      <span class="list__where">${x.upcoming ? "Next — " : ""}${x.where}</span>
    </div>`).join(""));
  const a = qs("[data-atelier]");
  if (a) a.innerHTML = ATELIER.paragraphs.map((p, i) => `<p class="rv" data-d="${i}">${p}</p>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  chrome();
  renderStory(); renderLists(); renderCategories(); renderCollection(); renderPiece(); renderBag();
  salon(); heroes(); lookbook(); newsletter();
  loop(); reveals();
});
