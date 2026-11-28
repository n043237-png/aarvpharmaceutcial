'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  ShoppingBag,
  CheckCircle2,
  Stethoscope,
  Flame,
  HeartPulse,
  Activity,
  Droplets,
  Wind,
  Layers,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { CLIENT_PRODUCTS } from '@/lib/mockClientData';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

interface QuizCategory {
  id: string;
  name: string;
  code: string;
  dosha: string;
  description: string;
  icon: React.ReactNode;
  symptoms: { label: string; recommendedSlug: string; durationNote: string }[];
}

const QUIZ_CATEGORIES: QuizCategory[] = [
  {
    id: 'joint-pain',
    name: 'Joint & Pain Care',
    code: 'Joint/Pain',
    dosha: 'Vata Aggravation',
    description: 'Relief for chronic joint inflammation, sciatica, muscular rigidity, and neuromuscular stiffness.',
    icon: <Flame className="w-5 h-5 text-amber-400" />,
    symptoms: [
      {
        label: 'Paralytic muscle stiffness / Sciatic nerve pain',
        recommendedSlug: 'aarv-paralytic-go-oil',
        durationNote: 'Medicated Mahamash & Vishgarbha classical taila for external cellular penetration',
      },
      {
        label: 'Chronic joint pain, arthritis & bone degeneration',
        recommendedSlug: 'aarv-trayedashang-guggulu',
        durationNote: 'Classical Asthi-Majja Dhatu strengthener with 13 potent botanicals',
      },
      {
        label: 'Severe neuromuscular spasms & general Vata pain',
        recommendedSlug: 'aarv-mahayograj-guggulu',
        durationNote: 'Deep-acting Shastriya anti-inflammatory formulation',
      },
      {
        label: 'Uric acid crystallization & backache',
        recommendedSlug: 'aarv-lauric',
        durationNote: 'Targeted botanical compound promoting metabolic filtration',
      },
    ],
  },
  {
    id: 'blood-skin',
    name: 'Blood & Skin Care',
    code: 'Blood/Skin',
    dosha: 'Pitta & Rakta Dhatu',
    description: 'Detoxifying botanical formulations for stubborn skin eruptions, eczema, pigmentation, and hair vitality.',
    icon: <HeartPulse className="w-5 h-5 text-rose-400" />,
    symptoms: [
      {
        label: 'Chronic blood impurities, acne, boils & eczema',
        recommendedSlug: 'aarv-shodhak-mantra-kwath',
        durationNote: '17-herb classical decoction for systematic lymphatic cleansing',
      },
      {
        label: 'Hair fall, dandruff & premature follicular graying',
        recommendedSlug: 'aarv-ayurvayur-hair-oil',
        durationNote: 'Cold-pressed Kshirpak Taila enriched with Bhringraj & Amla',
      },
      {
        label: 'Skin allergies, inflammatory rashes & blood heat',
        recommendedSlug: 'aarv-shuddha-neem-tablet',
        durationNote: 'Standardized Azadirachta indica extract with high nimbin actives',
      },
      {
        label: 'Deep scalp nourishment & mental calmness',
        recommendedSlug: 'aarv-bhringraj-tel',
        durationNote: 'Classical Keshya Rasayana nourishing hair roots and optic nerves',
      },
    ],
  },
  {
    id: 'liver-metabolic',
    name: 'Liver & Metabolic Wellness',
    code: 'Liver',
    dosha: 'Pitta & Ranjaka Agni',
    description: 'Classical Hepato-protective herbs and glycemic modulators restoring liver function and glucose metabolism.',
    icon: <Activity className="w-5 h-5 text-emerald-400" />,
    symptoms: [
      {
        label: 'Sluggish liver, elevated enzymes & toxin buildup',
        recommendedSlug: 'aarv-arogyavardhini-vati',
        durationNote: 'Classical Yakrit-Pliha stimulant with Katuki & Shuddha Shilajit',
      },
      {
        label: 'High blood sugar (Madhumeha) & carbohydrate cravings',
        recommendedSlug: 'aarv-diabetic-go-powder',
        durationNote: 'Synergistic Vijaysar, Jamun, Karela & Gudmar compound',
      },
      {
        label: 'Digestive sluggishness, fatty liver & metabolic stagnation',
        recommendedSlug: 'aarv-karela-jamun-neem-kwath',
        durationNote: 'Purified bitter-tonic liquid decoction optimizing pancreatic enzymes',
      },
      {
        label: 'Low immunity, recurrent fever & metabolic toxicity',
        recommendedSlug: 'aarv-giloy-ghan-vati',
        durationNote: 'High-concentration Tinospora cordifolia aqueous extract',
      },
    ],
  },
  {
    id: 'vitality-stamina',
    name: 'Vitality, Stamina & Rasayana',
    code: 'Vitality',
    dosha: 'Shukra Dhatu & Ojas',
    description: 'Rejuvenating classical Rasayanas nourishing cellular energy, vigor, and nervous endurance.',
    icon: <Sparkles className="w-5 h-5 text-gold-400" />,
    symptoms: [
      {
        label: 'Chronic physical fatigue, muscle weakness & low weight',
        recommendedSlug: 'aarv-brawny',
        durationNote: 'Handmade Rasayana enriched with Ashwagandha, Musli & Shilajit',
      },
      {
        label: 'Loss of vigor, stamina & reproductive endurance',
        recommendedSlug: 'aarv-ashwagandha-musli-shatavari',
        durationNote: 'Tri-herb adaptogen nourishing Ojas and endocrine balance',
      },
      {
        label: 'Cellular aging, mental stress & low energy levels',
        recommendedSlug: 'aarv-pure-shilajit-resin',
        durationNote: 'Grade-A Himalayan asphaltum with 75%+ fulvic acid content',
      },
      {
        label: 'Muscle wasting & need for natural athletic stamina',
        recommendedSlug: 'aarv-safed-musli-powder',
        durationNote: 'Chlorophytum borivilianum root powder boosting anabolic vitality',
      },
    ],
  },
  {
    id: 'digestion-acidity',
    name: 'Digestion, Acidity & Gut',
    code: 'Digestion',
    dosha: 'Samana Vata & Pachaka Pitta',
    description: 'Time-tested Bhasmas, Churnas, and carminatives for chronic acidity, constipation, and gastrointestinal flora.',
    icon: <Layers className="w-5 h-5 text-yellow-400" />,
    symptoms: [
      {
        label: 'Chronic hyperacidity, burning chest & GERD',
        recommendedSlug: 'aarv-avipattikar-churna',
        durationNote: 'Standardized classical formulation neutralizing excessive Pitta',
      },
      {
        label: 'Severe abdominal gas, colic pain & loss of appetite',
        recommendedSlug: 'aarv-shankha-bhasma',
        durationNote: 'Calcined marine conch shell calming abdominal spasms',
      },
      {
        label: 'Irregular bowel movements & colon sluggishness',
        recommendedSlug: 'aarv-triphala-churna',
        durationNote: 'Equal-part Haritaki, Bibhitaki & Amalaki for gentle bowel motility',
      },
      {
        label: 'Hemorrhoidal pain, bleeding piles & anal fissure burning',
        recommendedSlug: 'aarv-pileflix',
        durationNote: 'Anti-inflammatory astringent herbs shrinking swollen veins',
      },
    ],
  },
  {
    id: 'respiratory-immunity',
    name: 'Respiratory & Bhasmas',
    code: 'Respiratory',
    dosha: 'Kapha & Pranavaha Srotas',
    description: 'Classical mineral Bhasmas and broncho-dilating botanicals clearing airway congestion and cough.',
    icon: <Wind className="w-5 h-5 text-cyan-400" />,
    symptoms: [
      {
        label: 'Chronic bronchial cough, wheezing & airway weakness',
        recommendedSlug: 'aarv-tulsi-tablet',
        durationNote: 'Purified Ocimum sanctum extract strengthening respiratory immunity',
      },
      {
        label: 'Dry throat irritation, vocal strain & mucosal inflammation',
        recommendedSlug: 'aarv-mulethi-powder',
        durationNote: 'Standardized Glycyrrhiza glabra soothing bronchial mucosa',
      },
      {
        label: 'Chronic respiratory exhaustion & post-infection weakness',
        recommendedSlug: 'aarv-abhrak-bhasma-sahasraputi',
        durationNote: 'Sahasraputi calcined mica Bhasma known as a supreme Rasayana for lungs',
      },
      {
        label: 'Recurrent seasonal colds & headache with mild fever',
        recommendedSlug: 'aarv-godanti-bhasma',
        durationNote: 'Natural calcium compound balancing Pitta-Kapha febrile disorders',
      },
    ],
  },
  {
    id: 'renal-urinary',
    name: 'Renal & Urinary Wellness',
    code: 'Renal',
    dosha: 'Apana Vata & Mutravaha',
    description: 'Authentic stone-dissolving herbs and diuretics ensuring smooth micturition and kidney filtration.',
    icon: <Droplets className="w-5 h-5 text-blue-400" />,
    symptoms: [
      {
        label: 'Kidney calculi (Ashmari), flank colic & urinary crystals',
        recommendedSlug: 'aarv-ayur-stone',
        durationNote: 'Pashanbhed, Varun & Kulattha formula promoting calculus disintegration',
      },
      {
        label: 'Burning micturition, recurrent UTI & albuminuria',
        recommendedSlug: 'aarv-chandraprabha-vati',
        durationNote: '37-ingredient classical diuretic rejuvenating urinary mucosa',
      },
      {
        label: 'Elevated uric acid crystals & painful big toe joint',
        recommendedSlug: 'aarv-lauric',
        durationNote: 'Purified Guduchi and Guggulu balancing serum metabolic load',
      },
      {
        label: 'Fluid retention, puffy feet & sluggish kidney clearance',
        recommendedSlug: 'aarv-gokshura-tablet',
        durationNote: 'Tribulus terrestris extract supporting renal microcirculation',
      },
    ],
  },
];

