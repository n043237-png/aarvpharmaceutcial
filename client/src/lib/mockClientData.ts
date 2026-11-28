import { Category, Concern, Product } from '@/types';

export const CLIENT_CATEGORIES: Category[] = [
  {
    "id": "cat-pain-joint",
    "name": "Joint & Pain Care",
    "slug": "joint-and-pain-care",
    "description": "Therapeutic medicated oils, classical Guggulus, and anti-inflammatory formulations for arthritis, sciatica, back pain, and neuromuscular stiffness.",
    "icon": "ShieldAlert",
    "displayOrder": 1,
    "productCount": 8
  },
  {
    "id": "cat-immunity-vitality",
    "name": "Vitality, Stamina & Rasayana",
    "slug": "immunity-and-vitality",
    "description": "Rejuvenating adaptogenic Rasayanas, herbal vitality powders, and classical tonics formulated to nourish Ojas, stamina, and recovery.",
    "icon": "Sparkles",
    "displayOrder": 2,
    "productCount": 12
  },
  {
    "id": "cat-blood-skin",
    "name": "Blood & Skin Care",
    "slug": "blood-and-skin-care",
    "description": "Classical blood-purifying Kwaths, herbal hair oils, and botanical face treatments for clear skin, eczema, vitiligo, and hair health.",
    "icon": "HeartPulse",
    "displayOrder": 3,
    "productCount": 9
  },
  {
    "id": "cat-digestive",
    "name": "Digestion & Acidity",
    "slug": "digestion-and-metabolism",
    "description": "Traditional Churnas, Bhasmas, and Pishtis restoring gut flora, relieving chronic hyperacidity, gas, constipation, and piles.",
    "icon": "Activity",
    "displayOrder": 4,
    "productCount": 12
  },
  {
    "id": "cat-liver-metabolic",
    "name": "Liver & Blood Sugar",
    "slug": "liver-and-metabolic",
    "description": "Targeted botanical extracts for healthy glucose metabolism, liver detoxification, and cellular antioxidant defense.",
    "icon": "TrendingUp",
    "displayOrder": 5,
    "productCount": 8
  },
  {
    "id": "cat-renal-urinary",
    "name": "Renal & Urinary Wellness",
    "slug": "renal-and-urinary",
    "description": "Ayurvedic formulations for urinary tract comfort, normal urination, fluid balance, and kidney health.",
    "icon": "Droplets",
    "displayOrder": 6,
    "productCount": 7
  },
  {
    "id": "cat-respiratory-fever",
    "name": "Respiratory & Classical Bhasmas",
    "slug": "respiratory-and-fever",
    "description": "Classical mineral Bhasmas and soothing herbal extracts supporting lung function, cough, fever-related discomfort, and general vitality.",
    "icon": "Flame",
    "displayOrder": 7,
    "productCount": 9
  }
];

export const CLIENT_CONCERNS: Concern[] = [
  {
    "id": "con-joint-pain",
    "name": "Joint & Musculoskeletal Pain",
    "slug": "joint-pain",
    "tagline": "Therapeutic oils and Guggulu formulations for chronic stiffness and sciatica",
    "icon": "Flame",
    "description": "Care for joint stiffness, arthritis, sciatica, backache, and neuromuscular immobility.",
    "symptoms": [
      "Joint stiffness",
      "Sciatic nerve pain",
      "Backache",
      "Reduced mobility",
      "Morning joint pain"
    ],
    "colorCode": "#B87A1B",
    "displayOrder": 1
  },
  {
    "id": "con-vitality-stamina",
    "name": "Vitality, Stamina & Energy",
    "slug": "vitality-stamina",
    "tagline": "Classical adaptogens for physical vigor, fatigue recovery, and testosterone balance",
    "icon": "Sparkles",
    "description": "Herbal tonics and Rasayanas addressing fatigue, low vigor, and physical debility.",
    "symptoms": [
      "Chronic tiredness",
      "Muscle weakness",
      "Low stamina",
      "Post-illness exhaustion"
    ],
    "colorCode": "#D49B24",
    "displayOrder": 2
  },
  {
    "id": "con-blood-skin",
    "name": "Blood Purification & Skin Health",
    "slug": "blood-skin",
    "tagline": "Rakta Shodhak decoctions and cooling herbal packs for acne, allergies, and eczema",
    "icon": "ShieldCheck",
    "description": "Detoxifying Kwaths clearing toxins (Ama) causing skin breakouts, allergies, and inflammation.",
    "symptoms": [
      "Acne & pimples",
      "Skin itching & redness",
      "Eczema & psoriasis",
      "Blood impurities",
      "Hair fall"
    ],
    "colorCode": "#276E4B",
    "displayOrder": 3
  },
  {
    "id": "con-digestion-acidity",
    "name": "Digestion, Acidity & Gut Health",
    "slug": "digestion-acidity",
    "tagline": "Deepana and Pachana herbs soothing hyperacidity, gas, bloating, and constipation",
    "icon": "Activity",
    "description": "Balances digestive fire (Agni) and Pitta dosha to soothe gastric lining and regularize bowel transit.",
    "symptoms": [
      "Acid reflux & heartburn",
      "Gastric bloating",
      "Chronic constipation",
      "Piles & anal discomfort"
    ],
    "colorCode": "#1E583C",
    "displayOrder": 4
  },
  {
    "id": "con-liver-metabolic",
    "name": "Liver Care & Blood Sugar",
    "slug": "liver-metabolic",
    "tagline": "Hepato-protective extracts and natural blood glucose stabilizers",
    "icon": "TrendingUp",
    "description": "Herbal support for sluggish liver, fatty tissue metabolism, and healthy insulin response.",
    "symptoms": [
      "Sluggish metabolism",
      "Elevated blood sugar",
      "Poor liver detoxification",
      "Weight imbalance"
    ],
    "colorCode": "#0F382A",
    "displayOrder": 5
  },
  {
    "id": "con-renal-urinary",
    "name": "Kidney, Bladder & Urinary Wellness",
    "slug": "renal-urinary",
    "tagline": "Natural diuretic botanicals maintaining normal urinary flow and kidney comfort",
    "icon": "Droplets",
    "description": "Cleansing herbs easing burning urination, urinary discomfort, and fluid retention.",
    "symptoms": [
      "Burning urination",
      "Intermittent flow",
      "Kidney stones discomfort",
      "Water retention / swelling"
    ],
    "colorCode": "#368A60",
    "displayOrder": 6
  },
  {
    "id": "con-respiratory-immunity",
    "name": "Respiratory & Seasonal Immunity",
    "slug": "respiratory-immunity",
    "tagline": "Classical lung-strengthening Rasayanas relieving cough, cold, and seasonal allergies",
    "icon": "ShieldAlert",
    "description": "Bronchodilating and immunomodulatory herbs supporting throat comfort and clear airways.",
    "symptoms": [
      "Persistent cough & cold",
      "Throat irritation",
      "Chest congestion",
      "Seasonal allergic sneezing"
    ],
    "colorCode": "#643B1B",
    "displayOrder": 7
  }
];

