import {
  TimelineEvent,
  LeadershipMember,
  Testimonial,
  DoctorEndorsement,
  GalleryItem,
  FAQItem,
  BlogPost,
  CareerPosition,
} from '@/types';

export const COMPANY_STATS = [
  { value: '30+', label: 'Years of Ayurvedic Heritage', subtitle: 'Authentic classical Shastriya practice' },
  { value: '32+', label: 'Active Botanicals per Formula', subtitle: 'Decocted via 72-hour Kshirapaka' },
  { value: '10,000+', label: 'Chronic Patients Healed', subtitle: 'Across 28 Indian States & UTs' },
  { value: '98.4%', label: 'Documented Relief Rate', subtitle: 'In patient post-treatment surveys' },
  { value: '0.00%', label: 'Synthetic Chemical Additives', subtitle: 'Pure botanical whole extracts' },
];

export const CERTIFICATIONS = [
  {
    name: 'State AYUSH Licensed',
    code: 'AYUSH-HP-1994-084',
    body: 'Ministry of AYUSH, Govt. of India',
    desc: 'Authorized under classical Schedule T Ayurvedic Pharmacopoeial manufacturing standards.',
    icon: 'ShieldCheck',
  },
  {
    name: 'WHO-GMP Certified',
    code: 'GMP-IN-2024-411',
    body: 'World Health Organization Standards',
    desc: 'Class 10,000 sterile cleanroom air filtration, continuous microbiological assay verification.',
    icon: 'Award',
  },
  {
    name: 'ISO 9001:2015',
    code: 'ISO-QMS-9982',
    body: 'International Quality Management',
    desc: 'Stringent standard operating procedures across procurement, decoction, and distribution.',
    icon: 'CheckCircle2',
  },
  {
    name: 'NABL Heavy Metal Cleared',
    code: 'NABL-LAB-8842',
    body: 'National Accreditation Board',
    desc: 'ICP-MS spectrometry verified: Zero detectable Lead (Pb), Arsenic (As), Mercury (Hg), Cadmium (Cd).',
    icon: 'Sparkles',
  },
  {
    name: 'HACCP Safety Standard',
    code: 'HACCP-FD-2025',
    body: 'Hazard Analysis Critical Control',
    desc: 'Complete botanical hazard monitoring from wild root harvesting through packaging seal.',
    icon: 'Shield',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1994',
    title: 'Founding of AARV Ayurvedic Dispensary',
    description: 'Dr. R. K. Sharma establishes the foundational charitable Ayurvedic pharmacy in Himachal Pradesh, compounding individualized classical oils and churnas.',
  },
  {
    year: '2004',
    title: 'Commercial Scale Extraction Facility',
    description: 'Commissioned specialized copper vessel distillation units for authentic Murchhana taila preparation and low-temperature herbal powder milling.',
  },
  {
    year: '2012',
    title: 'First State GMP & AYUSH Certification',
    description: 'Awarded official WHO-GMP compliance, standardizing signature therapeutic lines including Paralytic-Go Oil and Pileflix Powder.',
  },
  {
    year: '2019',
    title: 'Advanced Analytical Testing Lab',
    description: 'Integrated High-Performance Liquid Chromatography (HPLC) and atomic absorption spectrometry for rigorous batch-to-batch chemical standardization.',
  },
  {
    year: '2024',
    title: 'Nationwide Tele-Ayurveda Platform',
    description: 'Launched direct-to-patient tele-health consultation and cold-chain courier logistics, serving over 10,000 chronic ailment sufferers monthly.',
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    name: 'Dr. R. K. Sharma',
    role: 'Founder & Chief Ayurvedic Physician',
    credentials: 'BAMS, MD (Ayurveda - Kayachikitsa)',
    bio: 'Over 34 years of clinical experience in neuromuscular rehabilitation and Panchakarma therapies. Author of 12 clinical monographs on Ayurvedic lipid pharmacokinetics.',
  },
  {
    name: 'Dr. Ananya Joshi',
    role: 'Head of Pharmacognosy & R&D',
    credentials: 'M.Pharm (Ayurveda), Ph.D. Phytochemistry',
    bio: 'Specialist in active phytochemical isolation, flavonoid profiling, and botanical assay standardization following Ayurvedic Pharmacopoeia of India (API) monographs.',
  },
  {
    name: 'Vikramaditya Verma',
    role: 'Director of Plant Operations & Quality',
    credentials: 'B.Tech Chemical Engineering, MBA Operations',
    bio: 'Pioneered cleanroom automation, sustainable green extraction technology, and local data compliance infrastructure for AARV pharmaceutical complexes.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Col. Sanjeev Bhasin (Retd.)',
    location: 'Chandigarh',
    condition: 'Chronic Sciatica & Post-Stroke Leg Stiffness',
    productUsed: 'AARV Paralytic-Go Oil',
    rating: 5,
    quote: 'After 3 years of excruciating sciatic pain and left calf immobility, two months of warm Paralytic-Go oil massage completely restored my morning walking ability. An astonishing formulation without equal in modern balms.',
    verified: true,
    date: '14 October 2026',
  },
  {
    id: 'test-2',
    name: 'Meenakshi Sundaram',
    location: 'Bengaluru',
    condition: 'Bleeding Hemorrhoids & Anal Fissures',
    productUsed: 'AARV Pileflix Powder',
    rating: 5,
    quote: 'I was scheduled for stapled hemorrhoidectomy surgery. My Ayurvedic doctor suggested a 6-week trial of Pileflix. Bleeding stopped on Day 4, and the inflamed mass shrank completely within a month. Surgery canceled!',
    verified: true,
    date: '02 September 2026',
  },
  {
    id: 'test-3',
    name: 'Rajinder Pal Singh',
    location: 'Ludhiana',
    condition: 'Serum Uric Acid 9.8 mg/dL & Gouty Big Toe',
    productUsed: 'AARV Lauric Powder',
    rating: 5,
    quote: 'My big toe would throb with unbearable heat whenever I ate dal or protein. Lauric powder lowered my uric acid down to 5.4 mg/dL over 90 days. Joint redness and crystal nodules have completely dissipated.',
    verified: true,
    date: '28 August 2026',
  },
  {
    id: 'test-4',
    name: 'Sunita Deshmukh',
    location: 'Pune',
    condition: 'Grade-2 Fatty Liver & Chronic Lethargy',
    productUsed: 'AARV Lysick Powder',
    rating: 5,
    quote: 'Regular ultrasound confirmed my liver enzyme SGPT/SGOT normalized within 8 weeks of Lysick. My digestive heaviness and constant post-meal fatigue are completely gone.',
    verified: true,
    date: '19 July 2026',
  },
];