export const FormulationQuiz: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [selectedSymptom, setSelectedSymptom] = useState<typeof QUIZ_CATEGORIES[0]['symptoms'][0] | null>(null);
  const [matchedProduct, setMatchedProduct] = useState<any | null>(null);
  const { addItem, openCart } = useCartStore();

  const handleSelectCategory = (cat: QuizCategory) => {
    setSelectedCategory(cat);
    setSelectedSymptom(null);
    setMatchedProduct(null);
  };

  const handleSelectSymptom = (sym: typeof QUIZ_CATEGORIES[0]['symptoms'][0]) => {
    setSelectedSymptom(sym);
    // Find the product in master catalog
    const found = CLIENT_PRODUCTS.find((p) => p.slug === sym.recommendedSlug) || CLIENT_PRODUCTS[0];
    setMatchedProduct(found);
  };

  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedSymptom(null);
    setMatchedProduct(null);
  };

  const handleAddMatchedToCart = () => {
    if (matchedProduct) {
      addItem(matchedProduct, 1);
      openCart();
    }
  };

  return (
    <section id="quiz" className="py-20 bg-brand-950 text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-800/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-900 border border-gold-500/30 text-gold-400 text-xs font-bold tracking-wider uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Ayurvedic Diagnostic Tool</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Find Your Authentic <span className="text-gold-400 italic">Formulation</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-200/90 leading-relaxed">
            Select your therapeutic concern matching our official pharmacopeial dossier to discover the exact classical herbs, botanical names, and prescribed dosage.
          </p>
        </div>

        {/* Step Progression Indicators */}
        <div className="max-w-2xl mx-auto flex items-center justify-between mb-10 px-4">
          <div className={`flex items-center gap-2 text-xs font-bold ${!selectedCategory ? 'text-gold-400' : 'text-brand-300'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${!selectedCategory ? 'bg-gold-500 text-brand-950' : 'bg-brand-800 text-white'}`}>
              1
            </span>
            <span>Therapeutic Area</span>
          </div>

          <div className="h-0.5 w-12 sm:w-20 bg-brand-800" />

          <div className={`flex items-center gap-2 text-xs font-bold ${selectedCategory && !selectedSymptom ? 'text-gold-400' : 'text-brand-300'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${selectedCategory && !selectedSymptom ? 'bg-gold-500 text-brand-950' : 'bg-brand-800 text-white'}`}>
              2
            </span>
            <span>Clinical Symptom</span>
          </div>

          <div className="h-0.5 w-12 sm:w-20 bg-brand-800" />

          <div className={`flex items-center gap-2 text-xs font-bold ${matchedProduct ? 'text-gold-400' : 'text-brand-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${matchedProduct ? 'bg-gold-500 text-brand-950' : 'bg-brand-800 text-white'}`}>
              3
            </span>
            <span>Prescription Card</span>
          </div>
        </div>

        {/* STEP 1: Select Category */}
        {!selectedCategory && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in duration-300">
            {QUIZ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat)}
                className="group p-6 rounded-3xl bg-brand-900/60 hover:bg-brand-900 border border-brand-800 hover:border-gold-500/60 text-left transition-all duration-300 hover:shadow-glow flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-950 border border-brand-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full bg-brand-950/80 text-gold-400 border border-gold-500/20">
                      {cat.code}
                    </span>
                    <span className="text-[10px] text-brand-300 font-medium">
                      {cat.dosha}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-300 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs text-brand-200/80 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-bold text-gold-400 pt-3 border-t border-brand-800/80">
                  <span>Explore Remedies</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* STEP 2: Select Symptom within Category */}
        {selectedCategory && !selectedSymptom && (
          <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-brand-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-900 border border-brand-800 flex items-center justify-center">
                  {selectedCategory.icon}
                </div>
                <div>
                  <span className="text-xs text-gold-400 font-mono uppercase tracking-wider">
                    Therapeutic Dossier Category
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {selectedCategory.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs text-brand-300 hover:text-white px-3 py-1.5 rounded-full bg-brand-900 border border-brand-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Change Category</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-brand-200">
              Which symptom best describes your current bodily state?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedCategory.symptoms.map((sym, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectSymptom(sym)}
                  className="group p-5 rounded-3xl bg-brand-900/60 hover:bg-brand-900 border border-brand-800 hover:border-gold-500/70 text-left transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-gold-400 mb-1 block">
                      Condition {idx + 1}
                    </span>
                    <h4 className="font-serif text-base font-bold text-white group-hover:text-gold-300 transition-colors">
                      {sym.label}
                    </h4>
                    <p className="mt-2 text-xs text-brand-200/70 leading-relaxed">
                      {sym.durationNote}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-gold-400">
                    <span>View Prescribed Formulation</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Prescribed Formulation Card */}
        {selectedCategory && selectedSymptom && matchedProduct && (
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-900 to-brand-950 border border-gold-500/40 rounded-4xl p-6 sm:p-10 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Top Bar with Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-brand-800/80">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 border border-gold-500/40 text-xs font-bold uppercase tracking-wider">
                  Prescribed Clinical Match
                </span>
                <span className="text-xs text-brand-300 font-medium">
                  {selectedCategory.code} • {selectedCategory.dosha}
                </span>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-300 hover:text-white px-3 py-1.5 rounded-full bg-brand-950 border border-brand-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Over</span>
              </button>
            </div>

            {/* Product Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 items-center">
              {/* Product Badge Visual */}
              <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-3xl bg-brand-950 border border-brand-800 text-center relative">
                <div className="w-36 h-36 rounded-2xl bg-gradient-to-tr from-brand-900 via-brand-850 to-brand-950 border border-gold-500/30 flex flex-col items-center justify-center p-3 shadow-glow">
                  <span className="font-serif font-black text-3xl text-gold-400">AARV</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-white mt-1 text-center line-clamp-1">
                    {matchedProduct.name.replace('AARV ', '')}
                  </span>
                  <span className="text-[10px] text-brand-300 font-mono mt-1">
                    {matchedProduct.sku}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Genuine Ayurvedic Pharmacopeia</span>
                </div>

                <div className="mt-2 text-[11px] text-brand-300">
                  {matchedProduct.specifications?.netQuantity || 'Standard Pack'} • {matchedProduct.specifications?.dosageForm || 'Classical Preparation'}
                </div>
              </div>

              {/* Product Information & Dosage */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-black text-white">
                    {matchedProduct.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-brand-200/90 leading-relaxed">
                    {matchedProduct.brief}
                  </p>
                </div>

                {/* Botanical Ingredients Matrix */}
                {matchedProduct.keyIngredients && matchedProduct.keyIngredients.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-gold-400 uppercase tracking-wider block">
                      Active Botanical Actives (From PDF Dossier):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {matchedProduct.keyIngredients.map((ing: any) => (
                        <span
                          key={ing.name}
                          className="text-xs px-2.5 py-1 rounded-xl bg-brand-950 text-white border border-brand-800 font-medium"
                        >
                          <strong>{ing.name}</strong> <span className="italic text-gold-300 font-serif">({ing.botanical})</span>
                          {ing.percentage && (
                            <span className="text-[10px] text-brand-300 ml-1 font-mono">
                              • {ing.percentage}
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Dosage Protocol */}
                {matchedProduct.dosage && (
                  <div className="p-3.5 rounded-2xl bg-brand-950/80 border border-brand-800 text-xs text-brand-200 space-y-1">
                    <div className="flex items-center gap-2 font-bold text-gold-400">
                      <CheckCircle2 className="w-4 h-4 text-gold-400" />
                      <span>Recommended Administration Protocol:</span>
                    </div>
                    <p className="text-white pl-6">{matchedProduct.dosage}</p>
                    {matchedProduct.howToUse && (
                      <p className="text-[11px] text-brand-300 pl-6 italic">
                        Carrier (Anupana): {matchedProduct.howToUse}
                      </p>
                    )}
                  </div>
                )}

                {/* Price & Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <div className="mr-2">
                    <div className="text-2xl font-black text-white">
                      {formatPrice(matchedProduct.price)}
                    </div>
                    {matchedProduct.compareAtPrice && (
                      <span className="text-xs text-brand-400 line-through">
                        {formatPrice(matchedProduct.compareAtPrice)}
                      </span>
                    )}
                  </div>

                  <Button
                    variant="gold"
                    size="md"
                    onClick={handleAddMatchedToCart}
                    className="text-xs font-bold shadow-glow"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag • {formatPrice(matchedProduct.price)}</span>
                  </Button>

                  <Link href={`/product/${matchedProduct.slug}`}>
                    <Button variant="outline" size="md" className="text-xs font-semibold border-brand-700 text-white hover:bg-brand-900">
                      <span>Full Monograph</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Button>
                  </Link>

                  <a
                    href={`https://wa.me/919876543210?text=Hello%20AARV%20Doctor,%20I%20completed%20the%20Diagnostic%20Quiz%20and%20got%20matched%20with%20${encodeURIComponent(matchedProduct.name)}.%20Please%20guide%20my%20dosage.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 p-2 font-semibold"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>Doctor Consult</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
