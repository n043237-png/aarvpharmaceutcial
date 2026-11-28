export interface InitialCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  imageUrl: string;
  displayOrder: number;
}

export interface InitialConcern {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  icon: string;
  description: string;
  symptoms: string[];
  colorCode: string;
  displayOrder: number;
}

export interface InitialProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  brief: string;
  description: string;
  price: number;
  compareAtPrice: number;
  discountPercent: number;
  stock: number;
  dosage: string;
  benefits: string[];
  keyIngredients: Array<{ name: string; botanical: string; role: string }>;
  howToUse: string;
  safetyWarning: string;
  ayushCertified: boolean;
  gmpCertified: boolean;
  heavyMetalFree: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isNew: boolean;
  rating: number;
  reviewsCount: number;
  images: string[];
  categorySlug: string;
  concernSlugs: string[];
}

export const INITIAL_CATEGORIES: InitialCategory[] = [
  {
    id: "cat-pain-joint",
    name: "Joint & Pain Management",
    slug: "joint-and-pain-care",
    description: "Therapeutic herbal oils and systemic formulations for chronic arthritis, sciatica, and neuromuscular stiffness.",
    icon: "ShieldAlert",
    imageUrl: "/images/categories/joint-pain.jpg",
    displayOrder: 1,
  },
  {
    id: "cat-digestive",
    name: "Digestion & Metabolism",
    slug: "digestion-and-metabolism",
    description: "Classical Ayurvedic deepana & pachana herbs restoring Agni, gut flora, and metabolic balance.",
    icon: "Activity",
    imageUrl: "/images/categories/digestion.jpg",
    displayOrder: 2,
  },
  {
    id: "cat-immunity-vitality",
    name: "Immunity & Vitality",
    slug: "immunity-and-vitality",
    description: "Rasayana rejuvenation formulations designed to nourish Ojas, boost stamina, and combat oxidative stress.",
    icon: "Sparkles",
    imageUrl: "/images/categories/vitality.jpg",
    displayOrder: 3,
  },
  {
    id: "cat-chronic-care",
    name: "Specialized Formulations",
    slug: "specialized-formulations",
    description: "Targeted Ayurvedic remedies crafted for complex physiological imbalances and therapeutic recovery.",
    icon: "HeartPulse",
    imageUrl: "/images/categories/specialized.jpg",
    displayOrder: 4,
  },
];

export const INITIAL_CONCERNS: InitialConcern[] = [
  {
    id: "con-paralysis-joint",
    name: "Joint Stiffness & Neuromuscular Care",
    slug: "joint-stiffness-neuromuscular",
    tagline: "Deep penetrating medicated lipids for chronic immobility",
    icon: "Flame",
    description: "Comprehensive care for arthritis, lumbar spondylosis, and neuromuscular weakness.",
    symptoms: ["Joint inflammation", "Sciatic nerve pain", "Reduced mobility", "Muscle spasms"],
    colorCode: "#B87A1B",
    displayOrder: 1,
  },
  {
    id: "con-anorectal-care",
    name: "Piles & Anorectal Wellness",
    slug: "piles-anorectal-wellness",
    tagline: "Natural vein toning and gentle colon transit support",
    icon: "ShieldCheck",
    description: "Holistic herbal management of inflamed hemorrhoidal cushions, fissures, and chronic constipation.",
    symptoms: ["Painful bowel movements", "Bleeding piles", "Anal itching", "Chronic strain"],
    colorCode: "#276E4B",
    displayOrder: 2,
  },
  {
    id: "con-uric-acid",
    name: "Uric Acid & Gout Balance",
    slug: "uric-acid-gout-balance",
    tagline: "Natural renal filtration and crystalline deposit clearance",
    icon: "Droplets",
    description: "Purifying herbs that optimize kidney filtration and soothe inflamed small joints.",
    symptoms: ["High serum uric acid", "Great toe throbbing", "Joint crystal swelling", "Renal sluggishness"],
    colorCode: "#1E583C",
    displayOrder: 3,
  },
  {
    id: "con-stress-stamina",
    name: "Stress, Sleep & Stamina",
    slug: "stress-sleep-stamina",
    tagline: "Adaptogenic root extracts calibrated for neurological resilience",
    icon: "Moon",
    description: "Potent adaptogens modulating cortisol levels and promoting deep restorative cellular sleep.",
    symptoms: ["Mental fatigue", "Restless sleep", "Elevated cortisol", "Low physical vigor"],
    colorCode: "#643B1B",
    displayOrder: 4,
  },
  {
    id: "con-gut-detox",
    name: "Digestive Detox & Gut Flora",
    slug: "digestive-detox-gut-flora",
    tagline: "Deep cellular cleanse of accumulated digestive endotoxins (Ama)",
    icon: "RefreshCw",
    description: "Gentle therapeutic powders restoring gut transit and eliminating systemic metabolic toxins.",
    symptoms: ["Gas and bloating", "Sluggish digestion", "Hyperacidity", "Toxic coating on tongue"],
    colorCode: "#368A60",
    displayOrder: 5,
  },
];