export const DOCTOR_ENDORSEMENTS: DoctorEndorsement[] = [
  {
    name: 'Dr. V. K. Namboodiri',
    degrees: 'BAMS, FICA, Senior Consultant Vaidya',
    institution: 'Kerala Classical Ayurveda Kendra',
    designation: 'Head of Neurological Rehabilitation',
    statement: 'AARV Paralytic-Go Oil exhibits genuine Kshirapaka transdermal penetration. The Nirgundi and Bala alkaloids bypass epidermal resistance and provide meaningful nerve stimulation.',
    specialty: 'Neuro-Muscular Disorders',
  },
  {
    name: 'Dr. Shalini Mukhopadhyay',
    degrees: 'MS (Ayurveda - Shalya Tantra)',
    institution: 'National Institute of Ayurvedic Sciences',
    designation: 'Associate Professor & Anorectal Surgeon',
    statement: 'For grade 1 and 2 hemorrhoidal cushions, AARV Pileflix is my frontline recommendation. It addresses pelvic venous hypertension at its source: chronic colon dysbiosis.',
    specialty: 'Anorectal Surgery & Shalya Tantra',
  },
];

export const CLIENT_LOGOS = [
  { name: 'National Ayurveda Institute', type: 'Clinical Partner' },
  { name: 'Himalayan Herbal Herbarium', type: 'Botanical Supply' },
  { name: 'Apollo AYUSH Wellness', type: 'Institutional Pharmacy' },
  { name: 'Panchakarma Healthcare Trust', type: 'Therapy Network' },
  { name: 'Vaidya Association of India', type: 'Affiliated Society' },
  { name: 'NABL Certified Diagnostics', type: 'Analytical Testing' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Copper Boiling Vessels for Kshirapaka',
    category: 'Manufacturing',
    imageUrl: '/images/gallery/copper-vessels.jpg',
    caption: 'Traditional heavy copper cauldrons maintaining uniform 65°C decoction temperatures for 72 continuous hours.',
  },
  {
    id: 'gal-2',
    title: 'HPLC Chromatography & Phytochemical Assay',
    category: 'R&D Labs',
    imageUrl: '/images/gallery/hplc-lab.jpg',
    caption: 'High-performance liquid chromatography validating minimum 5.2% active withanolide markers.',
  },
  {
    id: 'gal-3',
    title: 'High-Altitude Nagori Ashwagandha Harvest',
    category: 'Botanical Harvest',
    imageUrl: '/images/gallery/ashwagandha-harvest.jpg',
    caption: 'Hand-selected winter roots harvested by tribal cooperatives under biodynamic sustainable practices.',
  },
  {
    id: 'gal-4',
    title: 'Class-10,000 Automated Cleanroom Bottling',
    category: 'Manufacturing',
    imageUrl: '/images/gallery/cleanroom-bottling.jpg',
    caption: 'Hermetically sealed nitrogen-flushed pharmaceutical bottling ensuring zero atmospheric oxidation.',
  },
  {
    id: 'gal-5',
    title: 'ICP-MS Heavy Metal Spectrometry',
    category: 'Quality Testing',
    imageUrl: '/images/gallery/heavy-metal-test.jpg',
    caption: 'Advanced mass spectrometry guaranteeing non-detectable levels of heavy metals in every churna batch.',
  },
  {
    id: 'gal-6',
    title: 'Microbial Culture & Pathogen Clearance',
    category: 'Quality Testing',
    imageUrl: '/images/gallery/microbiology-lab.jpg',
    caption: 'Incubation chambers testing zero E. coli, Salmonella, or aflatoxin contamination across all raw materials.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'Is Ayurvedic Medicine Effective?',
    answer:
      'If the client follows all the directions from the ayurvedic practitioner, then yes. the client can generally expect the 1st shift of many shifts within 2-6 weeks.',
  },
  {
    id: 'faq-2',
    category: 'Safety & Testing',
    question: 'Does Ayurvedic medicine have side effects?',
    answer:
      'There can be detox effect which can take the form of mild flu-like symptoms. or a rash. This usually is a normal reaction and means that the herbs are doing their job. Sometimes the reaction can be stronger and usually the practitioner makes an adjustment in the dosing.',
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'Where does ayurvedic medicine come from?',
    answer:
      'Nature! Ayurveda remedies are all based on the concept that you can eat your therapies. That is why there is such an emphasis on making sure that the herbs, oils, and other substances come from clean sources so that we don\'t create more toxins in the body.',
  },
  {
    id: 'faq-4',
    category: 'General',
    question: 'Why does ayurveda take a long time to show results?',
    answer:
      'Ayurveda works to cure diseases from the root by focusing on regaining the balance with these bodily forces rightly called doshas. The fact that there are no side effects on being on an Ayurvedic medication makes it a more preferred option than modern medicines. The use of natural and authentic ingredients with no added preservative makes the entire process 100% safe to use.',
  },
  {
    id: 'faq-5',
    category: 'Orders & Dispatch',
    question: 'What are the delivery timeframes and shipping fees?',
    answer:
      'We provide Free Shipping across India on all orders over ₹999. Orders below ₹999 carry a flat ₹70 shipping charge. Deliveries usually take 3 to 5 business days depending on your location.',
  },
  {
    id: 'faq-6',
    category: 'Orders & Dispatch',
    question: 'Can I place an order or ask product questions over the phone?',
    answer:
      'Yes, our customer support team is available at +91 98765 43210 to answer questions about product usage, order status, and dispatch.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'science-of-kshirapaka-ayurvedic-medicated-oils',
    title: 'The Science of Kshirapaka: Why Medicated Lipids Penetrate Deeper Than Creams',
    excerpt: 'Modern creams sit on the stratum corneum. Discover how classical Ayurvedic Kshirapaka bonding allows bioactive alkaloids to reach periarticular nerve endings.',
    category: 'Ayurvedic Pharmacology',
    tags: ['Kshirapaka', 'Joint Pain', 'Mahanarayana', 'Ayurveda Science'],
    author: {
      name: 'Dr. R. K. Sharma',
      role: 'Founder & Chief Vaidya',
      avatar: '/images/authors/dr-sharma.jpg',
    },
    coverImage: '/images/blogs/kshirapaka.jpg',
    publishedAt: '18 November 2026',
    readTime: '6 min read',
    featured: true,
    content: `
## Transdermal Bioavailability in Classical Ayurveda

For centuries, Ayurvedic pharmacologists understood that the human skin is not merely a passive physical boundary, but a complex organ ruled by **Bhrajaka Pitta**—the metabolic principle governing transdermal absorption. 

While modern petroleum-based analgesics provide transient surface counter-irritation, classical Ayurvedic medicated oils (**Tailas**) achieve true deep-tissue regeneration through a multi-stage decoction process known as **Kshirapaka**.

### The 72-Hour Kshirapaka Mechanism

In preparing formulations like *AARV Paralytic-Go Oil*, botanicals such as *Bala (Sida cordifolia)*, *Nirgundi (Vitex negundo)*, and *Dashamoola* are boiled with pure cow's milk and cold-pressed black sesame oil:

1. **Water-Soluble Extraction**: Decoction extracts polyphenols and glycosides from roots and barks into aqueous phase.
2. **Emulsification with Lipids**: Continuous low-temperature simmering bonds active botanical alkaloids with sesame triglycerides.
3. **Moisture Evaporation (Sneha Siddhi)**: The decoction is reduced until moisture is completely eliminated (*Phenodgama* state), leaving only standardized lipid-soluble phytoconstituents.

### Clinical Superiority in Neuromuscular Rehabilitation

Because human cellular membranes are composed of phospholipid bilayers, lipid-conjugated herbal alkaloids penetrate deep into the synovial capsule, periosteum, and myelin sheaths. 

This explains why stroke rehabilitation and severe lumbar spondylosis respond dramatically to medicated oils decocted via genuine Kshirapaka processes.
    `,
  },
  {
    id: 'blog-2',
    slug: 'treating-uric-acid-gout-at-the-root',
    title: 'Treating Gout at the Root: Natural Xanthine Oxidase Inhibition & Renal Clearance',
    excerpt: 'High serum uric acid is not just a joint issue; it is a metabolic and renal filtration bottleneck. Here is the Ayurvedic roadmap to dissolving urate crystals.',
    category: 'Metabolic Health',
    tags: ['Uric Acid', 'Gout', 'Punarnava', 'Kidney Health'],
    author: {
      name: 'Dr. Ananya Joshi',
      role: 'Head of Pharmacognosy',
      avatar: '/images/authors/dr-ananya.jpg',
    },
    coverImage: '/images/blogs/uric-acid.jpg',
    publishedAt: '10 November 2026',
    readTime: '5 min read',
    featured: false,
    content: `
## The Pathogenesis of Vatarakta (Gouty Arthritis)

In classical Ayurvedic texts, gout is documented as **Vatarakta**—a metabolic collision between aggravated Vata dosha and vitiated Rakta (blood tissue). When purine metabolism falters, sharp needle-like monosodium urate crystals precipitate in cooler peripheral joints, primarily the big toe and ankles.

### Why Allopathic Xanthine Oxidase Inhibitors Fall Short

Standard synthetic drugs block uric acid production temporarily, but frequently cause hepatic stress and skin rashes. Furthermore, they do not enhance renal tubule filtration capacity or clear accumulated crystal deposits from synovial cushions.

### The Synergistic Botanical Protocol

AARV Lauric formulation combines four classical herbs verified for renal clearing:

* **Punarnava (Boerhavia diffusa)**: Upregulates glomerular filtration and reduces inflammatory periorbital and ankle edema.
* **Gokshura (Tribulus terrestris)**: Flushes urinary metabolic sludge and dissolves micro-calculi.
* **Giloy (Tinospora cordifolia)**: Natural xanthine oxidase inhibition without hepatic toxicity.
* **Manjistha (Rubia cordifolia)**: Powerful lymphatic purifier reducing erythema and micro-vascular throbbing.
    `,
  },
  {
    id: 'blog-3',
    slug: 'ayurvedic-management-of-anorectal-disorders',
    title: 'Holistic Management of Piles and Fissures Without Surgical Trauma',
    excerpt: 'Why 85% of early-stage hemorrhoids can be completely resolved by tonifying the pelvic venous plexus and restoring healthy Apana Vata.',
    category: 'Gastrointestinal Care',
    tags: ['Piles', 'Fissures', 'Anorectal', 'Haritaki', 'Gut Health'],
    author: {
      name: 'Dr. R. K. Sharma',
      role: 'Founder & Chief Vaidya',
      avatar: '/images/authors/dr-sharma.jpg',
    },
    coverImage: '/images/blogs/piles-care.jpg',
    publishedAt: '03 November 2026',
    readTime: '7 min read',
    featured: false,
    content: `
## Understanding Arshas (Hemorrhoids) Beyond Local Symptoms

Hemorrhoidal cushions are natural vascular structures in the anal canal. They become pathological (**Arshas**) only when chronic pelvic venous hypertension occurs, driven by sluggish peristalsis, sedentary sitting, and hyperactive **Apana Vayu**.

Surgery merely removes the swollen vein without addressing the venous incompetence or colon dysbiosis that caused it, resulting in high post-operative recurrence rates.

### The 3-Tier Conservative Ayurvedic Strategy

1. **Vascular Shrinkage (Surana & Nagkesar)**: *Amorphophallus paeoniifolius* and *Mesua ferrea* act as natural astringents that arrest mucosal bleeding and tonify hemorrhoidal walls.
2. **Colon Transit Normalization (Haritaki)**: Promotes smooth bowel evacuation without the harsh cramping or laxative dependency caused by senna.
3. **Epithelial Regeneration**: Neem seed and Triphala extracts disinfect anal fissures, providing immediate soothing of burning sensations.
    `,
  },
  {
    id: 'blog-4',
    slug: 'adaptogen-revolution-nagori-ashwagandha',
    title: 'The Adaptogen Revolution: Nagori Ashwagandha & Cortisol Modulation',
    excerpt: 'Not all Ashwagandha powders are created equal. Discover why single-origin Nagori roots standardized for 5%+ withanolides transform sleep and resilience.',
    category: 'Stress & Longevity',
    tags: ['Ashwagandha', 'Cortisol', 'Sleep', 'Adaptogens'],
    author: {
      name: 'Dr. Ananya Joshi',
      role: 'Head of Pharmacognosy',
      avatar: '/images/authors/dr-ananya.jpg',
    },
    coverImage: '/images/blogs/ashwagandha.jpg',
    publishedAt: '24 October 2026',
    readTime: '4 min read',
    featured: false,
    content: `
## The Neuro-Endocrine Impact of Withania Somnifera

In our fast-paced digital era, chronic sympathetic nervous system activation keeps serum cortisol elevated around the clock. Over time, this leads to adrenal exhaustion, unrefreshing sleep, muscular weakness, and brain fog.

### Why Nagori Single-Origin Roots Matter

AARV Ashwagandha Supreme is harvested strictly from the arid alkaline soils of Nagaur, Rajasthan. These wildcrafted roots develop the highest natural concentration of withanolides (Withaferin A, Withanolide D) to survive seasonal drought stress.

By stabilizing the hypothalamic-pituitary-adrenal (HPA) axis, standardized Nagori Ashwagandha lowers evening cortisol, accelerates deep delta-wave sleep cycles, and boosts athletic stamina naturally.
    `,
  },
];

