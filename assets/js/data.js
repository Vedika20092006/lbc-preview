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

/* Navneet's pieces — her real photographs (Nov 2026 shoot). Placeholders removed.
   NAMES are working names by colourway — Navneet renames. PRICES are null until she sets them
   (a null price shows "On request" and the piece can't go in the bag yet).
   reel: the order these appear in the revolving hero (omit = not in the hero). */
const PIX = f => `assets/media/pieces/${f}.jpg`;
const PIECES = [
  { id:"emerald-coral", name:"Emerald & Coral", category:"Collars", price:null, status:"available", year:"2026",
    isNew:true, includes:["Collar"], images:[PIX("p78")],
    blurb:"Emerald octagons framed in gold, on a net of coral crystal and pearl, with iridescent drops.",
    description:"TODO — Navneet's words. Octagonal emerald stones, each framed in gold bugle and seed bead, set into a lattice of coral crystal and pearl. Faceted iridescent drops fall from every link; the collar closes with a gold filigree box clasp.",
    materials:["Emerald octagon stones","Coral crystal","Crystal pearl","Gold seed & bugle bead","Iridescent briolette drops"],
    dimensions:"TODO" },

  { id:"aqua-drop", name:"Aqua Drop", category:"Collars", price:null, status:"available", year:"2026",
    isNew:true, reel:1, includes:["Collar"], images:[PIX("p79"), PIX("p80")],
    blurb:"Opal stones in a gold lattice, blue pearl, and a fringe of aqua drops.",
    description:"TODO — Navneet's words. Opal stones framed in gold, linked by a figure-of-eight lattice over blue-grey pearl, with a fringe of faceted aqua drops. Closes with a gold filigree box clasp. The earrings are its pair.",
    materials:["Blue-grey crystal pearl","Opal stones","Aqua faceted drops","Gold seed & bugle bead"],
    dimensions:"TODO" },

  { id:"aqua-drop-earrings", name:"Aqua Drop Earrings", category:"Earrings", price:null, status:"available", year:"2026",
    isNew:true, reel:2, includes:["Pair of earrings"], images:[PIX("p81"), PIX("p82")],
    blurb:"Two opal stones set in gold and ringed with pearl, ending in an aqua drop.",
    description:"TODO — Navneet's words. Two opal stones, each framed in gold bugle and seed bead and ringed with blue-grey pearl, hung one above the other and finished with a faceted aqua drop. Gold lever-back hooks. The pair to the Aqua Drop collar.",
    materials:["Opal stones","Blue-grey crystal pearl","Aqua faceted drop","Gold seed & bugle bead","Gold lever-back hooks"],
    dimensions:"TODO" },

  { id:"topaz-rose", name:"Topaz & Rose Pearl", category:"Bracelets", price:null, status:"available", year:"2026",
    isNew:true, reel:3, includes:["Bracelet"], images:[PIX("p83"), PIX("p84")],
    blurb:"Smoked topaz in bronze settings, rose pearl and amber bicones, linked like a deco chain.",
    description:"TODO — Navneet's words. Smoked-topaz stones set on the diagonal in bronze bugle and seed bead, each cradled by rose pearls and amber crystal bicones, joined link to link and closed with a gold filigree clasp.",
    materials:["Smoked topaz crystal","Rose crystal pearl","Amber crystal bicones","Bronze seed & bugle bead","Gold filigree clasp"],
    dimensions:"TODO" },

  { id:"amethyst-rose", name:"Amethyst & Rose Pearl", category:"Earrings", price:null, status:"available", year:"2026",
    reel:4, includes:["Pair of earrings"], images:[PIX("p85")],
    blurb:"A long gold lattice falling to a ring of amethyst crystal and a single rose pearl.",
    description:"TODO — Navneet's words. A woven gold stem falls from pavé-set hooks to an open medallion of amethyst opal bicones and clear crystal, set off by one large rose pearl.",
    materials:["Amethyst opal bicones","Clear AB crystal","Rose crystal pearl","Gold seed bead","Pavé hooks"],
    dimensions:"TODO" }
];

/* Media slots. Empty = an elegant placeholder frame shows instead. */
const MEDIA = {
  reel: [PIX("p79"), PIX("p81"), PIX("p83"), PIX("p85"), PIX("p82"), PIX("p84")],  // revolving hero, in order
  scenes: [  // scroll hero: her real pieces placed on styled surfaces (tools/composite_scene.py), in this order
    { d:"assets/media/scenes/sc1.jpg", m:"assets/media/scenes/sc1-m.jpg", id:"emerald-coral" },
    { d:"assets/media/scenes/sc2.jpg", m:"assets/media/scenes/sc2-m.jpg", id:"aqua-drop-earrings" },
    { d:"assets/media/scenes/sc3.jpg", m:"assets/media/scenes/sc3-m.jpg", id:"topaz-rose" },
    { d:"assets/media/scenes/sc4.jpg", m:"assets/media/scenes/sc4-m.jpg", id:"aqua-drop" },
    { d:"assets/media/scenes/sc5.jpg", m:"assets/media/scenes/sc5-m.jpg", id:"amethyst-rose" } ],
  portrait: null,   // Navneet — a real photograph, never generated
  hands: null,      // her hands at the bead table — real photograph
  svc1:PIX("p80"), svc2:PIX("p84"), svc3:PIX("p82"), svc4:PIX("p85")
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
  { year:"2026", name:"TODO — Upcoming show", where:"City · Month", upcoming:true },
  { year:"2025", name:"TODO — Exhibition name", where:"Venue, City" },
  { year:"2025", name:"TODO — Exhibition name", where:"Venue, City" },
  { year:"2024", name:"TODO — Exhibition name", where:"Venue, City" },
  { year:"2023", name:"TODO — First showing", where:"Venue, City" }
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
