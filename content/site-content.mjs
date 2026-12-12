export const site = {
  name: "HMART Building Solutions",
  phone: "+91 79944 40164",
  phoneHref: "+917994440164",
  whatsapp: "917994440164",
  email: "hmartbuildingsolutions@gmail.com",
  socialLinks: [
    {label: "Instagram", url: "https://www.instagram.com/hmart_building_solutions/"},
    {label: "Facebook", url: "https://www.facebook.com/profile.php?id=61576185532304"}
  ],
  sourceUrl: "https://www.hmartbs.com"
};

export const navigation = [
  ["Home", "/"],
  ["Roofing", "/roofing-materials"],
  ["Construction", "/construction-materials"],
  ["Services", "/services"],
  ["About", "/about-us"],
  ["Blog", "/blog"],
  ["Contact", "/contact-us"]
];

export const roofingProducts = [
  {
    id: "shingles", name: "Roofing Shingles", group: "Roofing", image: "/assets/products/roofing-shingles.jpg", width: 1080, height: 675,
    description: "A layered roofing option presented by HMART for homes, villas, resorts and commercial buildings, combining architectural character with weather protection.",
    source: "/roofing-materials"
  },
  {
    id: "stone-coated", name: "Stone-coated Roofing", group: "Roofing", image: "/assets/products/roofing-stone-coated.jpg", width: 500, height: 500,
    description: "A galvanised-steel roofing format finished with stone chips to achieve the appearance of traditional roof tiles.",
    source: "/roofing-materials"
  },
  {
    id: "tile-profile", name: "Tile-profile Sheets", group: "Roofing", image: "/assets/products/roofing-tile-profile.jpg", width: 1080, height: 1796,
    description: "Profiled metal roofing designed to echo traditional tiles for homes, villas, commercial buildings and renovation work.",
    source: "/roofing-materials"
  },
  {
    id: "puf", name: "PUF Roofing Sheets", group: "Roofing", image: "/assets/products/roofing-puf.jpg", width: 2000, height: 2000,
    description: "Insulated roofing panels listed for industrial buildings, warehouses, factories, commercial spaces and contemporary projects.",
    source: "/roofing-materials"
  },
  {
    id: "upvc", name: "UPVC Roofing Sheets", group: "Roofing", image: "/assets/products/roofing-upvc.jpg", width: 822, height: 822,
    description: "An unplasticised PVC roofing option listed for residential, commercial, industrial and agricultural applications.",
    source: "/roofing-materials"
  },
  {
    id: "trafford", name: "Trafford-profile Sheets", group: "Roofing", image: "/assets/products/roofing-trafford.jpg", width: 500, height: 500,
    description: "Profiled metal and aluminium roofing presented for residential, commercial and industrial applications.",
    source: "/roofing-materials"
  },
  {
    id: "gi", name: "GI Roofing Sheets", group: "Roofing", image: null,
    description: "Listed on HMART’s source Home page as part of its roofing range. Confirm available profiles, gauges and finishes directly with HMART.",
    source: "/"
  },
  {
    id: "polycarbonate", name: "Polycarbonate Roofing Sheets", group: "Roofing", image: null,
    description: "Listed on HMART’s source Home page as part of its roofing range. Confirm sheet formats, colours and current availability directly with HMART.",
    source: "/"
  },
  {
    id: "cladding", name: "Cladding Sheets", group: "Cladding & Panels", image: "/assets/products/roofing-cladding.jpg", width: 1000, height: 667,
    description: "Exterior and interior wall-covering sheets used to shape a building’s appearance and add a protective outer layer.",
    source: "/roofing-materials"
  },
  {
    id: "decking", name: "Decking Sheets", group: "Cladding & Panels", image: "/assets/products/roofing-decking.png", width: 235, height: 216,
    description: "Steel deck sheets used as a structural base for concrete floors, roofs and mezzanine systems.",
    source: "/roofing-materials"
  },
  {
    id: "cement-panels", name: "Cement Panels", group: "Cladding & Panels", image: "/assets/products/roofing-cement-panel.jpg", width: 800, height: 800,
    description: "Cement-based panels listed for walls, ceilings, partitions, facades and flooring applications.",
    source: "/roofing-materials"
  },
  {
    id: "cement-boards", name: "Cement Boards", group: "Cladding & Panels", image: "/assets/products/roofing-cement-board.jpg", width: 500, height: 500,
    description: "Building boards presented for walls, ceilings, partitions, flooring and exterior applications.",
    source: "/roofing-materials"
  }
];