export const INITIAL_PRODUCTS: InitialProduct[] = [
  {
    id: "prod-paralytic-go",
    name: "AARV Paralytic-Go Oil",
    slug: "aarv-paralytic-go-oil",
    sku: "AARV-PGO-200",
    brief: "Intensive 32-herb classical medicated oil for chronic neuromuscular pain, stroke recovery therapy, and joint stiffness.",
    description: "AARV Paralytic-Go Oil is a clinically proven, high-potency Ayurvedic taila formulation decocted through authentic Kshirapaka and Murchhana processes. Infused with potent herbs including Bala, Nirgundi, and Dashamoola, it penetrates deep into neuromuscular tissues, enhancing microcirculation, restoring nerve conductivity, and pacifying aggravated Vata dosha in stiffened joints.",
    price: 849,
    compareAtPrice: 1199,
    discountPercent: 29,
    stock: 45,
    dosage: "Apply 10-15 ml warm oil gently over affected joints or limbs twice daily followed by warm fomentation.",
    benefits: [
      "Rapidly alleviates joint stiffness and chronic inflammation",
      "Stimulates nerve pathways and microcirculation",
      "Nourishes degenerated cartilage and periarticular tissues",
      "Traditional support for stroke rehabilitation and sciatica relief"
    ],
    keyIngredients: [
      { name: "Mahanarayana Taila", botanical: "Polyherbal Compound", role: "Pacifies severe Vata and lubricates joints" },
      { name: "Nirgundi", botanical: "Vitex negundo", role: "Potent analgesic and anti-inflammatory alkaloid matrix" },
      { name: "Bala", botanical: "Sida cordifolia", role: "Strengthens peripheral nerves and muscular tone" },
      { name: "Gandhapura", botanical: "Gaultheria fragrantissima", role: "Natural methyl salicylate for instantaneous pain relief" }
    ],
    howToUse: "Take lukewarm oil on palms, massage gently in clockwise circular motions over joints for 10-15 minutes. Avoid direct cold air exposure for 1 hour after application.",
    safetyWarning: "For external therapeutic use only. Do not apply on open abrasions or cut skin surfaces.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    rating: 4.9,
    reviewsCount: 184,
    images: [
      "/images/products/paralytic-go-oil.png",
      "/images/products/oil-lifestyle.png"
    ],
    categorySlug: "joint-and-pain-care",
    concernSlugs: ["joint-stiffness-neuromuscular"],
  },
  {
    id: "prod-pileflix",
    name: "AARV Pileflix Powder",
    slug: "aarv-pileflix-powder",
    sku: "AARV-PFL-100",
    brief: "Advanced anorectal care formulation for rapid hemorrhoidal shrinkage, painless evacuation, and vascular healing.",
    description: "AARV Pileflix is a specialized therapeutic powder formulated to treat internal and external hemorrhoids, anal fissures, and venous congestion. Formulated with Haritaki, Nagkesar, and Jimikand, it eliminates chronic constipation, reduces pelvic venous pressure, and promotes rapid mucosal regeneration.",
    price: 649,
    compareAtPrice: 899,
    discountPercent: 27,
    stock: 60,
    dosage: "5 grams (1 measuring scoop) with warm water at bedtime.",
    benefits: [
      "Stops bleeding and soothes acute anorectal burning within 48-72 hours",
      "Shrinks swollen hemorrhoidal mass naturally",
      "Regulates bowel movements without causing laxative dependency",
      "Prevents recurrence by tonifying gastrointestinal smooth muscle"
    ],
    keyIngredients: [
      { name: "Nagkesar", botanical: "Mesua ferrea", role: "Classical haemostatic agent that arrests bleeding" },
      { name: "Surana (Jimikand)", botanical: "Amorphophallus paeoniifolius", role: "Reduces pile mass vascularity" },
      { name: "Haritaki", botanical: "Terminalia chebula", role: "Gentle natural peristaltic colon cleanser" },
      { name: "Neem Seed Extract", botanical: "Azadirachta indica", role: "Antiseptic and promotes rapid fissure healing" }
    ],
    howToUse: "Mix 1 full scoop in 150ml lukewarm water. Consume 30 minutes after dinner before retiring to bed.",
    safetyWarning: "Maintain high dietary fiber intake and drink at least 2.5 liters of clean water daily.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    rating: 4.8,
    reviewsCount: 142,
    images: [
      "/images/products/pileflix-powder.png"
    ],
    categorySlug: "specialized-formulations",
    concernSlugs: ["piles-anorectal-wellness", "digestive-detox-gut-flora"],
  },
  {
    id: "prod-lauric",
    name: "AARV Lauric Powder",
    slug: "aarv-lauric-powder",
    sku: "AARV-LRC-150",
    brief: "Clinically formulated botanical compound for serum uric acid clearance, renal detoxification, and crystal dissolution.",
    description: "AARV Lauric is engineered to address hyperuricemia and crystal-induced gouty arthritis. Its concentrated bioactive flavonoids from Punarnava, Gokhru, and Giloy inhibit xanthine oxidase enzymes naturally, assisting kidney tubules in filtering excess uric acid crystals.",
    price: 749,
    compareAtPrice: 999,
    discountPercent: 25,
    stock: 55,
    dosage: "1 teaspoon (approx 4-5g) twice daily with warm water 30 minutes before meals.",
    benefits: [
      "Optimizes renal uric acid clearance and urinary excretion",
      "Dissolves sharp urate microcrystals deposited in toe joints",
      "Prevents chronic kidney stones and inflammatory gout attacks",
      "Balances Pitta-Vata vitiation in synovial fluid"
    ],
    keyIngredients: [
      { name: "Punarnava", botanical: "Boerhavia diffusa", role: "Renowned renal detoxifier and natural diuretic" },
      { name: "Gokshura", botanical: "Tribulus terrestris", role: "Flushes urinary metabolic debris and protects kidneys" },
      { name: "Guduchi (Giloy)", botanical: "Tinospora cordifolia", role: "Anti-inflammatory and purifies blood" },
      { name: "Manjistha", botanical: "Rubia cordifolia", role: "Lymphatic purifier and reduces joint erythema" }
    ],
    howToUse: "Stir 1 level teaspoon in lukewarm water. Drink once in the morning on an empty stomach and once in the evening.",
    safetyWarning: "Avoid excessive consumption of purine-rich foods, red meat, and alcohol during the therapeutic cycle.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    rating: 4.8,
    reviewsCount: 98,
    images: [
      "/images/products/lauric-powder.png"
    ],
    categorySlug: "specialized-formulations",
    concernSlugs: ["uric-acid-gout-balance"],
  },
  {
    id: "prod-lysick",
    name: "AARV Lysick Powder",
    slug: "aarv-lysick-powder",
    sku: "AARV-LSK-120",
    brief: "Therapeutic herbal blend for metabolic rejuvenation, lipid balance, and cellular liver revitalization.",
    description: "AARV Lysick combines potent hepatoprotective and lipolytic herbs that enhance hepatic bile synthesis, optimize lipid profiles, and accelerate metabolic clearance. Ideal for sluggish metabolism, fatty liver management, and post-illness debility.",
    price: 699,
    compareAtPrice: 950,
    discountPercent: 26,
    stock: 70,
    dosage: "3 to 5g with lukewarm water or buttermilk twice daily.",
    benefits: [
      "Revitalizes sluggish liver hepatocytes and enzyme profiles",
      "Assists in healthy lipid metabolism and cholesterol balance",
      "Eliminates metabolic lethargy and restores cellular vitality",
      "Pure organic herbs with zero synthetic fillers"
    ],
    keyIngredients: [
      { name: "Bhumi Amla", botanical: "Phyllanthus niruri", role: "Clinically proven hepatoprotective antioxidant" },
      { name: "Kalmegh", botanical: "Andrographis paniculata", role: "Stimulates liver bile and cleanses blood toxins" },
      { name: "Katuki", botanical: "Picrorhiza kurroa", role: "Regulates lipid enzymes and normalizes bilirubin" }
    ],
    howToUse: "Consume with half a glass of warm water or spiced buttermilk before meals.",
    safetyWarning: "Consult your Ayurvedic physician if pregnant or undergoing specific prescription medication.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: false,
    isFeatured: true,
    isNew: true,
    rating: 4.7,
    reviewsCount: 64,
    images: [
      "/images/products/lysick-powder.png"
    ],
    categorySlug: "digestion-and-metabolism",
    concernSlugs: ["digestive-detox-gut-flora"],
  },
  {
    id: "prod-cyclociz",
    name: "AARV Cyclociz Powder",
    slug: "aarv-cyclociz-powder",
    sku: "AARV-CCZ-150",
    brief: "Synergistic botanical complex supporting hormonal equilibrium, endocrine rhythm, and reproductive vitality.",
    description: "AARV Cyclociz is formulated following classical Stri-Roga Ayurvedic principles. Rich in natural phytoestrogens and uterine tonics like Shatavari, Ashoka, and Lodhra, it restores cyclical harmony, minimizes cramping, and nourishes the endocrine axis.",
    price: 799,
    compareAtPrice: 1099,
    discountPercent: 27,
    stock: 50,
    dosage: "1 teaspoon twice daily with milk or warm water.",
    benefits: [
      "Promotes regular physiological cycles and hormonal harmony",
      "Relieves menstrual cramps, mood swings, and bloating",
      "Nourishes ovarian tissues and enhances vitality",
      "100% natural, hormone-free therapeutic preparation"
    ],
    keyIngredients: [
      { name: "Ashoka Bark", botanical: "Saraca asoca", role: "Time-tested uterine sedative and tonic" },
      { name: "Lodhra", botanical: "Symplocos racemosa", role: "Balances estrogen-progesterone cyclical rhythm" },
      { name: "Shatavari", botanical: "Asparagus racemosus", role: "Adaptogenic female rejuvenator and rasayana" }
    ],
    howToUse: "Blend 1 teaspoon in warm cow's milk or almond milk, sweetened with organic jaggery if preferred.",
    safetyWarning: "Not intended for use during pregnancy without professional medical supervision.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: false,
    isFeatured: true,
    isNew: true,
    rating: 4.9,
    reviewsCount: 89,
    images: [
      "/images/products/cyclociz-powder.png"
    ],
    categorySlug: "specialized-formulations",
    concernSlugs: ["stress-sleep-stamina"],
  },
  {
    id: "prod-ashwagandha",
    name: "AARV Ashwagandha Supreme Powder",
    slug: "aarv-ashwagandha-supreme-powder",
    sku: "AARV-ASH-200",
    brief: "Single-origin wildcrafted Withania Somnifera root powder standardized for premium withanolide content.",
    description: "Crafted from hand-harvested Nagori Ashwagandha roots processed at low temperatures to preserve thermolabile withanolides. AARV Ashwagandha Supreme acts as a potent adaptogen that buffers the hypothalamic-pituitary-adrenal (HPA) axis, lowering serum cortisol and restoring physical endurance.",
    price: 499,
    compareAtPrice: 699,
    discountPercent: 28,
    stock: 90,
    dosage: "3g (half a teaspoon) with warm milk and a pinch of cardamom at night.",
    benefits: [
      "Clinically helps reduce stress, anxiety, and elevated cortisol",
      "Enhances muscle recovery, stamina, and testosterone vitality",
      "Promotes deep delta-wave sleep without morning grogginess",
      "Standardized 5%+ total withanolides assay"
    ],
    keyIngredients: [
      { name: "Pure Ashwagandha Root", botanical: "Withania somnifera", role: "Adaptogen, nerve tonic, and cellular rejuvenator" }
    ],
    howToUse: "Boil gently with 1 cup of whole milk and organic honey or consume with warm water before sleep.",
    safetyWarning: "Safe for daily consumption. Keep container tightly sealed in a cool, dry place.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    rating: 4.9,
    reviewsCount: 230,
    images: [
      "/images/products/ashwagandha-powder.png"
    ],
    categorySlug: "immunity-and-vitality",
    concernSlugs: ["stress-sleep-stamina"],
  },
  {
    id: "prod-amritatav-kwath",
    name: "AARV Amritatav Kwath Decoction",
    slug: "aarv-amritatav-kwath",
    sku: "AARV-AMT-250",
    brief: "Immuno-modulatory coarse herbal decoction blend strengthening systemic immunity and respiratory resilience.",
    description: "An authentic coarse herbal mixture formulated according to classical Ayurvedic Kashayam traditions. Featuring Guduchi (Amrita), Tulsi, Sunthi, and Maricha, it protects the respiratory tract against seasonal viral stress, dispels phlegm, and bolsters innate immunity.",
    price: 449,
    compareAtPrice: 599,
    discountPercent: 25,
    stock: 65,
    dosage: "Boil 10g in 300ml water until reduced to 100ml. Strain and drink warm.",
    benefits: [
      "Strengthens first-line mucosal immunity against seasonal pathogens",
      "Clears respiratory congestion and pacifies bronchial irritation",
      "Combats chronic fatigue and recurrent seasonal allergies",
      "Free from preservatives, added sugars, or artificial colorants"
    ],
    keyIngredients: [
      { name: "Guduchi", botanical: "Tinospora cordifolia", role: "Prime immunomodulator and Rasayana" },
      { name: "Krishna Tulsi", botanical: "Ocimum sanctum", role: "Antiviral and respiratory bronchodilator" },
      { name: "Shunthi (Dry Ginger)", botanical: "Zingiber officinale", role: "Bio-enhancer and clears chest mucus" }
    ],
    howToUse: "Simmer in boiling water for 10 minutes until concentrated. Add a drop of organic honey if desired.",
    safetyWarning: "Drink warm for optimal bioavailability.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    rating: 4.8,
    reviewsCount: 75,
    images: [
      "/images/products/amritatav-kwath.png"
    ],
    categorySlug: "immunity-and-vitality",
    concernSlugs: ["digestive-detox-gut-flora"],
  },
  {
    id: "prod-brawny",
    name: "AARV Brawny Strength Formulation",
    slug: "aarv-brawny-strength",
    sku: "AARV-BRW-200",
    brief: "Classical Ayurvedic strength, vigor, and neuromuscular stamina formula for men and athletic recovery.",
    description: "AARV Brawny brings together gold-standard Vajikarana and Rasayana botanicals including Safed Musli, Kaunch Beej, Gokshura, and purified Shilajit. It replenishes Dhatus (bodily tissues), accelerates muscular recovery, and revitalizes energy reserves.",
    price: 999,
    compareAtPrice: 1399,
    discountPercent: 28,
    stock: 40,
    dosage: "1 teaspoon (5g) twice daily with milk.",
    benefits: [
      "Dramatically boosts stamina, physical vigor, and vitality",
      "Accelerates post-exertion muscle repair and joint lubrication",
      "Enhances natural endurance and mental focus",
      "Contains pure Himalayan Purified Shilajit and Safed Musli"
    ],
    keyIngredients: [
      { name: "Safed Musli", botanical: "Chlorophytum borivilianum", role: "Bioactive saponins for vigor and muscle mass" },
      { name: "Kaunch Beej", botanical: "Mucuna pruriens", role: "Natural source of L-dopa for dopamine & motor drive" },
      { name: "Shilajit (Shuddha)", botanical: "Asphaltum punjabianum", role: "84+ ionic trace minerals and fulvic acid" }
    ],
    howToUse: "Consume with a glass of warm milk 1 hour after breakfast and 1 hour before sleep.",
    safetyWarning: "Recommended for adults over 18 years of age.",
    ayushCertified: true,
    gmpCertified: true,
    heavyMetalFree: true,
    isBestSeller: true,
    isFeatured: true,
    isNew: true,
    rating: 4.9,
    reviewsCount: 165,
    images: [
      "/images/products/brawny-strength.png"
    ],
    categorySlug: "immunity-and-vitality",
    concernSlugs: ["stress-sleep-stamina"],
  }
];