export const CLIENT_PRODUCTS: Product[] = [
  {
    "id": "prod-brawny",
    "name": "AARV Brawny",
    "slug": "aarv-brawny",
    "sku": "AARV-BRW-500",
    "brief": "Classical Ayurvedic strength, vigor, and neuromuscular stamina formula for energy and muscular recovery.",
    "description": "AARV Brawny brings together traditional Ayurvedic herbs including Safed Musli, Kaunch Beej, Gokshura, and purified Shilajit. Formulated to replenish vitality, accelerate muscle recovery, and support everyday stamina with 0% added chemicals.",
    "price": 999,
    "compareAtPrice": 1399,
    "discountPercent": 28,
    "stock": 45,
    "dosage": "1 teaspoon (5g) twice daily with warm milk or water.",
    "benefits": [
      "Supports natural physical stamina and vitality",
      "Assists in muscle repair and daily energy maintenance",
      "0% added chemicals - pure natural Ayurveda",
      "Contains Safed Musli, Kaunch Beej, and Purified Shilajit"
    ],
    "keyIngredients": [
      {
        "name": "Safed Musli",
        "botanical": "Chlorophytum borivilianum",
        "role": "Traditional herb for vitality and stamina",
        "percentage": "35%"
      },
      {
        "name": "Kaunch Beej",
        "botanical": "Mucuna pruriens",
        "role": "Natural extract for motor tone and nervous vigor",
        "percentage": "35%"
      },
      {
        "name": "Shilajit (Shuddha)",
        "botanical": "Asphaltum punjabianum",
        "role": "Natural mineral pitch supporting stamina",
        "percentage": "30%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Herbal Powder",
      "netQuantity": "500 g Container",
      "shelfLife": "24 Months from Manufacturing Date",
      "storageCondition": "Store in a cool, dry place tightly sealed",
      "ayushLicenseNo": "HP-AYU-MFG-084-BRW",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 teaspoon with a glass of warm milk after meals twice daily.",
    "safetyWarning": "Recommended for adults. Consult your healthcare advisor if taking prescription medication.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 165,
    "images": [
      "/images/products/brawny.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Brawny",
      "Shilajit",
      "Stamina",
      "Musli",
      "Powder"
    ]
  },
  {
    "id": "prod-lauric",
    "name": "AARV Lauric",
    "slug": "aarv-lauric",
    "sku": "AARV-LRC-500",
    "brief": "Targeted Ayurvedic formulation designed to reduce excess uric acid, relieve backache, and ease joint stiffness.",
    "description": "Formulated with standardized botanical extracts to optimize metabolic balance, soothe sciatic nerve discomfort, and support renal uric acid filtration. Free from heavy metals, synthetic binders, or chemical stimulants.",
    "price": 749,
    "compareAtPrice": 999,
    "discountPercent": 25,
    "stock": 55,
    "dosage": "1 teaspoon twice daily after meals with lukewarm water.",
    "benefits": [
      "Helps regulate and lower elevated serum uric acid levels",
      "Relieves chronic lower backache and joint stiffness",
      "Supports renal filtration and natural metabolic detoxification",
      "Zero added chemicals, 100% pure Ayurvedic herbs"
    ],
    "keyIngredients": [
      {
        "name": "Guduchi (Giloy)",
        "botanical": "Tinospora cordifolia",
        "role": "Metabolic detoxifier reducing uric acid buildup",
        "percentage": "30%"
      },
      {
        "name": "Guggulu (Shuddha)",
        "botanical": "Commiphora mukul",
        "role": "Classical anti-inflammatory soothing swollen joints",
        "percentage": "35%"
      },
      {
        "name": "Punarnava",
        "botanical": "Boerhavia diffusa",
        "role": "Supports kidney drainage and fluid excretion",
        "percentage": "35%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Powder",
      "netQuantity": "500 g Container",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool, dry place away from sunlight",
      "ayushLicenseNo": "HP-AYU-MFG-084-LRC",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1 teaspoon in warm water and consume 30 minutes after breakfast and dinner.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 132,
    "images": [
      "/images/products/lauric.svg"
    ],
    "categorySlug": "joint-and-pain-care",
    "concernSlugs": [
      "joint-pain"
    ],
    "tags": [
      "Lauric",
      "Uric Acid",
      "Backache",
      "Joint Stiffness",
      "Powder"
    ]
  },
  {
    "id": "prod-cyclociz",
    "name": "AARV Cyclociz",
    "slug": "aarv-cyclociz",
    "sku": "AARV-CCZ-500",
    "brief": "Traditional Ayurvedic herbal powder for women's physiological balance, menstrual harmony, and hormonal wellness.",
    "description": "A gentle classical decoction-infused powder crafted from Shatavari, Ashoka, Lodhra, and Dashmoola extracts. Promotes regular hormonal cycles, eases abdominal cramps, and restores vitality in women of all ages.",
    "price": 799,
    "compareAtPrice": 1099,
    "discountPercent": 27,
    "stock": 50,
    "dosage": "5g twice daily with lukewarm water or milk.",
    "benefits": [
      "Promotes regular and healthy menstrual cycles",
      "Reduces lower abdominal discomfort, spasms, and mood swings",
      "Formulated with Shatavari, Lodhra, and Ashoka bark",
      "100% natural handmade Ayurvedic formulation"
    ],
    "keyIngredients": [
      {
        "name": "Ashoka Bark",
        "botanical": "Saraca asoca",
        "role": "Classical uterine tonic balancing female physiology",
        "percentage": "35%"
      },
      {
        "name": "Lodhra",
        "botanical": "Symplocos racemosa",
        "role": "Astringent herb supporting tissue tone and cycle harmony",
        "percentage": "35%"
      },
      {
        "name": "Shatavari",
        "botanical": "Asparagus racemosus",
        "role": "Rejuvenating female adaptogen and hormonal balancer",
        "percentage": "30%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbal Powder",
      "netQuantity": "500 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in an airtight container in a dry place",
      "ayushLicenseNo": "HP-AYU-MFG-084-CCZ",
      "countryOfOrigin": "India"
    },
    "howToUse": "Consume 5g twice daily with lukewarm water or as recommended by an Ayurvedic physician.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 98,
    "images": [
      "/images/products/cyclociz.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Cyclociz",
      "Women Health",
      "Hormonal Balance",
      "Powder"
    ]
  },
  {
    "id": "prod-paralytic-go",
    "name": "AARV Paralytic-Go Oil",
    "slug": "aarv-paralytic-go-oil",
    "sku": "AARV-PGO-200",
    "brief": "Intensive 32-herb classical medicated oil prepared via 72-hour Kshirapaka for chronic neuromuscular stiffness and joint immobility.",
    "description": "Crafted following classical Ayurvedic Rasashastra methods, Paralytic-Go Oil combines Bala, Ashwagandha, Mahamash Tail, and Dashmoola decocted in pure sesame oil. Deeply penetrates neuromuscular channels to stimulate circulation and relieve severe stiffness.",
    "price": 849,
    "compareAtPrice": 1199,
    "discountPercent": 29,
    "stock": 45,
    "dosage": "Apply 10-15 ml warm oil gently over affected joints/muscles twice daily.",
    "benefits": [
      "Stimulates nerve pathways and microcirculation",
      "Relieves chronic joint stiffness, sciatica, and neuromuscular immobility",
      "Manufactured via authentic 72-hour Kshirapaka decoction",
      "Zero synthetic fragrances, parabens, or mineral oils"
    ],
    "keyIngredients": [
      {
        "name": "Bala (Country Mallow)",
        "botanical": "Sida cordifolia",
        "role": "Potent Vata pacifier strengthening muscle and nerve tissue",
        "percentage": "25%"
      },
      {
        "name": "Maha-Narayan Herbs",
        "botanical": "Classical Polyherbal Decoction",
        "role": "32-herb synergistic blend for deep tissue joint restoration",
        "percentage": "45%"
      },
      {
        "name": "Til Tail (Sesame Base)",
        "botanical": "Sesamum indicum",
        "role": "Pure unrefined sesame oil carrying herbs deep into channels",
        "percentage": "30%"
      }
    ],
    "specifications": {
      "dosageForm": "Medicated Ayurvedic Oil",
      "netQuantity": "200 ml Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool, dry place. Keep cap tightly closed.",
      "ayushLicenseNo": "HP-AYU-MFG-084-PGO",
      "countryOfOrigin": "India"
    },
    "howToUse": "Warm a small amount in a bowl, massage gently along muscle fibers for 10-15 minutes, follow with warm fomentation.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 210,
    "images": [
      "/images/products/paralytic-go.svg"
    ],
    "categorySlug": "joint-and-pain-care",
    "concernSlugs": [
      "joint-pain"
    ],
    "tags": [
      "Paralytic Go",
      "Medicated Oil",
      "Joint Pain",
      "Neuromuscular",
      "Sciatica"
    ]
  },
  {
    "id": "prod-ayurvayur-oil",
    "name": "AARV Ayurvayur Herbal Hair Oil",
    "slug": "aarv-ayurvayur-hair-oil",
    "sku": "AARV-AYV-200",
    "brief": "Nourishing root-revitalizing hair oil formulated for patchy hair loss, severe hair fall, premature graying, and dandruff.",
    "description": "Prepared with Bhringraj, Amla, Brahmi, Neem, Lal Chandan, Kamal Phool, Anantmool, and Loki Tail. Regular massage helps nourish the scalp, supports healthy new growth, and improves hair volume from root to tip.",
    "price": 549,
    "compareAtPrice": 799,
    "discountPercent": 31,
    "stock": 60,
    "dosage": "Massage gently onto scalp for 10-15 minutes. Leave for 30 mins or overnight.",
    "benefits": [
      "Reduces severe hair fall and supports new root growth",
      "Treats premature graying and strengthens weak follicles",
      "Eliminates dandruff and calms itchy scalp conditions",
      "100% herbal combination with pure almond and bottle gourd oil"
    ],
    "keyIngredients": [
      {
        "name": "Bhringraj",
        "botanical": "Eclipta prostrata",
        "role": "Known as Keshraj, stimulates active hair follicle growth",
        "percentage": "25%"
      },
      {
        "name": "Amla Ras",
        "botanical": "Phyllanthus emblica",
        "role": "Antioxidant Vitamin C nourishing melanin and hair roots",
        "percentage": "25%"
      },
      {
        "name": "Brahmi Patra",
        "botanical": "Bacopa monnieri",
        "role": "Soothes scalp heat and improves circulation",
        "percentage": "20%"
      },
      {
        "name": "Lal Chandan & Neem",
        "botanical": "Pterocarpus santalinus & Azadirachta indica",
        "role": "Antimicrobial protection against scalp dandruff",
        "percentage": "30%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbal Hair Oil",
      "netQuantity": "200 ml Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place away from direct sunlight",
      "ayushLicenseNo": "HP-AYU-MFG-084-AYV",
      "countryOfOrigin": "India"
    },
    "howToUse": "Apply 10-15ml directly to scalp, massage with fingertips for 10-15 mins, wash with mild herbal shampoo 3-4 times weekly.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 142,
    "images": [
      "/images/products/hair-oil.svg"
    ],
    "categorySlug": "blood-and-skin-care",
    "concernSlugs": [
      "blood-skin"
    ],
    "tags": [
      "Hair Oil",
      "Bhringraj",
      "Alopecia",
      "Dandruff",
      "Hair Fall"
    ]
  },
  {
    "id": "prod-shodhak-mantra",
    "name": "AARV Shodhak Mantra Kwath",
    "slug": "aarv-shodhak-mantra-kwath",
    "sku": "AARV-SMK-450",
    "brief": "Powerful Ayurvedic blood purifier (Rakta Shodhak) for chronic skin disorders, vitiligo, eczema, psoriasis, and acne.",
    "description": "A research-based liquid herbal formulation combining Shuddha Gandhak, Giloy, Neem, Manjistha, Khadir, and Triphala. Flushes out harmful metabolic toxins (Ama) from the bloodstream, reduces skin itching, and restores natural radiance.",
    "price": 649,
    "compareAtPrice": 899,
    "discountPercent": 27,
    "stock": 55,
    "dosage": "15-20 ml twice daily with an equal quantity of water after meals.",
    "benefits": [
      "Natural Rakta Shodhak blood purifier eliminating systemic Ama",
      "Soothes chronic skin issues like eczema, psoriasis, hives, and rashes",
      "Controls excess sebum, stops acne-causing bacteria, and clears pimples",
      "Strengthens digestion and natural immune resistance against skin allergies"
    ],
    "keyIngredients": [
      {
        "name": "Manjistha",
        "botanical": "Rubia cordifolia",
        "role": "Primary classical blood purifier and complexion enhancer",
        "percentage": "25%"
      },
      {
        "name": "Neem",
        "botanical": "Azadirachta indica",
        "role": "Antimicrobial purifying blood and clearing skin eruptions",
        "percentage": "25%"
      },
      {
        "name": "Giloy",
        "botanical": "Tinospora cordifolia",
        "role": "Immunity booster clearing recurring skin inflammation",
        "percentage": "25%"
      },
      {
        "name": "Shuddha Gandhak",
        "botanical": "Purified Sulphur",
        "role": "Classical Rasashastra mineral for deep chronic skin disorders",
        "percentage": "25%"
      }
    ],
    "specifications": {
      "dosageForm": "Kwath / Herbal Liquid Decoction",
      "netQuantity": "450 ml Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place. Shake well before use.",
      "ayushLicenseNo": "HP-AYU-MFG-084-SMK",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 15-20ml mixed with equal water twice daily after breakfast and dinner.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 180,
    "images": [
      "/images/products/shodhak.svg"
    ],
    "categorySlug": "blood-and-skin-care",
    "concernSlugs": [
      "blood-skin"
    ],
    "tags": [
      "Shodhak Mantra",
      "Blood Purifier",
      "Eczema",
      "Psoriasis",
      "Acne",
      "Kwath"
    ]
  },
  {
    "id": "prod-lineage-tablet",
    "name": "AARV LineAge Tablet",
    "slug": "aarv-lineage-tablet",
    "sku": "AARV-LNG-60",
    "brief": "Herbo-mineral rejuvenation formulation for anemia, low hemoglobin, red blood cell synthesis, and chronic fatigue.",
    "description": "Formulated with processed Loh Bhasma, Abhrak Bhasma, Punarnavadi Mandur, Moti Bhasma, Safed Musli, and Ashwagandha. Increases RBC production, restores natural iron reserves, and strengthens spleen and liver function without digestive upset.",
    "price": 699,
    "compareAtPrice": 950,
    "discountPercent": 26,
    "stock": 50,
    "dosage": "1 tablet daily with milk, honey, or lukewarm water.",
    "benefits": [
      "Supports healthy red blood cell and hemoglobin formation",
      "Combats chronic weakness, breathlessness, and daytime fatigue",
      "Contains bioavailable purified Loh Bhasma and Punarnavadi Mandur",
      "Strengthens spleen, liver, and digestive assimilation"
    ],
    "keyIngredients": [
      {
        "name": "Loh Bhasma",
        "botanical": "Purified Iron Calcination",
        "role": "Classical haematinic increasing hemoglobin counts",
        "percentage": "30%"
      },
      {
        "name": "Punarnavadi Mandur",
        "botanical": "Herbo-Mineral Iron Complex",
        "role": "Treats iron deficiency without causing constipation",
        "percentage": "35%"
      },
      {
        "name": "Moti Bhasma",
        "botanical": "Purified Pearl Calx",
        "role": "Cooling tonic supporting tissue nourishment and vigor",
        "percentage": "35%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Herbo-Mineral Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Keep tightly closed in a cool dry place",
      "ayushLicenseNo": "HP-AYU-MFG-084-LNG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 tablet once daily with milk or water after meals.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 88,
    "images": [
      "/images/products/lineage.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "LineAge",
      "Anemia",
      "Hemoglobin",
      "Loh Bhasma",
      "Tablets"
    ]
  },
  {
    "id": "prod-ashwagandha-powder",
    "name": "AARV Ashwagandha Root Powder",
    "slug": "aarv-ashwagandha-powder",
    "sku": "AARV-ASH-100",
    "brief": "100% Pure certified Organic Withania somnifera root powder for sustained energy, stress relief, and vitality.",
    "description": "Finely milled from hand-selected 2-year mature Ashwagandha roots. High withanolide content acts as a premier adaptogen, lowering chronic cortisol levels, calming mental anxiety, and strengthening musculoskeletal stamina.",
    "price": 399,
    "compareAtPrice": 599,
    "discountPercent": 33,
    "stock": 80,
    "dosage": "3-5g twice daily with warm milk or water.",
    "benefits": [
      "Lowers elevated stress hormones (cortisol) and calms anxiety",
      "Promotes deep restorative sleep and physical muscle recovery",
      "100% pure root powder with zero additives or preservatives",
      "Traditionally revered Rasayana for vitality and endurance"
    ],
    "keyIngredients": [
      {
        "name": "Ashwagandha Root Powder",
        "botanical": "Withania somnifera",
        "role": "100% Pure single-herb adaptogen and rejuvenator",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Fine Herbal Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool, dry place away from moisture",
      "ayushLicenseNo": "HP-AYU-MFG-084-ASH",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1 teaspoon in warm milk with a dab of honey before bedtime.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 240,
    "images": [
      "/images/products/ashwagandha.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Ashwagandha",
      "Stress",
      "Sleep",
      "Stamina",
      "Powder"
    ]
  },
  {
    "id": "prod-safed-musli",
    "name": "AARV Safed Musli Powder",
    "slug": "aarv-safed-musli-powder",
    "sku": "AARV-MSL-100",
    "brief": "100% Pure Chlorophytum borivilianum root powder for physical endurance, muscle recovery, and reproductive vitality.",
    "description": "Celebrated in classical Ayurveda as Divya Aushadhi for muscle nourishment and vigor. Contains natural saponins supporting healthy testosterone synthesis, tissue repair in athletes, and overall vitality.",
    "price": 599,
    "compareAtPrice": 899,
    "discountPercent": 33,
    "stock": 55,
    "dosage": "3-5g once or twice daily with warm milk.",
    "benefits": [
      "Enhances muscle mass, physical stamina, and energy",
      "Promotes male reproductive health and vigor",
      "Pure organic Chlorophytum borivilianum root powder",
      "Vegan-friendly, 0% added sugar or fillers"
    ],
    "keyIngredients": [
      {
        "name": "Safed Musli Root",
        "botanical": "Chlorophytum borivilianum",
        "role": "100% pure root powder rich in natural saponins",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Root Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Keep tightly sealed in a dry place",
      "ayushLicenseNo": "HP-AYU-MFG-084-MSL",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 teaspoon with warm milk after dinner.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 76,
    "images": [
      "/images/products/musli.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Safed Musli",
      "Stamina",
      "Muscle",
      "Testosterone",
      "Powder"
    ]
  },
  {
    "id": "prod-shilajit-resin",
    "name": "AARV Pure Shilajit Resin",
    "slug": "aarv-shilajit-resin",
    "sku": "AARV-SHL-20",
    "brief": "Purified Himalayan Grade-A Shilajit resin containing >60% fulvic acid and 80+ trace minerals.",
    "description": "Sourced from high Himalayan altitudes and purified using traditional Shodhita water filtration. Naturally rich in fulvic acid, humic minerals, and bio-nutrients that increase cellular ATP energy and combat exhaustion.",
    "price": 1299,
    "compareAtPrice": 1799,
    "discountPercent": 27,
    "stock": 40,
    "dosage": "Pea-sized amount (~250mg) dissolved in warm water or milk.",
    "benefits": [
      "Contains >60% fulvic acid and 80+ bioavailable trace minerals",
      "Enhances stamina, physical endurance, and cellular energy (ATP)",
      "Supports healthy testosterone, immunity, and anti-aging resilience",
      "NABL laboratory tested for heavy metal purity"
    ],
    "keyIngredients": [
      {
        "name": "Purified Himalayan Shilajit",
        "botanical": "Asphaltum punjabianum",
        "role": "Purified mineral pitch resin with 80+ trace elements",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Purified Natural Resin",
      "netQuantity": "20 g Glass Jar with Spoon",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place. Keep away from moisture.",
      "ayushLicenseNo": "HP-AYU-MFG-084-SHL",
      "countryOfOrigin": "India"
    },
    "howToUse": "Dissolve 250mg (pea-sized ball) in warm milk or water and drink once daily in the morning.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 310,
    "images": [
      "/images/products/shilajit.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Shilajit",
      "Fulvic Acid",
      "Stamina",
      "Immunity",
      "Resin"
    ]
  },
  {
    "id": "prod-triphala-guggulu",
    "name": "AARV Triphala Guggulu",
    "slug": "aarv-triphala-guggulu",
    "sku": "AARV-TPG-60",
    "brief": "Classical Ayurvedic formulation combining Triphala, Pippali, and Guggulu for piles, anal fissures, bowel cleansing, and joint wellness.",
    "description": "Triphala Guggulu provides simultaneous support for digestive elimination and musculoskeletal comfort. In classical practice, it is renowned for soothing piles (Arsha), fistula (Bhagandara), and internal inflammatory swelling.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 65,
    "dosage": "1-2 tablets twice daily after meals with warm water.",
    "benefits": [
      "Supports comfort and tissue healing in piles and anal fissures",
      "Maintains regular bowel movements and relieves chronic constipation",
      "Assists in natural detox and healthy weight management",
      "Classical Ayurvedic herbo-mineral formulation"
    ],
    "keyIngredients": [
      {
        "name": "Triphala (Haritaki, Bibhitaki, Amla)",
        "botanical": "Three-fruit classical blend",
        "role": "Gentle bowel cleanser and tissue purifier",
        "percentage": "50%"
      },
      {
        "name": "Shuddha Guggulu",
        "botanical": "Commiphora mukul",
        "role": "Anti-inflammatory healing anal swelling and joint stiffness",
        "percentage": "40%"
      },
      {
        "name": "Pippali",
        "botanical": "Piper longum",
        "role": "Bio-enhancer stimulating digestive fire (Agni)",
        "percentage": "10%"
      }
    ],
    "specifications": {
      "dosageForm": "Classical Ayurvedic Tablets",
      "netQuantity": "60 Tablets Container",
      "shelfLife": "36 Months",
      "storageCondition": "Keep tightly closed in a cool, dry environment",
      "ayushLicenseNo": "HP-AYU-MFG-084-TPG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 2 tablets twice daily with warm water after meals.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 115,
    "images": [
      "/images/products/triphala-guggulu.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "digestion-acidity"
    ],
    "tags": [
      "Triphala Guggulu",
      "Piles",
      "Constipation",
      "Fissure",
      "Tablets"
    ]
  },
  {
    "id": "prod-chandraprabha-vati",
    "name": "AARV Chandraprabha Vati",
    "slug": "aarv-chandraprabha-vati",
    "sku": "AARV-CPV-60",
    "brief": "Classical Ayurvedic formulation for urinary tract infections (UTI), burning micturition, kidney stones, and reproductive wellness.",
    "description": "Prepared with Shuddha Shilajit, Guggulu, Gokshura, Triphala, and Lauha Bhasma. Celebrated in Ayurveda for promoting comfortable urine flow, relieving burning or intermittent urination, and maintaining kidney and bladder health.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 70,
    "dosage": "1-2 tablets twice daily with water or milk.",
    "benefits": [
      "Relieves burning urination, intermittent flow, and UTI symptoms",
      "Supports kidney, bladder, and urinary tract wellness",
      "Contains Shilajit, Gokshura, and purified iron bhasma",
      "Helps maintain healthy blood sugar and reproductive balance"
    ],
    "keyIngredients": [
      {
        "name": "Shuddha Shilajit",
        "botanical": "Mineral Resin",
        "role": "Tonic for urinary and kidney health",
        "percentage": "20%"
      },
      {
        "name": "Gokshura",
        "botanical": "Tribulus terrestris",
        "role": "Natural diuretic soothing burning urination",
        "percentage": "25%"
      },
      {
        "name": "Lauha Bhasma",
        "botanical": "Processed Iron",
        "role": "Restores vitality and blood health",
        "percentage": "15%"
      },
      {
        "name": "Shuddha Guggulu & Herbs",
        "botanical": "Commiphora mukul + Polyherbal",
        "role": "Cleanses urinary channels and soothes inflammation",
        "percentage": "40%"
      }
    ],
    "specifications": {
      "dosageForm": "Classical Vati / Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place away from sunlight",
      "ayushLicenseNo": "HP-AYU-MFG-084-CPV",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily with lukewarm water after food.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 156,
    "images": [
      "/images/products/chandraprabha.svg"
    ],
    "categorySlug": "renal-and-urinary",
    "concernSlugs": [
      "renal-urinary"
    ],
    "tags": [
      "Chandraprabha Vati",
      "UTI",
      "Urinary",
      "Kidney",
      "Vati"
    ]
  },
  {
    "id": "prod-trayodashang-guggulu",
    "name": "AARV Trayodashang Guggulu",
    "slug": "aarv-trayodashang-guggulu",
    "sku": "AARV-TYG-60",
    "brief": "Classical 13-herb Guggulu formula for sciatica, arthritis, lower backache, lockjaw, and neuromuscular nerve pains.",
    "description": "Prepared with Shuddha Guggulu, Babool, Ashwagandha, Guduchi, Shatavari, Gokshura, and Rasna. Alleviates intense Vata-related neuromuscular pains, strengthens ligaments, and enhances joint mobility.",
    "price": 549,
    "compareAtPrice": 799,
    "discountPercent": 31,
    "stock": 50,
    "dosage": "1-2 tablets twice daily with lukewarm water or milk.",
    "benefits": [
      "Alleviates severe sciatica, joint stiffness, and lower back pain",
      "Strengthens bones, ligaments, and neuromuscular tissues",
      "Classical blend of 13 authentic Ayurvedic herbs with Guggulu",
      "Helps restore flexible, comfortable joint movement"
    ],
    "keyIngredients": [
      {
        "name": "Shuddha Guggulu",
        "botanical": "Commiphora mukul",
        "role": "Deep anti-inflammatory pacifying severe Vata",
        "percentage": "40%"
      },
      {
        "name": "Rasna",
        "botanical": "Pluchea lanceolata",
        "role": "Classical pain-relieving herb for sciatica and arthritis",
        "percentage": "20%"
      },
      {
        "name": "Babool & Ashwagandha",
        "botanical": "Acacia arabica & Withania somnifera",
        "role": "Strengthens bone density and muscular ligaments",
        "percentage": "40%"
      }
    ],
    "specifications": {
      "dosageForm": "Classical Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place tightly capped",
      "ayushLicenseNo": "HP-AYU-MFG-084-TYG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 2 tablets twice daily with lukewarm water or milk.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 92,
    "images": [
      "/images/products/trayodashang.svg"
    ],
    "categorySlug": "joint-and-pain-care",
    "concernSlugs": [
      "joint-pain"
    ],
    "tags": [
      "Trayodashang",
      "Sciatica",
      "Arthritis",
      "Guggulu",
      "Backache"
    ]
  },
  {
    "id": "prod-arogyavardhini-vati",
    "name": "AARV Arogyavardhini Vati",
    "slug": "aarv-arogyavardhini-vati",
    "sku": "AARV-AGV-60",
    "brief": "Premier classical Ayurvedic formulation for liver function, sluggish metabolism, skin clearance, and digestive balance.",
    "description": "Combines Kutki, Chitrak, Shuddha Guggulu, and purified Shilajit. Celebrated for centuries as a master detoxifier supporting healthy liver enzymes, lipid metabolism, and clearing chronic skin blemishes caused by internal toxicity.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 65,
    "dosage": "1-2 tablets twice daily with lukewarm water.",
    "benefits": [
      "Promotes optimal liver function and bile secretion",
      "Boosts sluggish metabolism and digestive enzyme activity",
      "Clears skin blemishes by removing internal metabolic waste",
      "Classical herbo-mineral formulation with Kutki and Shilajit"
    ],
    "keyIngredients": [
      {
        "name": "Kutki",
        "botanical": "Picrorhiza kurroa",
        "role": "Premier hepato-protective herb stimulating bile and liver detox",
        "percentage": "35%"
      },
      {
        "name": "Chitrak",
        "botanical": "Plumbago zeylanica",
        "role": "Deepana herb stoking digestive fire and nutrient breakdown",
        "percentage": "25%"
      },
      {
        "name": "Shuddha Guggulu & Shilajit",
        "botanical": "Mineral & Resin Complex",
        "role": "Purifies tissue channels and supports cellular energy",
        "percentage": "40%"
      }
    ],
    "specifications": {
      "dosageForm": "Classical Vati / Tablets",
      "netQuantity": "60 Tablets",
      "shelfLife": "36 Months",
      "storageCondition": "Keep in a cool, dry place away from heat",
      "ayushLicenseNo": "HP-AYU-MFG-084-AGV",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily after meals with warm water.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 148,
    "images": [
      "/images/products/arogyavardhini.svg"
    ],
    "categorySlug": "liver-and-metabolic",
    "concernSlugs": [
      "liver-metabolic"
    ],
    "tags": [
      "Arogyavardhini Vati",
      "Liver",
      "Metabolism",
      "Kutki",
      "Vati"
    ]
  },
  {
    "id": "prod-kanchnar-guggulu",
    "name": "AARV Kanchnar Guggulu",
    "slug": "aarv-kanchnar-guggulu",
    "sku": "AARV-KCG-60",
    "brief": "Classical formulation for thyroid balance, glandular swellings, lymphatic drainage, and shrinking cystic growths.",
    "description": "Made from Kanchnar bark, Shuddha Guggulu, Triphala, and Trikatu. Specializes in balancing sluggish Kapha and Medas (fatty tissue) channels to reduce thyroid swelling, cysts, and fluid accumulations in tissues.",
    "price": 549,
    "compareAtPrice": 799,
    "discountPercent": 31,
    "stock": 55,
    "dosage": "2 tablets twice daily with warm water after meals.",
    "benefits": [
      "Supports healthy thyroid function and metabolic equilibrium",
      "Helps shrink cystic swellings and fluid accumulations",
      "Promotes healthy lymphatic drainage and glandular wellness",
      "Classical Ayurvedic bark and resin formulation"
    ],
    "keyIngredients": [
      {
        "name": "Kanchnar Bark",
        "botanical": "Bauhinia variegata",
        "role": "Breaks down abnormal growths and supports glandular tissues",
        "percentage": "45%"
      },
      {
        "name": "Shuddha Guggulu",
        "botanical": "Commiphora mukul",
        "role": "Scrapes fatty accumulations (Medohar) and clears channels",
        "percentage": "35%"
      },
      {
        "name": "Trikatu & Triphala",
        "botanical": "Polyherbal",
        "role": "Digestive stimulants ensuring complete herbal assimilation",
        "percentage": "20%"
      }
    ],
    "specifications": {
      "dosageForm": "Classical Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place tightly sealed",
      "ayushLicenseNo": "HP-AYU-MFG-084-KCG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 2 tablets twice daily with warm water after food.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 104,
    "images": [
      "/images/products/kanchnar.svg"
    ],
    "categorySlug": "liver-and-metabolic",
    "concernSlugs": [
      "liver-metabolic"
    ],
    "tags": [
      "Kanchnar Guggulu",
      "Thyroid",
      "Cyst",
      "Lymphatic",
      "Guggulu"
    ]
  },
  {
    "id": "prod-karela-jamun-neem",
    "name": "AARV Karela Jamun Neem Kwath",
    "slug": "aarv-karela-jamun-neem-kwath",
    "sku": "AARV-KJN-500",
    "brief": "Potent metabolic liquid formulation combining Karela, Jamun, and Neem for healthy blood sugar, blood cleansing, and gut vitality.",
    "description": "Karela contains insulin-like polypeptide-p, Jamun prevents starch from rapidly turning into sugar, and Neem purifies blood toxins. Together, they regulate fasting and post-meal glucose while relieving sluggish digestion.",
    "price": 449,
    "compareAtPrice": 599,
    "discountPercent": 25,
    "stock": 75,
    "dosage": "20-30ml mixed with a glass of water on an empty stomach.",
    "benefits": [
      "Natural blood sugar regulation and glucose metabolism support",
      "Flushes out metabolic waste and supports clearer skin",
      "Stimulates digestive enzymes, reducing gas and sluggishness",
      "100% vegetarian, zero added sugar, artificial colors or flavors"
    ],
    "keyIngredients": [
      {
        "name": "Karela (Bitter Gourd)",
        "botanical": "Momordica charantia",
        "role": "Contains polypeptide-p mimicking natural insulin response",
        "percentage": "33%"
      },
      {
        "name": "Jamun (Indian Blackberry)",
        "botanical": "Syzygium cumini",
        "role": "Jamboline stops starch conversion into excess glucose",
        "percentage": "33%"
      },
      {
        "name": "Neem",
        "botanical": "Azadirachta indica",
        "role": "Natural blood purifier and detoxifier",
        "percentage": "34%"
      }
    ],
    "specifications": {
      "dosageForm": "Pure Herbal Kwath Liquid",
      "netQuantity": "500 ml Bottle",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place. Refrigerate after opening.",
      "ayushLicenseNo": "HP-AYU-MFG-084-KJN",
      "countryOfOrigin": "India"
    },
    "howToUse": "Dilute 30ml in a glass of water and consume on an empty stomach every morning.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 167,
    "images": [
      "/images/products/karela-jamun.svg"
    ],
    "categorySlug": "liver-and-metabolic",
    "concernSlugs": [
      "liver-metabolic"
    ],
    "tags": [
      "Karela Jamun Neem",
      "Blood Sugar",
      "Diabetes",
      "Kwath",
      "Juice"
    ]
  },
  {
    "id": "prod-giloy-ghan-vati",
    "name": "AARV Giloy Ghan Vati",
    "slug": "aarv-giloy-ghan-vati",
    "sku": "AARV-GGV-60",
    "brief": "Concentrated 500mg Guduchi extract tablets boosting natural immune response, fighting recurring fevers, and protecting against oxidative stress.",
    "description": "Prepared by aqueous extraction of pure Tinospora cordifolia stems. Celebrated as Amrita (immortal herb), it boosts white blood cell activity, balances Pitta-Kapha fevers, and enhances general vitality.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 90,
    "dosage": "1 tablet twice daily with lukewarm water after meals.",
    "benefits": [
      "Enhances natural immunity and body resistance against seasonal fevers",
      "Combats general weakness, fatigue, and cellular oxidative stress",
      "Supports healthy liver metabolism and digestive appetite",
      "Concentrated 500mg Guduchi water extract per tablet"
    ],
    "keyIngredients": [
      {
        "name": "Giloy Ghan (Aqueous Extract)",
        "botanical": "Tinospora cordifolia",
        "role": "Concentrated Guduchi extract boosting immunoglobulins",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Concentrated Ghan Vati",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Keep bottle tightly closed in a cool dry area",
      "ayushLicenseNo": "HP-AYU-MFG-084-GGV",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 tablet twice daily with lukewarm water after food.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 195,
    "images": [
      "/images/products/giloy.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Giloy Ghan Vati",
      "Guduchi",
      "Immunity",
      "Fever",
      "Tablets"
    ]
  },
  {
    "id": "prod-tulsi-tablet",
    "name": "AARV Organic Tulsi Tablet",
    "slug": "aarv-tulsi-tablet",
    "sku": "AARV-TLS-60",
    "brief": "500mg pure Ocimum sanctum extract for respiratory care, persistent cough and cold relief, throat comfort, and adaptogenic stress defense.",
    "description": "Made from fresh Holy Basil leaves. Helps suppress chronic cough, facilitates mucus mobilization, and enhances internal resistance against airborne seasonal allergens.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 85,
    "dosage": "1-2 tablets twice daily with lukewarm water.",
    "benefits": [
      "Relieves persistent cough, cold, sneezing, and throat irritation",
      "Clears mucus congestion from bronchial airways",
      "Natural adaptogen lowering metabolic and emotional stress",
      "100% vegetarian, free from sugar and artificial additives"
    ],
    "keyIngredients": [
      {
        "name": "Tulsi Leaf Extract",
        "botanical": "Ocimum sanctum",
        "role": "Standardized Holy Basil extract supporting clear respiratory channels",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place away from heat",
      "ayushLicenseNo": "HP-AYU-MFG-084-TLS",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily with lukewarm water.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 110,
    "images": [
      "/images/products/tulsi.svg"
    ],
    "categorySlug": "respiratory-and-fever",
    "concernSlugs": [
      "respiratory-immunity"
    ],
    "tags": [
      "Tulsi",
      "Holy Basil",
      "Cough",
      "Cold",
      "Respiratory",
      "Tablets"
    ]
  },
  {
    "id": "prod-punarnavadi-mandur",
    "name": "AARV Punarnavadi Mandur",
    "slug": "aarv-punarnavadi-mandur",
    "sku": "AARV-PNM-60",
    "brief": "Classical herbo-mineral formulation for iron-deficiency anemia, reducing systemic swelling, and supporting liver-kidney fluid balance.",
    "description": "Combines Punarnava with purified Mandur Bhasma, Trikatu, Triphala, and Kutki. Especially celebrated for Pandu (anemia) and Shotha (fluid retention and edema), ensuring deep iron absorption without digestive distress.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 60,
    "dosage": "1-2 tablets twice daily with water or buttermilk.",
    "benefits": [
      "Stimulates healthy blood formation and corrects low iron levels",
      "Reduces systemic swelling, water retention, and leg edema",
      "Enhances liver and spleen functions and digestive absorption",
      "Formulated with classical purified Mandur Bhasma"
    ],
    "keyIngredients": [
      {
        "name": "Punarnava",
        "botanical": "Boerhavia diffusa",
        "role": "Eliminates excess water retention and supports kidney drainage",
        "percentage": "35%"
      },
      {
        "name": "Mandur Bhasma",
        "botanical": "Purified Iron Ferric Oxide",
        "role": "Natural iron replenishment building red blood cells",
        "percentage": "35%"
      },
      {
        "name": "Trikatu & Kutki",
        "botanical": "Polyherbal digestive extract",
        "role": "Ensures smooth digestion without constipation",
        "percentage": "30%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbo-Mineral Vati",
      "netQuantity": "60 Tablets Container",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place tightly capped",
      "ayushLicenseNo": "HP-AYU-MFG-084-PNM",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily after food with lukewarm water or buttermilk.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 85,
    "images": [
      "/images/products/punarnavadi.svg"
    ],
    "categorySlug": "renal-and-urinary",
    "concernSlugs": [
      "renal-urinary"
    ],
    "tags": [
      "Punarnavadi Mandur",
      "Anemia",
      "Swelling",
      "Iron",
      "Kidney"
    ]
  },
  {
    "id": "prod-avipattikar-churna",
    "name": "AARV Avipattikar Churna",
    "slug": "aarv-avipattikar-churna",
    "sku": "AARV-AVP-100",
    "brief": "Premier classical Ayurvedic churna for hyperacidity, severe heartburn, acid reflux, gas, and Pitta-related burning sensations.",
    "description": "Prepared according to classical formulas with Sonth, Pippali, Kali Mirch, Haritaki, Bibhitaki, Amla, Nagarmotha, Nishoth, and Cardamom. Quickly neutralizes stomach acid, cools gastric inflammation, and encourages smooth bowel movement.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 75,
    "dosage": "3-6g (1-2 teaspoons) twice daily with water before or after meals.",
    "benefits": [
      "Fast relief from occasional acidity, heartburn, and burning chest sensations",
      "Balances aggravated Pitta dosha in the stomach and digestive tract",
      "Reduces bloating, gas, and mild acid-induced constipation",
      "Classical Ayurvedic three-fruit and warming spice blend"
    ],
    "keyIngredients": [
      {
        "name": "Amla",
        "botanical": "Phyllanthus emblica",
        "role": "Cooling natural antacid soothes gastric lining",
        "percentage": "30%"
      },
      {
        "name": "Nishoth",
        "botanical": "Operculina turpethum",
        "role": "Gentle natural laxative eliminating Pitta via bowels",
        "percentage": "35%"
      },
      {
        "name": "Trikatu & Spices",
        "botanical": "Zingiber, Piper & Cardamom",
        "role": "Harmonizes digestive fire and prevents nausea",
        "percentage": "35%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Fine Churna",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place tightly closed",
      "ayushLicenseNo": "HP-AYU-MFG-084-AVP",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 teaspoon with a glass of cool or lukewarm water after lunch and dinner.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 165,
    "images": [
      "/images/products/avipattikar.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "digestion-acidity"
    ],
    "tags": [
      "Avipattikar Churna",
      "Acidity",
      "Heartburn",
      "Reflux",
      "Churna"
    ]
  },
  {
    "id": "prod-praval-pishti",
    "name": "AARV Praval Pishti",
    "slug": "aarv-praval-pishti",
    "sku": "AARV-PVP-10",
    "brief": "Purified Coral (Praval) triturated with Rose Water for acute acidity, burning sensation, gastritis, and calcium nourishment.",
    "description": "Prepared through traditional Pishti method without intense heat, gently ground in fresh Gulab Jal. Highly alkaline, cooling, and Pitta-soothing, it acts as an immediate natural buffer for stomach acid and supports bone density.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 50,
    "dosage": "125mg - 250mg once or twice daily with honey, milk, or ghee.",
    "benefits": [
      "Instant soothing relief for severe acidity, burning chest, and gastritis",
      "Naturally calcium-rich mineral support for bone and skeletal strength",
      "Gentle rose-water triturated cooling Pishti",
      "100% vegetarian, free from artificial additives"
    ],
    "keyIngredients": [
      {
        "name": "Shuddha Praval (Purified Coral)",
        "botanical": "Corallium rubrum",
        "role": "Bioavailable natural calcium and alkaline Pitta cooler",
        "percentage": "90%"
      },
      {
        "name": "Gulab Jal (Rose Water Distillate)",
        "botanical": "Rosa damascena",
        "role": "Traditional processing medium providing deep cooling",
        "percentage": "10%"
      }
    ],
    "specifications": {
      "dosageForm": "Micro-Fine Ayurvedic Pishti",
      "netQuantity": "10 g Glass Container",
      "shelfLife": "60 Months",
      "storageCondition": "Store in a dry place. Keep container tightly sealed.",
      "ayushLicenseNo": "HP-AYU-MFG-084-PVP",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take a pinch (~250mg) mixed with 1/2 teaspoon honey or milk after meals.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 82,
    "images": [
      "/images/products/praval-pishti.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "digestion-acidity"
    ],
    "tags": [
      "Praval Pishti",
      "Coral",
      "Acidity",
      "Calcium",
      "Pishti"
    ]
  },
  {
    "id": "prod-shankha-bhasma",
    "name": "AARV Shankha Bhasma",
    "slug": "aarv-shankha-bhasma",
    "sku": "AARV-SKB-10",
    "brief": "Purified Conch Shell Bhasma for acute indigestion, severe gas, bloating, colic abdominal pain, and weak digestion.",
    "description": "Prepared from purified Shankha calcined according to classical Rasashastra texts. Relieves Agnimandya (weak digestion), Amlapitta (acid gastritis), and Parinamashula (colic pain during digestion) through natural alkaline action.",
    "price": 399,
    "compareAtPrice": 599,
    "discountPercent": 33,
    "stock": 60,
    "dosage": "125mg - 250mg twice daily with honey or warm water.",
    "benefits": [
      "Relieves abdominal gas, bloating, and post-meal heaviness",
      "Neutralizes stomach acid and soothes digestive spasms",
      "Stimulates natural digestive enzyme secretions (Agnidipana)",
      "Classical Ayurvedic alkaline mineral Bhasma"
    ],
    "keyIngredients": [
      {
        "name": "Shankha (Purified Conch Shell)",
        "botanical": "Turbinella pyrum Calx",
        "role": "Classical alkaline digestive and stomach comforter",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Fine Bhasma Powder",
      "netQuantity": "10 g Bottle",
      "shelfLife": "60 Months",
      "storageCondition": "Store in a cool dry place away from moisture",
      "ayushLicenseNo": "HP-AYU-MFG-084-SKB",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 pinch (approx 250mg) mixed with honey after meals.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 64,
    "images": [
      "/images/products/shankha.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "digestion-acidity"
    ],
    "tags": [
      "Shankha Bhasma",
      "Bloating",
      "Gas",
      "Acidity",
      "Bhasma"
    ]
  },
  {
    "id": "prod-mukta-shukti-pishti",
    "name": "AARV Mukta Shukti Pishti",
    "slug": "aarv-mukta-shukti-pishti",
    "sku": "AARV-MSP-10",
    "brief": "Purified Pearl Oyster Shell triturated in Rose Water for chronic heartburn, gastritis, and cooling Pitta balance.",
    "description": "Crafted from purified pearl oyster shell processed with Kannauj rose water. Naturally rich in calcium carbonate, it gently cools internal heat, protects stomach mucous lining, and provides soothing comfort from burning sensations.",
    "price": 449,
    "compareAtPrice": 649,
    "discountPercent": 30,
    "stock": 55,
    "dosage": "250mg twice daily with honey, milk, or water.",
    "benefits": [
      "Soothes chronic acidity, heartburn, and stomach uneasiness",
      "Bioavailable natural calcium maintaining bone and mineral health",
      "Gentle cooling action for excessive internal heat (Pitta)",
      "Processed with pure rose water distillate"
    ],
    "keyIngredients": [
      {
        "name": "Mukta Shukti (Purified Pearl Oyster)",
        "botanical": "Pinctada margaritifera",
        "role": "Alkaline cooling calcium protecting gastric mucosa",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Ultra-Fine Pishti",
      "netQuantity": "10 g Bottle",
      "shelfLife": "60 Months",
      "storageCondition": "Keep tightly capped in a dry place",
      "ayushLicenseNo": "HP-AYU-MFG-084-MSP",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 250mg mixed with a teaspoon of honey or milk twice daily.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 58,
    "images": [
      "/images/products/mukta-shukti.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "digestion-acidity"
    ],
    "tags": [
      "Mukta Shukti",
      "Acidity",
      "Gastritis",
      "Calcium",
      "Pishti"
    ]
  },
  {
    "id": "prod-gokshura-tablet",
    "name": "AARV Gokshura Tablet",
    "slug": "aarv-gokshura-tablet",
    "sku": "AARV-GKS-60",
    "brief": "250mg pure Tribulus terrestris fruit extract supporting urinary and kidney health, male vitality, and muscle stamina.",
    "description": "Contains clinically standardized Gokshura extract. Supports healthy urinary flow, strengthens reproductive tissues, boosts vigor, and aids in kidney filtration and fluid balance.",
    "price": 399,
    "compareAtPrice": 599,
    "discountPercent": 33,
    "stock": 70,
    "dosage": "1-2 tablets twice daily with water.",
    "benefits": [
      "Supports healthy kidney function and smooth urinary flow",
      "Promotes male vitality, vigor, and reproductive wellness",
      "Assists in muscle recovery and everyday athletic performance",
      "100% vegetarian, free from sugar, preservatives, or stimulants"
    ],
    "keyIngredients": [
      {
        "name": "Gokshura Fruit Extract",
        "botanical": "Tribulus terrestris",
        "role": "Natural diuretic and testosterone-supporting saponins",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbal Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry area away from direct heat",
      "ayushLicenseNo": "HP-AYU-MFG-084-GKS",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily with water after meals.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 128,
    "images": [
      "/images/products/gokshura.svg"
    ],
    "categorySlug": "renal-and-urinary",
    "concernSlugs": [
      "renal-urinary",
      "vitality-stamina"
    ],
    "tags": [
      "Gokshura",
      "Tribulus",
      "Kidney",
      "Vitality",
      "Tablets"
    ]
  },
  {
    "id": "prod-shatavari-powder",
    "name": "AARV Shatavari Root Powder",
    "slug": "aarv-shatavari-powder",
    "sku": "AARV-STV-100",
    "brief": "100% Pure Organic Asparagus racemosus root powder for women's reproductive health, lactation support, and hormonal recovery.",
    "description": "Shatavari is revered as the queen of herbs for women. Supports healthy lactation in nursing mothers by balancing prolactin levels, eases post-delivery fatigue, and restores physical strength.",
    "price": 449,
    "compareAtPrice": 649,
    "discountPercent": 30,
    "stock": 65,
    "dosage": "1 teaspoon (5g) twice daily with warm milk.",
    "benefits": [
      "Supports healthy lactation and breast milk production in nursing mothers",
      "Promotes hormonal harmony, fertility, and reproductive wellness",
      "Helps overcome chronic maternal fatigue and restores vitality",
      "100% pure organic Asparagus racemosus root powder"
    ],
    "keyIngredients": [
      {
        "name": "Shatavari Root Powder",
        "botanical": "Asparagus racemosus",
        "role": "Premier female Rasayana and lactation enhancer",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Pure Root Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool, dry place away from sunlight",
      "ayushLicenseNo": "HP-AYU-MFG-084-STV",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1 teaspoon in warm milk with honey twice daily.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 175,
    "images": [
      "/images/products/shatavari.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Shatavari",
      "Lactation",
      "Women Health",
      "Hormones",
      "Powder"
    ]
  },
  {
    "id": "prod-moringa-powder",
    "name": "AARV Organic Moringa Leaf Powder",
    "slug": "aarv-moringa-powder",
    "sku": "AARV-MRG-100",
    "brief": "Nutrient-dense superfood powder from dried Moringa oleifera leaves combating chronic fatigue and systemic inflammation.",
    "description": "Packed with plant-based iron, Vitamin A, Vitamin C, calcium, and 17 essential amino acids. Elevates daily energy levels naturally, protects against nutrient deficiencies, and eases joint stiffness.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 80,
    "dosage": "1 teaspoon (5g) mixed with water, juice, or smoothies.",
    "benefits": [
      "Natural plant-based iron boosting energy and fighting chronic fatigue",
      "Rich in essential vitamins, minerals, and natural antioxidants",
      "Helps reduce inflammation in joints and supports digestive health",
      "100% organic, raw, sun-shade dried Moringa leaves"
    ],
    "keyIngredients": [
      {
        "name": "Moringa Leaf Powder",
        "botanical": "Moringa oleifera",
        "role": "Whole-food green superfood rich in iron, calcium, and antioxidants",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Fine Green Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in an airtight container away from moisture",
      "ayushLicenseNo": "HP-AYU-MFG-084-MRG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1 teaspoon into warm water, green juice, or smoothies daily.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 95,
    "images": [
      "/images/products/moringa.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Moringa",
      "Superfood",
      "Iron",
      "Fatigue",
      "Powder"
    ]
  },
  {
    "id": "prod-brahmi-powder",
    "name": "AARV Organic Brahmi Powder",
    "slug": "aarv-brahmi-powder",
    "sku": "AARV-BRH-100",
    "brief": "Premier Medhya Rasayana nootropic herb for memory retention, mental focus, cognitive clarity, and stress calming.",
    "description": "Prepared from pure Bacopa monnieri herb. Celebrated in Ayurveda for sharpening intellect (Medha), reducing mental fatigue from prolonged screen work, and promoting calm focus.",
    "price": 399,
    "compareAtPrice": 599,
    "discountPercent": 33,
    "stock": 70,
    "dosage": "3-5g daily with warm water, milk, or ghee.",
    "benefits": [
      "Enhances memory recall, cognitive alertness, and mental concentration",
      "Calms nervous exhaustion, anxiety, and work-related mental stress",
      "100% pure Bacopa monnieri herb with no additives or preservatives",
      "Classical Medhya Rasayana brain rejuvenator"
    ],
    "keyIngredients": [
      {
        "name": "Brahmi Herb Powder",
        "botanical": "Bacopa monnieri",
        "role": "Classical nootropic supporting neurotransmitter balance",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Fine Herbal Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place tightly closed",
      "ayushLicenseNo": "HP-AYU-MFG-084-BRH",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 teaspoon mixed in warm milk with honey in the morning or before studying/working.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 135,
    "images": [
      "/images/products/brahmi.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Brahmi",
      "Memory",
      "Focus",
      "Nootropic",
      "Powder"
    ]
  },
  {
    "id": "prod-arjuna-powder",
    "name": "AARV Organic Arjuna Powder",
    "slug": "aarv-arjuna-powder",
    "sku": "AARV-ARJ-100",
    "brief": "Pure Terminalia arjuna bark powder for cardiovascular wellness, strengthening heart muscles, and regulating healthy blood pressure.",
    "description": "Revered in Ayurveda as Hridya (cardiac tonic). Rich in natural CoQ10, flavonoids, and tannins that support arterial elasticity, regulate cholesterol balance, and strengthen cardiac muscle tone.",
    "price": 399,
    "compareAtPrice": 599,
    "discountPercent": 33,
    "stock": 65,
    "dosage": "3-5g twice daily boiled with water or milk (Arjuna Ksheerapaka).",
    "benefits": [
      "Strengthens cardiac muscles and promotes cardiovascular endurance",
      "Helps maintain healthy blood pressure and cholesterol profiles",
      "100% pure wild-harvested Terminalia arjuna bark powder",
      "Natural source of cardiac bio-flavonoids and antioxidants"
    ],
    "keyIngredients": [
      {
        "name": "Arjuna Bark Powder",
        "botanical": "Terminalia arjuna",
        "role": "Classical cardiac tonic strengthening heart muscle tissue",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Bark Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place away from sunlight",
      "ayushLicenseNo": "HP-AYU-MFG-084-ARJ",
      "countryOfOrigin": "India"
    },
    "howToUse": "Boil 1 teaspoon in a cup of water and milk until reduced to half, drink warm twice daily.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 150,
    "images": [
      "/images/products/arjuna.svg"
    ],
    "categorySlug": "liver-and-metabolic",
    "concernSlugs": [
      "liver-metabolic"
    ],
    "tags": [
      "Arjuna",
      "Heart Care",
      "Cardiovascular",
      "Blood Pressure",
      "Bark"
    ]
  },
  {
    "id": "prod-mulethi-powder",
    "name": "AARV Organic Mulethi Powder",
    "slug": "aarv-mulethi-powder",
    "sku": "AARV-MLT-100",
    "brief": "Pure Glycyrrhiza glabra (Licorice) root powder for soothing sore throats, clearing respiratory congestion, and easing gastric acidity.",
    "description": "Naturally sweet and demulcent. Coats irritated throat membranes, thins stuck phlegm, protects gastric mucosal lining against acid erosion, and supports voice clarity.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 75,
    "dosage": "2-3g with warm water, honey, or steeped as herbal tea.",
    "benefits": [
      "Soothes persistent throat tickle, dry cough, and vocal hoarseness",
      "Clears respiratory mucus congestion and supports lung comfort",
      "Forms a protective soothing layer over irritated stomach lining",
      "100% pure Glycyrrhiza glabra root powder with naturally sweet taste"
    ],
    "keyIngredients": [
      {
        "name": "Mulethi Root Powder",
        "botanical": "Glycyrrhiza glabra",
        "role": "Natural demulcent and respiratory soother",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Fine Root Powder",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Keep sealed in an airtight dry container",
      "ayushLicenseNo": "HP-AYU-MFG-084-MLT",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1/2 teaspoon with honey and lick slowly for throat relief, or boil in water for herbal tea.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 112,
    "images": [
      "/images/products/mulethi.svg"
    ],
    "categorySlug": "respiratory-and-fever",
    "concernSlugs": [
      "respiratory-immunity"
    ],
    "tags": [
      "Mulethi",
      "Licorice",
      "Cough",
      "Throat",
      "Acidity",
      "Powder"
    ]
  },
  {
    "id": "prod-isabgol-bhusi",
    "name": "AARV Organic Isabgol Bhusi",
    "slug": "aarv-isabgol-bhusi",
    "sku": "AARV-ISB-100",
    "brief": "100% Pure Plantago ovata seed husk delivering natural soluble dietary fiber for smooth bowel regularity and digestive comfort.",
    "description": "Gentle natural bulk-forming fiber. Absorbs water to form a smooth stool-softening gel, relieving constipation without causing cramps, dependency, or gut irritation.",
    "price": 299,
    "compareAtPrice": 449,
    "discountPercent": 33,
    "stock": 90,
    "dosage": "5-10g (1-2 tablespoons) stirred into a glass of water or milk.",
    "benefits": [
      "Supports natural daily bowel regularity and relieves constipation",
      "Soothes inflamed intestinal lining and promotes healthy gut flora",
      "Helps maintain healthy cholesterol and post-meal glucose absorption",
      "100% pure Psyllium husk with zero preservatives or additives"
    ],
    "keyIngredients": [
      {
        "name": "Isabgol Husk",
        "botanical": "Plantago ovata",
        "role": "100% pure natural soluble dietary fiber",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Pure Soluble Seed Husk",
      "netQuantity": "100 g Pack",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a dry place. Keep container tightly closed.",
      "ayushLicenseNo": "HP-AYU-MFG-084-ISB",
      "countryOfOrigin": "India"
    },
    "howToUse": "Stir 1 tablespoon into a full glass of warm water or milk, drink immediately followed by another glass of water.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 220,
    "images": [
      "/images/products/isabgol.svg"
    ],
    "categorySlug": "digestion-and-metabolism",
    "concernSlugs": [
      "digestion-acidity"
    ],
    "tags": [
      "Isabgol",
      "Psyllium",
      "Constipation",
      "Fiber",
      "Digestion"
    ]
  },
  {
    "id": "prod-wheatgrass-juice",
    "name": "AARV Organic Wheatgrass Juice",
    "slug": "aarv-wheatgrass-juice",
    "sku": "AARV-WTG-500",
    "brief": "Chlorophyll-rich green wellness drink providing liver detoxification, heavy metal elimination, cellular immunity, and natural blood cleansing.",
    "description": "Pressed from young 7-day organic Triticum aestivum wheatgrass shoots. Its molecular structure closely resembles human hemoglobin, assisting in deep oxygenation and liver purification.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 60,
    "dosage": "30ml in a glass of water on an empty stomach every morning.",
    "benefits": [
      "Binds toxins and heavy metals, easing liver workload and purifying blood",
      "Loaded with chlorophyll, vitamins A, C, E, K, and comprehensive B-complex",
      "Stimulates white blood cell production for robust daily infection defense",
      "Contains active enzymes (superoxide dismutase) aiding digestion"
    ],
    "keyIngredients": [
      {
        "name": "Wheatgrass Juice Extract",
        "botanical": "Triticum aestivum",
        "role": "Whole young wheatgrass pressed extract rich in chlorophyll",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Pure Plant-Based Juice",
      "netQuantity": "500 ml Bottle",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place. Refrigerate after opening.",
      "ayushLicenseNo": "HP-AYU-MFG-084-WTG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 30ml with a glass of water and drink 30 mins before breakfast.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 84,
    "images": [
      "/images/products/wheatgrass.svg"
    ],
    "categorySlug": "liver-and-metabolic",
    "concernSlugs": [
      "liver-metabolic"
    ],
    "tags": [
      "Wheatgrass",
      "Chlorophyll",
      "Detox",
      "Liver",
      "Juice"
    ]
  },
  {
    "id": "prod-coconut-oil",
    "name": "AARV Virgin Cold-Pressed Coconut Oil",
    "slug": "aarv-coconut-oil",
    "sku": "AARV-CCN-500",
    "brief": "100% Pure raw cold-pressed Kerala coconut oil for deep hair conditioning, dry skin nourishment, and holistic Ayurvedic dietary use.",
    "description": "Extracted from fresh, mature Kerala coconut kernels without heat or chemical refining. Rich in lauric acid and medium-chain triglycerides (MCTs), it seals hair cuticles, softens skin, and serves as a pure cooking oil.",
    "price": 449,
    "compareAtPrice": 599,
    "discountPercent": 25,
    "stock": 80,
    "dosage": "Apply to scalp or skin as needed. 1-2 teaspoons for dietary use.",
    "benefits": [
      "Rich in lauric acid deeply nourishing dry hair follicles and scalp",
      "Locks in skin moisture and maintains soft, smooth skin texture",
      "100% raw, cold-pressed, unrefined, zero mineral oils or preservatives",
      "Food-grade purity suitable for cooking and oil pulling (Gandusha)"
    ],
    "keyIngredients": [
      {
        "name": "Virgin Coconut Oil",
        "botanical": "Cocos nucifera",
        "role": "100% cold-pressed unrefined kernel oil",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Cold-Pressed Pure Oil",
      "netQuantity": "500 ml Bottle",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place away from heat",
      "ayushLicenseNo": "HP-AYU-MFG-084-CCN",
      "countryOfOrigin": "India"
    },
    "howToUse": "Warm oil and massage scalp for 15 mins before washing, or apply to dry skin after bathing.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 130,
    "images": [
      "/images/products/coconut-oil.svg"
    ],
    "categorySlug": "blood-and-skin-care",
    "concernSlugs": [
      "blood-skin"
    ],
    "tags": [
      "Coconut Oil",
      "Cold Pressed",
      "Hair Care",
      "Skin Care",
      "Oil"
    ]
  },
  {
    "id": "prod-pure-honey",
    "name": "AARV Organic 100% Pure Honey",
    "slug": "aarv-pure-honey",
    "sku": "AARV-HNY-500",
    "brief": "Raw, unpasteurized natural floral honey collected from forest hives, acting as a premier Ayurvedic Yogavahi (carrier herb).",
    "description": "Naturally gathered by bees from wild medicinal flora. Free from added cane sugar, corn syrup, or heat processing, retaining live enzymes and trace antioxidants that carry Ayurvedic herbs deep into body tissues.",
    "price": 499,
    "compareAtPrice": 699,
    "discountPercent": 28,
    "stock": 70,
    "dosage": "1-2 teaspoons daily with warm water or herbal teas.",
    "benefits": [
      "100% pure raw honey with 0% added sugar or adulterants",
      "Acts as an authentic Ayurvedic Yogavahi amplifying herb absorption",
      "Soothes sore throats, calms coughing, and enhances digestive immunity",
      "Rich in natural flower pollen, amino acids, and minerals"
    ],
    "keyIngredients": [
      {
        "name": "Pure Forest Floral Honey",
        "botanical": "Apis mellifera nectar",
        "role": "100% raw unadulterated honey",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Raw Natural Honey",
      "netQuantity": "500 g Glass Jar",
      "shelfLife": "36 Months",
      "storageCondition": "Store at room temperature. Do not refrigerate.",
      "ayushLicenseNo": "HP-AYU-MFG-084-HNY",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 teaspoons with lukewarm water in the morning, or use as Anupana with churnas.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 185,
    "images": [
      "/images/products/honey.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Honey",
      "Pure Honey",
      "Raw Honey",
      "Immunity",
      "Yogavahi"
    ]
  },
  {
    "id": "prod-multani-mitti",
    "name": "AARV Multani Mitti Herbal Face Pack",
    "slug": "aarv-multani-mitti-herbal-pack",
    "sku": "AARV-MMT-100",
    "brief": "Synergistic botanical face pack combining Fuller's Earth with Chandan, Rose Water, Neem, Haldi, and Aloe Vera for acne control and glowing skin.",
    "description": "Deep pore-cleansing clay treatment. Draws out environmental pollutants and excess sebum, destroys acne bacteria with neem and haldi, and calms redness with cooling sandalwood and rose water without over-drying.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 75,
    "dosage": "Apply even paste to face 2-3 times weekly for 10-12 minutes.",
    "benefits": [
      "Extracts deeply embedded dirt, pollutants, and excess sebum from pores",
      "Kills acne bacteria and quickly reduces red, painful pimple swelling",
      "Fades sun tanning, dark spots, and post-acne blemishes with sandalwood",
      "Aloe vera and rose water prevent over-drying and keep skin barrier hydrated"
    ],
    "keyIngredients": [
      {
        "name": "Multani Mitti (Fuller's Earth)",
        "botanical": "Solum fullonum",
        "role": "Mineral clay extracting oil and impurities",
        "percentage": "40%"
      },
      {
        "name": "Chandan (Sandalwood)",
        "botanical": "Santalum album",
        "role": "Evens skin tone, fades dark spots, and cools heat",
        "percentage": "20%"
      },
      {
        "name": "Neem & Haldi",
        "botanical": "Azadirachta indica & Curcuma longa",
        "role": "Antimicrobial defense clearing acne bacteria",
        "percentage": "20%"
      },
      {
        "name": "Aloe Vera & Rose",
        "botanical": "Aloe barbadensis & Rosa damascena",
        "role": "Hydrates skin barrier and prevents dryness",
        "percentage": "20%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbal Clay Face Pack",
      "netQuantity": "100 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place tightly sealed",
      "ayushLicenseNo": "HP-AYU-MFG-084-MMT",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1 tablespoon with Rose Water to form smooth paste, apply for 10-12 mins, rinse with cool water before completely chalky.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 160,
    "images": [
      "/images/products/multani-mitti.svg"
    ],
    "categorySlug": "blood-and-skin-care",
    "concernSlugs": [
      "blood-skin"
    ],
    "tags": [
      "Multani Mitti",
      "Face Pack",
      "Acne",
      "Glow",
      "Chandan"
    ]
  },
  {
    "id": "prod-rose-water",
    "name": "AARV Organic Pure Rose Water",
    "slug": "aarv-organic-rose-water",
    "sku": "AARV-RSW-200",
    "brief": "Pure aqueous steam distillate of fresh Rosa damascena petals acting as a gentle hydrating facial mist, toner, and cooling cleanser.",
    "description": "Distilled through traditional copper deg-bhapka hydro-distillation. Retains natural rose essential oil vapors to tighten enlarged pores, balance facial pH, and soothe sun-exposed or inflamed skin.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 85,
    "dosage": "Spray directly onto clean face and neck, or mix with face packs.",
    "benefits": [
      "Gentle botanical toner refreshing skin and tightening enlarged pores",
      "Restores natural skin moisture, pH balance, and radiant glow",
      "100% pure aqueous distillate with 0% alcohol, artificial perfumes, or parabens",
      "Ideal cooling vehicle (Anupana) for mixing Ayurvedic face ubtans"
    ],
    "keyIngredients": [
      {
        "name": "Fresh Rose Distillate",
        "botanical": "Rosa damascena",
        "role": "100% pure steam-distilled fresh rose flower aqueous extract",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Aqueous Floral Distillate",
      "netQuantity": "200 ml Spray Bottle",
      "shelfLife": "24 Months",
      "storageCondition": "Keep away from direct heat and sunlight",
      "ayushLicenseNo": "HP-AYU-MFG-084-RSW",
      "countryOfOrigin": "India"
    },
    "howToUse": "Close eyes and mist face generously, or apply with cotton pad morning and night.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 140,
    "images": [
      "/images/products/rose-water.svg"
    ],
    "categorySlug": "blood-and-skin-care",
    "concernSlugs": [
      "blood-skin"
    ],
    "tags": [
      "Rose Water",
      "Gulab Jal",
      "Toner",
      "Skin Care",
      "Distillate"
    ]
  },
  {
    "id": "prod-neem-tablet",
    "name": "AARV Organic Neem Tablet",
    "slug": "aarv-neem-tablet",
    "sku": "AARV-NMT-60",
    "brief": "500mg standardized Azadirachta indica extract for blood cleansing, clearing active acne breakouts, and balancing metabolism.",
    "description": "Combines 250mg Neem leaf extract with 250mg Neem fruit powder. Delivers concentrated nimbin and nimbidol compounds that destroy acne-causing bacteria and eliminate metabolic toxins.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 75,
    "dosage": "1-2 tablets twice daily with water after meals.",
    "benefits": [
      "Natural blood purification clearing systemic toxins causing acne",
      "Potent antimicrobial defense against skin and scalp infections",
      "Supports healthy liver metabolism and digestive cleansing",
      "100% vegetarian, free from artificial colors or preservatives"
    ],
    "keyIngredients": [
      {
        "name": "Neem Leaf Extract & Fruit",
        "botanical": "Azadirachta indica",
        "role": "500mg synergistic blend of leaf extract and whole fruit",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Keep bottle tightly closed in a cool dry area",
      "ayushLicenseNo": "HP-AYU-MFG-084-NMT",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily with water after food.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 96,
    "images": [
      "/images/products/neem.svg"
    ],
    "categorySlug": "blood-and-skin-care",
    "concernSlugs": [
      "blood-skin"
    ],
    "tags": [
      "Neem",
      "Acne",
      "Blood Purifier",
      "Skin",
      "Tablets"
    ]
  },
  {
    "id": "prod-haldi-tablet",
    "name": "AARV Organic Haldi Tablet",
    "slug": "aarv-haldi-tablet",
    "sku": "AARV-HLD-60",
    "brief": "250mg pure Curcuma longa extract supporting healthy inflammatory balance, joint mobility, antioxidant defense, and skin clarity.",
    "description": "Rich in curcuminoids, Haridra provides versatile systemic cytoprotection. Relieves oxidative joint stiffness, protects blood vessels against metabolic stress, and strengthens natural immune defense.",
    "price": 349,
    "compareAtPrice": 499,
    "discountPercent": 30,
    "stock": 80,
    "dosage": "1-2 tablets twice daily with water or milk.",
    "benefits": [
      "Maintains healthy systemic inflammatory balance in joints and tissues",
      "Potent antioxidant quenching free radicals and protecting cellular health",
      "Supports skin brightness and reduces allergic hypersensitivity",
      "Pure Curcuma longa with zero artificial binders or colors"
    ],
    "keyIngredients": [
      {
        "name": "Haldi (Turmeric Extract)",
        "botanical": "Curcuma longa",
        "role": "High-curcuminoid extract supporting anti-inflammatory response",
        "percentage": "100%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbal Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place away from direct heat",
      "ayushLicenseNo": "HP-AYU-MFG-084-HLD",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily after meals with water or warm milk.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 110,
    "images": [
      "/images/products/haldi.svg"
    ],
    "categorySlug": "respiratory-and-fever",
    "concernSlugs": [
      "respiratory-immunity",
      "joint-pain"
    ],
    "tags": [
      "Haldi",
      "Turmeric",
      "Curcumin",
      "Joints",
      "Immunity",
      "Tablets"
    ]
  },
  {
    "id": "prod-diabetic-go",
    "name": "AARV Diabetic Go Powder",
    "slug": "aarv-diabetic-go-powder",
    "sku": "AARV-DBG-200",
    "brief": "Synergistic Ayurvedic formulation combining Neem, Gurmar, Giloy, Trivang Bhasma, and Jamun for blood glucose management.",
    "description": "Contains Gurmar (Gymnema sylvestre - the sugar destroyer) which suppresses sweet taste receptors and supports healthy pancreatic beta-cell function. Combined with Trivang Bhasma and Jamun to regulate carbohydrate absorption.",
    "price": 599,
    "compareAtPrice": 849,
    "discountPercent": 29,
    "stock": 65,
    "dosage": "1 teaspoon (5g) twice daily 30 minutes before meals with water.",
    "benefits": [
      "Supports healthy fasting and post-prandial blood glucose levels",
      "Curbs sugar cravings through Gurmar's gymnemic acid compounds",
      "Assists in healthy pancreatic and metabolic vitality",
      "Enhanced with classical purified Trivang Bhasma"
    ],
    "keyIngredients": [
      {
        "name": "Gurmar (Gymnema)",
        "botanical": "Gymnema sylvestre",
        "role": "Sugar destroyer regulating pancreatic insulin release",
        "percentage": "30%"
      },
      {
        "name": "Jamun Seed",
        "botanical": "Syzygium cumini",
        "role": "Jamboline stops rapid carbohydrate conversion to sugar",
        "percentage": "25%"
      },
      {
        "name": "Neem & Giloy",
        "botanical": "Azadirachta & Tinospora",
        "role": "Metabolic detoxifiers supporting blood purification",
        "percentage": "30%"
      },
      {
        "name": "Trivang Bhasma",
        "botanical": "Purified Herbo-Mineral Calx",
        "role": "Classical Rasashastra preparation for chronic Prameha",
        "percentage": "15%"
      }
    ],
    "specifications": {
      "dosageForm": "Ayurvedic Churna",
      "netQuantity": "200 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Store in a cool dry place tightly closed",
      "ayushLicenseNo": "HP-AYU-MFG-084-DBG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1 teaspoon with water 30 minutes before breakfast and dinner.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.8,
    "reviewsCount": 145,
    "images": [
      "/images/products/diabetic-go.svg"
    ],
    "categorySlug": "liver-and-metabolic",
    "concernSlugs": [
      "liver-metabolic"
    ],
    "tags": [
      "Diabetic Go",
      "Blood Sugar",
      "Gurmar",
      "Jamun",
      "Powder"
    ]
  },
  {
    "id": "prod-ams-powder",
    "name": "AARV Ashwagandha Musli Shatavari Powder",
    "slug": "aarv-ashwagandha-musli-shatavari",
    "sku": "AARV-AMS-200",
    "brief": "Triple power Ayurvedic Rasayana blend for peak muscular stamina, testosterone support, hormonal harmony, and deep recovery.",
    "description": "Combining Ashwagandha (reduces cortisol and anxiety), Safed Musli (builds lean muscle and vitality), and Shatavari (restores reproductive essence and physical endurance). Highly recommended for active fitness and post-illness recovery.",
    "price": 699,
    "compareAtPrice": 999,
    "discountPercent": 30,
    "stock": 60,
    "dosage": "5g twice daily with warm milk.",
    "benefits": [
      "Lowers chronic stress cortisol and boosts physical muscle stamina",
      "Naturally supports testosterone synthesis and tissue repair",
      "Comprehensive male and female reproductive nourishment",
      "Pure trio of organic Ashwagandha, Safed Musli, and Shatavari"
    ],
    "keyIngredients": [
      {
        "name": "Ashwagandha",
        "botanical": "Withania somnifera",
        "role": "Lowers cortisol and strengthens motor tone",
        "percentage": "34%"
      },
      {
        "name": "Safed Musli",
        "botanical": "Chlorophytum borivilianum",
        "role": "Increases endurance and muscle tissue recovery",
        "percentage": "33%"
      },
      {
        "name": "Shatavari",
        "botanical": "Asparagus racemosus",
        "role": "Nourishes reproductive essence and combats fatigue",
        "percentage": "33%"
      }
    ],
    "specifications": {
      "dosageForm": "Triple Herbal Blend Powder",
      "netQuantity": "200 g Jar",
      "shelfLife": "24 Months",
      "storageCondition": "Keep sealed in an airtight dry container",
      "ayushLicenseNo": "HP-AYU-MFG-084-AMS",
      "countryOfOrigin": "India"
    },
    "howToUse": "Mix 1 teaspoon in a glass of warm milk after workout or before bed.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 198,
    "images": [
      "/images/products/ams.svg"
    ],
    "categorySlug": "immunity-and-vitality",
    "concernSlugs": [
      "vitality-stamina"
    ],
    "tags": [
      "Ashwagandha",
      "Musli",
      "Shatavari",
      "Stamina",
      "Muscle",
      "Powder"
    ]
  },
  {
    "id": "prod-mahayograj-guggulu",
    "name": "AARV Mahayograj Guggulu",
    "slug": "aarv-mahayograj-guggulu",
    "sku": "AARV-MYG-60",
    "brief": "Classical herbo-mineral formulation for chronic arthritis, severe gout joint swelling, nerve debility, and Vata balance.",
    "description": "The gold standard in classical Rasashastra for joint disorders. Combines Guggulu with purified Raupya Bhasma (silver), Lauha Bhasma (iron), Abhrak Bhasma (mica), and Rasna to restore joint flexibility and alleviate intense gout pain.",
    "price": 599,
    "compareAtPrice": 849,
    "discountPercent": 29,
    "stock": 50,
    "dosage": "1-2 tablets twice daily with lukewarm water or milk.",
    "benefits": [
      "Provides relief in acute gout, joint swelling, and arthritis stiffness",
      "Supports nerve and muscular wellness in chronic Vata disorders",
      "Fortified with classical silver (Raupya) and iron (Lauha) Bhasmas",
      "Restores active range of motion and joint mobility"
    ],
    "keyIngredients": [
      {
        "name": "Shuddha Guggulu",
        "botanical": "Commiphora mukul",
        "role": "Antiseptic, Aampachak, and Vata-shamak resin",
        "percentage": "45%"
      },
      {
        "name": "Raupya Bhasma (Silver)",
        "botanical": "Purified Silver Calx",
        "role": "Alterative tonic soothing Vata-Pitta joint heat",
        "percentage": "15%"
      },
      {
        "name": "Lauha & Abhrak Bhasma",
        "botanical": "Purified Iron & Mica Calx",
        "role": "Restores vitality, nerve conduction, and strength",
        "percentage": "20%"
      },
      {
        "name": "Rasna, Pippali & Chitrak",
        "botanical": "Polyherbal extract",
        "role": "Improves joint circulation and eliminates Ama",
        "percentage": "20%"
      }
    ],
    "specifications": {
      "dosageForm": "Herbo-Mineral Classical Tablets",
      "netQuantity": "60 Tablets Bottle",
      "shelfLife": "36 Months",
      "storageCondition": "Store in a cool dry place away from moisture",
      "ayushLicenseNo": "HP-AYU-MFG-084-MYG",
      "countryOfOrigin": "India"
    },
    "howToUse": "Take 1-2 tablets twice daily with warm water or milk after meals.",
    "ayushCertified": true,
    "gmpCertified": true,
    "isBestSeller": false,
    "isFeatured": true,
    "rating": 4.9,
    "reviewsCount": 88,
    "images": [
      "/images/products/mahayograj.svg"
    ],
    "categorySlug": "joint-and-pain-care",
    "concernSlugs": [
      "joint-pain"
    ],
    "tags": [
      "Mahayograj",
      "Gout",
      "Arthritis",
      "Guggulu",
      "Silver Bhasma"
    ]
  }
];