export const constructionProducts = [
  {
    id: "hollow-bricks", name: "Hollow Bricks", image: "/assets/products/construction-hollow-bricks.jpg", width: 500, height: 500,
    description: "Hollow masonry units listed by HMART for wall and partition work. Confirm sizes and intended application before specification.", source: "/construction-materials"
  },
  {
    id: "aac-bricks", name: "AAC Bricks", image: "/assets/products/construction-aac-bricks.jpg", width: 800, height: 800,
    description: "Autoclaved Aerated Concrete bricks presented by HMART as a modern masonry option. Confirm available sizes and project requirements directly.", source: "/construction-materials"
  },
  {
    id: "country-bricks", name: "Country Bricks", image: "/assets/products/construction-country-bricks.jpg", width: 233, height: 217,
    description: "Traditional clay bricks listed for residential, commercial and heritage-oriented construction.", source: "/construction-materials"
  },
  {
    id: "tmt-bars", name: "TMT Bars", image: "/assets/products/construction-tmt-bars.jpg", width: 800, height: 534,
    description: "Thermo-mechanically treated reinforcement steel for residential, commercial, industrial and infrastructure construction.", source: "/construction-materials"
  },
  {
    id: "casuarina-poles", name: "Casuarina Poles", image: "/assets/products/construction-casuarina-poles.jpg", width: 212, height: 238,
    description: "Wooden poles listed for scaffolding, fencing, agricultural use and temporary support work.", source: "/construction-materials"
  },
  {
    id: "aggregates-sand", name: "Construction Aggregates & Sand", image: "/assets/products/construction-sand.jpg", width: 312, height: 162,
    description: "Sand and aggregate materials for concrete, plastering, masonry and other general construction work.", source: "/construction-materials"
  },
  {
    id: "cement", name: "Cement", image: "/assets/products/construction-cement.jpg", width: 398, height: 500,
    photos: [
      {image: "/assets/products/construction-cement-stacked-bags.png", width: 1536, height: 1024, alt: "Stacked unbranded cement bags on a pallet in a building-material warehouse", credit: "Illustrative cement product photo"},
      {image: "/assets/products/construction-cement-powder-detail.png", width: 1536, height: 1024, alt: "Close-up of dry grey cement powder beside a masonry trowel and an unbranded bag", credit: "Illustrative cement product photo"}
    ],
    description: "General cement products listed for homes, commercial buildings and industrial construction.", source: "/construction-materials"
  }
];

export const additionalHomeCategories = [
  "Flooring materials",
  "Plywood & boards",
  "Doors & windows",
  "Waterproofing products",
  "Tiles & sanitary ware"
];

export const services = [
  {
    id: "roofing", name: "Roofing Services",
    description: "Site inspection, material selection, supply, installation, maintenance, renovation and replacement support for residential, commercial and industrial roofing."
  },
  {
    id: "construction", name: "Construction Support",
    description: "Planning, material supply, execution coordination and project support for residential, commercial and industrial requirements."
  },
  {
    id: "waterproofing", name: "Waterproofing",
    description: "Waterproofing solutions for roofs, terraces, walls, bathrooms, basements and water tanks, subject to site assessment and confirmed scope."
  },
  {
    id: "planning", name: "Planning & Documentation",
    description: "Project planning, drawings, approvals and documentation support as described by the source site; exact deliverables are confirmed for each enquiry."
  }
];

export const videos = [
  { _id: "video-premium-cladding", title: "Premium cladding profile sheets", youtubeUrl: "https://www.youtube.com/watch?v=eXbYDgi_2Ao", description: "Roofing and cladding material video from HMART.", placement: "roofing", order: 0 },
  { _id: "video-stone-coated-roofing", title: "Stone-coated metal roofing sheets", youtubeUrl: "https://www.youtube.com/watch?v=1gbiUysyBx0", description: "Stone-coated roofing material video from HMART.", placement: "roofing", order: 1 },
  { _id: "video-matte-tile-sheet", title: "മാറ്റ് കളർ ടൈൽ ഷീറ്റ് | ആകർഷകമായ മേൽക്കൂരയ്ക്ക് 15 വർഷത്തെ വാറന്റി", youtubeUrl: "https://www.youtube.com/watch?v=RToPILCokZQ", description: "Matte-colour tile roofing sheet presented by HMART. Confirm current product specifications and warranty terms directly with HMART.", placement: "roofing", order: 2 },
  { _id: "video-trafford-roofing", title: "4,500 Sq. Ft. Matte Colour Trafford Roofing Sheets | 15-Year Warranty", youtubeUrl: "https://www.youtube.com/watch?v=LM7u8W5nK3E", description: "HMART matte-colour Trafford roofing sheet project. Confirm current product specifications and warranty terms directly with HMART.", placement: "roofing", order: 3 },
  { _id: "video-kca-delivery", title: "Roofing sheet delivery at KCA Cricket Ground, Kasaragod", youtubeUrl: "https://www.youtube.com/watch?v=f4xvOO5JwSU", description: "Roofing sheet delivery by HMART at KCA Cricket Ground, Kasaragod.", placement: "roofing", order: 4 },
  { _id: "video-aac-bricks", title: "AAC bricks", youtubeUrl: "https://www.youtube.com/watch?v=Xhk8XPYO1So", description: "Autoclaved Aerated Concrete material video from HMART.", placement: "construction", order: 0 }
];

export const company = {
  intro: "HMART Building Solutions is a sister concern of Kooraveettil Agencies, Kooraveettil Builders and Kooraveettil Paints. It brings roofing, construction materials, product guidance and project support together for residential, commercial and industrial requirements.",
  mission: "To provide dependable roofing and construction materials with informed service, customer-focused guidance and practical support for strong, safe and considered buildings.",
  vision: "To become a trusted provider of roofing and construction solutions, recognised for quality, innovation and customer care while supporting more durable and thoughtfully built places.",
  sisters: ["Kooraveettil Agencies", "Kooraveettil Builders", "Kooraveettil Paints"]
};
