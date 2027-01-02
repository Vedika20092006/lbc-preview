/* ============================================================================
   THE ONLY FILE THAT CHANGES WHEN CONTENT ARRIVES.
   Piece names, prices and descriptions are placeholders (marked TODO).
   The story, the materials and the numbers are Navneet's real ones.
   Images: swap "assets/img/pieces/piece-01-1.svg" for "assets/img/pieces/<name>-1.jpg".
   ========================================================================== */

const SITE = {
  name: "Luxe Bead Couture",
  maker: "Navneet Nishan",
  tagline: "Hand-beaded, one of a kind, made slowly by Navneet Nishan.",
  instagram: "https://instagram.com/",          // TODO real handle
  email: "hello@luxebeadcouture.com",           // TODO real address
  whatsapp: "",                                 // TODO owner number — order alerts only, never shown
  city: "India"                                 // TODO
};

/* The spine of the site. Real facts, her career and her craft. */
const STORY = {
  hook:       "Ninety films.",
  hookLines:  ["Ninety films.", "Three thousand episodes.", "One bead at a time."],
  standfirst: "Navneet Nishan trained at the National School of Drama and spent a career in front of the camera. Fifteen years ago she sat down at a bead table. She has not stopped since.",
  numbers: [
    { n: "90",     l: "Feature films" },
    { n: "3,000+", l: "Television episodes" },
    { n: "15",     l: "Years at the bead table" },
    { n: "1",      l: "Of every piece" }
  ],
  screen: {
    title: "A face you already know",
    body: "Hum Hai Rahi Pyaar Ke. Raja Hindustani. Kya Kehna. Tum Bin. My Name Is Khan. Rocky Aur Rani Kii Prem Kahaani. Ninety features in Hindi and Punjabi, more than three thousand episodes of television, and the show she is still stopped in the street for — <strong>Tara</strong>.",
    films: ["Hum Hai Rahi Pyaar Ke","Raja Hindustani","Kya Kehna","Tum Bin","My Name Is Khan","Rocky Aur Rani Kii Prem Kahaani","Tara"]
  },
  bench: {
    title: "The same eye, turned to beads",
    body: "Acting was never the whole of it. Painting, costume design for feature films, interiors, and a collector's habit for jewellery that eventually became a maker's one. Fifteen years ago that habit became a brand called <strong>Sacred</strong>. Luxe Bead Couture is what it grew into — self-taught, refined over years of practice, every piece worked by her own hands."
  },
  oneOfOne: "Each piece is slow. Nothing here is mass produced, and nothing is made twice."
};

/* Her pieces live in catalogue.js (built from her WhatsApp catalogue by tools/build_catalogue.py). */
const IMG = (id, n = 0) => { const p = PIECES.find(x => x.id === id); return p ? p.images[Math.min(n, p.images.length - 1)] : null; };

/* Media slots. Empty = an elegant placeholder frame shows instead. */
const MEDIA = {
  salon: ["276a", "156a", "280a", "259a", "46a"].map(id => ({ src: IMG(id), id })),   // hero: the centre frame, changing piece in this order
  walls: { a: "319", b: "201", c: "96a", d: "344" },                                  // hero: the four side frames
  lookbook: ["156a", "201", "55", "46a", "345"].map(id => ({ src: IMG(id), id })),    // catalogue pages: one plate per piece
  portrait: null,   // Navneet — a real photograph, never generated
  hands: null,      // her hands at the bead table — real photograph
  svc1: IMG("259a"), svc2: IMG("109a"), svc3: IMG("240"), svc4: IMG("225")
};

/* Written, not photographed. Her real suppliers. */
const MATERIALS = [
  { name:"Swarovski", origin:"Austria",
    note:"Machine-cut crystal, faceted to a tolerance the eye reads as light rather than glass. Used where a piece needs a point of hard brilliance against the softness of seed bead." },
  { name:"Miyuki", origin:"Japan",
    note:"Japanese seed bead and Delica cylinder. Uniform enough that a flat panel stays flat and a curve stays true — the reason intricate geometry holds its shape across hundreds of beads." },
  { name:"Toho", origin:"Japan",
    note:"The other Japanese house. A slightly rounder hole and a different sheen; chosen when a strand needs to sit softer and drape rather than hold." },
  { name:"Preciosa", origin:"Czech Republic",
    note:"Czech glass, with colour fired into the body of the bead rather than coated onto it. It does not rub away at the edges the way a surface-coated bead will." },
  { name:"Matubo", origin:"Czech Republic",
    note:"Shaped Czech beads — the pieces that let a structure turn a corner. Where a design steps, fans or locks, these are usually what is doing the work." },
  { name:"Fireline", origin:"California, USA",
    note:"A braided thread strong enough that a finished piece survives being worn, not just photographed. Navneet uses nothing else to hold the work together." }
];

const ORIGINS = ["Austria","Japan","Czech Republic","China","USA"];

const EXHIBITIONS = [
  // { year:"2027", name:"Exhibition name", where:"Venue, City · Month", upcoming:true },   — add as Navneet confirms them
];

/* Her journey. Drafted from her own bio — for her to correct and sign off. */
const ATELIER = {
  opening: "I have spent my life making things. Some of them were characters.",
  paragraphs: [
    "I trained at the National School of Drama and went to work. Ninety feature films in Hindi and Punjabi — <strong>Hum Hai Rahi Pyaar Ke</strong>, <strong>Raja Hindustani</strong>, <strong>Kya Kehna</strong>, <strong>Tum Bin</strong>, <strong>My Name Is Khan</strong>, <strong>Rocky Aur Rani Kii Prem Kahaani</strong> — more than three thousand episodes of television, and a show called <strong>Tara</strong> that people still stop me about.",
    "Acting was never the only thing I was doing. I painted. I designed costumes for films and interiors for people I knew. And I collected jewellery, which is how this began — first buying it, then taking it apart to see how it was held together, then making it. Fifteen years ago that became a brand called <strong>Sacred</strong>. Nobody taught me. I learnt it the slow way, by doing it badly and then doing it again.",
    "Luxe Bead Couture is where that practice has arrived. Every piece is worked by my own hands, out of the best material I can find anywhere in the world — Swarovski out of Austria, Miyuki and Toho out of Japan, Preciosa and Matubo out of the Czech Republic, Fireline thread from California. It is slow. It is meant to be. Nothing here is mass produced and nothing is made twice."
  ],
  pull: "Nothing here is mass produced. Nothing is made twice."
};