export const CAREER_POSITIONS: CareerPosition[] = [
  {
    id: 'car-1',
    slug: 'senior-ayurvedic-formulation-pharmacist',
    title: 'Senior Ayurvedic Formulation Pharmacist',
    department: 'R&D Pharmacology',
    location: 'Solan / Baddi Plant, Himachal Pradesh (On-Site)',
    type: 'Full-time',
    experience: '4 - 7 Years',
    description: 'Lead formulation trials for next-generation classical Ayurvedic lipids, specialized churnas, and sterile herbal eye drops adhering to AYUSH Schedule T standards.',
    responsibilities: [
      'Supervise 72-hour Kshirapaka taila decoction batches in commercial copper distillation suites.',
      'Establish stability testing protocols and shelf-life monitoring for herbal powders.',
      'Collaborate with phytochemists to standardize active biomarker assays (HPLC/HPTLC).',
      'Ensure standard operating procedures align with WHO-GMP cleanroom standards.',
    ],
    requirements: [
      'B.Pharm (Ayurveda) or M.Pharm (Ayurvedic Pharmacy) from an accredited university.',
      'Strong knowledge of classical Ayurvedic texts (Bhaishajya Ratnavali, Charaka Samhita).',
      'Demonstrated experience in pilot scale manufacturing and extraction equipment.',
    ],
    benefits: [
      'Competitive compensation package + annual performance bonus.',
      'Subsidized family medical coverage + complimentary Ayurvedic wellness care.',
      'Furnished plant residential quarters in scenic Himachal foothills.',
    ],
  },
  {
    id: 'car-2',
    slug: 'quality-assurance-analyst-nabl',
    title: 'Quality Assurance & Analytical Chemist',
    department: 'Production & Quality',
    location: 'Solan / Baddi Plant, Himachal Pradesh (On-Site)',
    type: 'Full-time',
    experience: '2 - 5 Years',
    description: 'Conduct comprehensive physicochemical, microbiological, and heavy-metal spectrometry audits on raw herbs and finished pharmaceutical batches.',
    responsibilities: [
      'Operate ICP-MS and Atomic Absorption Spectrometers for heavy metal clearance assays.',
      'Perform microbiological incubation testing for pathogen and aflatoxin clearance.',
      'Maintain NABL documentation, batch manufacturing records (BMR), and audit logs.',
    ],
    requirements: [
      'M.Sc. Analytical Chemistry, Biochemistry, or Pharmaceutical Chemistry.',
      'Hands-on expertise operating HPLC, GC-MS, or ICP-MS instruments.',
      'Familiarity with AYUSH and US-FDA botanical testing guidelines.',
    ],
    benefits: [
      'Comprehensive health insurance and annual wellness allowance.',
      'Direct mentorship under leading pharmacognosy PhD researchers.',
      'Rotating flexible shift schedules with annual performance appraisal.',
    ],
  },
  {
    id: 'car-3',
    slug: 'tele-health-ayurvedic-consultant-vaidya',
    title: 'Clinical Tele-Health Vaidya (BAMS / MD)',
    department: 'Clinical Tele-Care',
    location: 'Remote / New Delhi Operations Hub',
    type: 'Full-time',
    experience: '3 - 8 Years',
    description: 'Provide personalized telephonic and video Ayurvedic consultations for patients suffering from chronic joint pain, piles, gout, and metabolic ailments across India.',
    responsibilities: [
      'Conduct 15-minute diagnostic tele-consultations evaluating patient Agni, Dosha, and symptoms.',
      'Formulate personalized dietetic protocols (Pathya-Apathya) and AARV remedy regimens.',
      'Document patient clinical progress in our secure, offline-first local EHR registry.',
      'Deliver patient education webinars on classical Panchakarma lifestyle practices.',
    ],
    requirements: [
      'BAMS degree (MD Kayachikitsa or Shalya Tantra preferred).',
      'Valid state Ayurvedic medical council registration.',
      'Fluent verbal communication in Hindi and English (regional languages a plus).',
      'Empathetic bedside manner with deep commitment to patient recovery.',
    ],
    benefits: [
      'Attractive fixed monthly retainer + patient consultation incentives.',
      'High flexibility with dedicated tele-health equipment provided.',
      'Continuing medical education credits and clinical research publishing support.',
    ],
  },
  {
    id: 'car-4',
    slug: 'b2b-institutional-pharma-manager',
    title: 'B2B Institutional & Hospital Sales Manager',
    department: 'Sales & Distribution',
    location: 'New Delhi / Chandigarh (Hybrid with travel)',
    type: 'Full-time',
    experience: '4 - 8 Years',
    description: 'Drive B2B partnerships with Ayurvedic hospitals, Panchakarma resorts, wellness chains, and licensed state distribution networks across North India.',
    responsibilities: [
      'Establish supply partnerships with private and government Ayurvedic medical colleges.',
      'Manage regional distributor networks and ensure timely fulfillment of hospital orders.',
      'Represent AARV Pharmaceutical at national AYUSH expos, seminars, and medical conferences.',
    ],
    requirements: [
      'Bachelor’s degree (B.Sc, B.Pharm, or BAMS preferred) + MBA in Sales/Marketing.',
      'Proven track record in pharmaceutical or herbal healthcare institutional distribution.',
      'Excellent relationship management, negotiation, and pipeline tracking skills.',
    ],
    benefits: [
      'Lucrative incentive structure tied to regional revenue milestones.',
      'Official travel allowances, company vehicle allowance, and executive medical cover.',
    ],
  },
];
