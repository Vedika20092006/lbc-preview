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

/* Navneet's pieces. Finished-product photos still to come — images:[] shows empty frames.
   NAMES are working names by colourway — Navneet renames. PRICES are null until she sets them
   (a null price shows "Price on request" and the piece can't go in the bag yet).
   tone: the jewel colour the scroll scenes fade to for this piece.
   feature: order in the home-page colour scroll (omit = not featured). */
const IMG = (set, role) => `assets/img/pieces/${set}/${role}`;
const PIECES = [
  { id:"emerald-coral", name:"Emerald & Coral", category:"Collar sets", price:null, status:"available", year:"TODO",
    tone:"#0F3D30", feature:1, isNew:true, includes:["Collar","Chandelier earrings"],
    images:["assets/media/models/model-emerald-collar.jpg"],
    blurb:"Emerald octagons set in gold, on a coral-and-pearl net, finished with iridescent drops.",
    description:"TODO — Navneet's words. A collar of octagonal emerald stones, each framed in gold bugle and seed bead, set into a net of coral crystal and pearl, with faceted iridescent drops along the lower edge. Comes with matching chandelier earrings.",
    materials:["Crystal pearl","Coral crystal","Emerald octagon stones","Gold seed & bugle bead","Iridescent briolette drops"],
    dimensions:"TODO" },

  { id:"aqua-drop", name:"Aqua Drop", category:"Collar sets", price:null, status:"available", year:"TODO",
    tone:"#154A52", feature:2, isNew:true, includes:["Collar","Earrings","Ring"],
    images:["assets/media/models/model-aqua-choker.jpg"],
    blurb:"Opal stones in gold lattice, blue pearl, and a fringe of aqua drops.",
    description:"TODO — Navneet's words. Opal stones framed in gold lattice over blue-grey pearl, with a fringe of faceted aqua drops. The set includes matching earrings and a ring.",
    materials:["Blue-grey pearl","Opal stones","Aqua faceted drops","Gold seed & bugle bead"],
    dimensions:"TODO" },

  { id:"ruby-pearl", name:"Ruby & Pearl", category:"Collar sets", price:null, status:"available", year:"TODO",
    tone:"#5E0F1E", feature:3, isNew:true, includes:["Collar","Ring"],
    images:["assets/media/models/model-earrings.jpg"],
    blurb:"Ruby crystal in a gold figure-of-eight lattice, on a bed of pearl.",
    description:"TODO — Navneet's words. Ruby-red stones wrapped in a continuous gold lattice, over rows of pearl. The matching ring repeats the centre motif.",
    materials:["Ruby crystal","Crystal pearl","Gold seed bead"],
    dimensions:"TODO" },

  { id:"antique-emerald", name:"Antique Emerald", category:"Collar sets", price:null, status:"available", year:"TODO",
    tone:"#1C3A26", feature:4, isNew:true, includes:["Collar","Earrings"],
    images:["assets/media/models/model-emerald-set.jpg"],
    blurb:"Emerald and antique gold, with green drops falling from every link.",
    description:"TODO — Navneet's words. Emerald crystal in antique-gold settings, bronze-gold pearl, and faceted green drops. Matching long earrings.",
    materials:["Bronze-gold pearl","Emerald crystal","Green faceted drops","Antique-gold seed bead"],
    dimensions:"TODO" },

  { id:"rose-gold-lattice", name:"Rose Gold Lattice", category:"Collar sets", price:null, status:"available", year:"TODO",
    tone:"#5A2C28", feature:5, includes:["Collar","Earrings","Bracelet"],
    images:["assets/media/models/model-lattice-bw.jpg"],
    blurb:"Rose-gold crystal and pearl, worked as a diamond lattice.",
    description:"TODO — Navneet's words. Rose-gold crystal bicones and pearl in a diamond lattice, closed with a pavé magnetic clasp. Comes with pearl-drop earrings and a matching bracelet.",
    materials:["Rose-gold crystal","Crystal pearl","Rose-gold seed bead","Pavé magnetic clasp"],
    dimensions:"TODO" },

  { id:"garnet-v", name:"Garnet V", category:"V-collars", price:null, status:"available", year:"TODO",
    tone:"#4A0E20", feature:6, includes:["V-collar"],
    images:["assets/media/models/model-garnet-v.jpg"],
    blurb:"Four rows of garnet crystal edged in gold, meeting in a point.",
    description:"TODO — Navneet's words. A V-collar of deep garnet crystal in four rows, each edged with gold seed bead, meeting in a sharp point at the centre.",
    materials:["Garnet crystal","Gold seed bead"],
    dimensions:"TODO" },

  { id:"cobalt-v", name:"Cobalt V", category:"V-collars", price:null, status:"available", year:"TODO",
    tone:"#16203C", feature:7, includes:["V-collar"],
    images:["assets/media/models/model-collar-bw.jpg"],
    blurb:"The V-collar again, in cobalt blue and antique gold.",
    description:"TODO — Navneet's words. Cobalt crystal in four rows edged with antique-gold seed bead, falling to a point.",
    materials:["Cobalt crystal","Antique-gold seed bead"],
    dimensions:"TODO" },

  { id:"smoked-topaz", name:"Smoked Topaz", category:"Collars", price:null, status:"available", year:"TODO",
    tone:"#3A2812", feature:8, includes:["Collar"],
    images:["assets/media/models/still-necklace.jpg"],
    blurb:"Bronze and topaz, with twisted drops that catch the light.",
    description:"TODO — Navneet's words. Topaz stones in bronze lattice over bronze pearl, with a fringe of twisted smoky drops.",
    materials:["Bronze pearl","Topaz crystal","Twisted smoky drops","Bronze seed bead"],
    dimensions:"TODO" },

  { id:"emerald-dori", name:"Emerald Dori Choker", category:"Chokers", price:null, status:"available", year:"TODO",
    tone:"#0F4237", includes:["Choker","Pearl-drop earrings"],
    images:["assets/media/models/model-dori-choker.jpg"],
    blurb:"Emerald and cream pearl, tied with a gold dori and a pearl tassel.",
    description:"TODO — Navneet's words. A choker of emerald stones and cream pearl that ties at the back with a traditional gold dori, finished with a tassel of pearl drops. With matching earrings hung with large pearls.",
    materials:["Emerald crystal","Cream pearl","Gold dori","Pearl tassel"],
    dimensions:"TODO" },

  { id:"pearl-lime-fringe", name:"Pearl & Lime Fringe", category:"Fringe", price:null, status:"available", year:"TODO",
    tone:"#34502C", includes:["Fringe necklace","Earrings"],
    images:[],
    blurb:"Strands of pearl falling into a fringe, tipped with lime crystal.",
    description:"TODO — Navneet's words. Rows of pearl that break into a long fringe, each strand tipped with lime crystal. With matching fringe earrings.",
    materials:["Crystal pearl","Lime crystal bicone"],
    dimensions:"TODO" },

  { id:"confetti-rope", name:"Confetti Rope", category:"Ropes", price:null, status:"available", year:"TODO",
    tone:"#3A2438", includes:["Rope necklace","Earrings"],
    images:[],
    blurb:"A rope of ruby, aqua, champagne and clear crystal in turn.",
    description:"TODO — Navneet's words. A rope of faceted crystal that moves through ruby, aqua, champagne and clear. With long matching earrings.",
    materials:["Faceted crystal","Seed bead"],
    dimensions:"TODO" },

  { id:"the-coin", name:"The Coin", category:"Pendants", price:null, status:"available", year:"TODO",
    tone:"#1D3B34", includes:["Pendant necklace"],
    images:[],
    blurb:"An antique-style coin in a gold frame, on a rope of clear and emerald crystal.",
    description:"TODO — Navneet's words. A coin pendant in a gold, stone-set frame, hung from a rope of clear crystal stitched with emerald.",
    materials:["Clear crystal","Emerald crystal","Coin pendant"],
    dimensions:"TODO" }
];

/* Media slots. Empty = an elegant placeholder frame shows instead.
   Fill these when the finished-product shoot and the Higgsfield pass land. */
const MEDIA = {
  heroStill: "assets/media/models/model-emerald-collar.jpg",   // PLACEHOLDER model — swap for the real campaign shot
  hero: "assets/media/hero-still.jpg",       // wide still or .mp4 — full-bleed behind the wordmark
  film: null, filmFrames: { dir:"assets/media/film", dirMobile:"assets/media/film-m", count:121 },       // .mp4 the scroll film plays/scrubs (Higgsfield: slow turn of a piece on a dark ground)
  filmPoster: "assets/media/film-poster.jpg", // still frame shown before the film loads
  portrait: null,   // Navneet — a real photograph, never generated
  hands: null,      // her hands at the bead table — real photograph
  // PLACEHOLDERS (Higgsfield, generated): replace with the real shoot
  svc1:"assets/media/models/model-aqua-choker.jpg", svc2:"assets/media/models/still-hands.jpg", svc3:"assets/media/models/still-necklace.jpg", svc4:"assets/media/models/model-lattice-bw.jpg"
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
