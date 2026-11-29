const FERTILIZER_DATA = [
  // Wheat
  { crop: "Wheat", soil: "Clay", season: "Winter", fertilizer: "Urea + DAP + MOP (120:60:40 NPK kg/ha)", seed: "HD-2967 / PBW-343 / DBW-187", dose: "120 kg N, 60 kg P, 40 kg K per hectare", timing: "DAP & MOP at sowing; Urea in 3 splits (basal+tillering+PI)", notes: "Apply 1st irrigation within 20 days of sowing. Zinc deficiency common — apply ZnSO4 25kg/ha." },
  { crop: "Wheat", soil: "Sandy", season: "Winter", fertilizer: "Urea + SSP + MOP (100:50:40 NPK kg/ha)", seed: "WH-542 / Raj-4120", dose: "100 kg N, 50 kg P, 40 kg K per hectare", timing: "SSP & MOP at sowing; Urea in 3 splits", notes: "Sandy soils need extra potash. Use split urea doses to prevent leaching." },
  { crop: "Wheat", soil: "Loamy", season: "Winter", fertilizer: "Urea + DAP (120:60:30 NPK kg/ha)", seed: "HD-3086 / GW-496 / K-307", dose: "120 kg N, 60 kg P, 30 kg K per hectare", timing: "Half N + full P + full K at sowing; remaining N at CRI & booting", notes: "Loamy soils are ideal. Apply FYM 10t/ha for best results." },

  // Rice
  { crop: "Rice", soil: "Clay", season: "Monsoon", fertilizer: "Urea + DAP + MOP (100:50:50 NPK kg/ha)", seed: "Swarna / MTU-7029 / JKRH-401 Hybrid", dose: "100 kg N, 50 kg P, 50 kg K per hectare", timing: "DAP+MOP at transplanting; Urea in 3 splits (basal, tillering, panicle)", notes: "Maintain 5cm water level. Zinc sulphate 25kg/ha prevents khaira disease." },
  { crop: "Rice", soil: "Loamy", season: "Monsoon", fertilizer: "Urea + SSP + MOP (120:60:40 NPK kg/ha)", seed: "Pusa Basmati-1121 / BPT-5204", dose: "120 kg N, 60 kg P, 40 kg K per hectare", timing: "SSP & MOP at puddling; Urea in splits at tillering and panicle init", notes: "Basmati varieties need less N (80 kg). Over-fertilization reduces aroma." },

  // Cotton
  { crop: "Cotton", soil: "Clay", season: "Monsoon", fertilizer: "Urea + DAP + MOP + Boron (180:80:80 + B)", seed: "RCH-2 Bt Cotton / NHH-44 / Ankur-651", dose: "180 kg N, 80 kg P, 80 kg K per hectare", timing: "DAP+MOP at sowing; Urea in splits at squaring, boll dev; Boron foliar", notes: "Cotton is heavy feeder. Apply FYM 15t/ha. Boron spray at 50% flowering." },
  { crop: "Cotton", soil: "Sandy", season: "Monsoon", fertilizer: "Urea + SSP + SOP + FYM (150:60:60 NPK)", seed: "Suraj Cotton / LH-2108 (non-Bt for sandy)", dose: "150 kg N, 60 kg P, 60 kg K per hectare", timing: "SSP at planting; N in 4 splits to avoid leaching in sandy soil", notes: "Sandy soils — reduce N rate by 20%. Drip irrigation gives 30% higher yield." },

  // Maize
  { crop: "Maize", soil: "Sandy", season: "Monsoon", fertilizer: "Urea + DAP + MOP (150:75:50 NPK kg/ha)", seed: "DKC-9108 / Pioneer-30V92 / NK-6240", dose: "150 kg N, 75 kg P, 50 kg K per hectare", timing: "DAP+MOP at sowing; Urea in 3 splits (basal, 25DAS, 45DAS)", notes: "Sweet corn: 100-80-60 NPK. Popcorn: use 90-60-40. Zinc 25kg/ha for sandy soils." },
  { crop: "Maize", soil: "Loamy", season: "Monsoon", fertilizer: "Urea + DAP + MOP (180:80:60 NPK kg/ha)", seed: "HQPM-1 / Vivek-QPM-9 / Pusa HQPM-5", dose: "180 kg N, 80 kg P, 60 kg K per hectare", timing: "1/3 N at sowing, 1/3 at 30DAS, 1/3 at tasseling; full P,K basal", notes: "Top-dress urea at knee-height for maximum yield." },

  // Soybean
  { crop: "Soybean", soil: "Loamy", season: "Monsoon", fertilizer: "DAP + MOP + Rhizobium (20:80:40 NPK kg/ha)", seed: "JS-335 / NRC-37 / Ahilya-1", dose: "20 kg N, 80 kg P, 40 kg K per hectare", timing: "All fertilizers at sowing. No top-dress N (N-fixation handles it)", notes: "Inoculate seeds with Rhizobium + PSB before sowing. Saves 30 kg N/ha." },
  { crop: "Soybean", soil: "Clay", season: "Monsoon", fertilizer: "SSP + MOP + Rhizobium (20:60:40 NPK kg/ha)", seed: "Pusa-16 / JS-9560 / PKV Amber", dose: "20 kg N, 60 kg P, 40 kg K per hectare", timing: "SSP + MOP basal; Rhizobium seed treatment essential", notes: "Black soils high in K — reduce MOP. Watch for charcoal rot in dry spells." },

  // Mustard
  { crop: "Mustard", soil: "Sandy", season: "Winter", fertilizer: "Urea + SSP + MOP + Sulphur (80:40:40 + 40 kg S)", seed: "RH-30 / Pusa Bold / Varuna / Pusa Jagannath", dose: "80 kg N, 40 kg P, 40 kg K, 40 kg S per hectare", timing: "SSP+MOP+Sulphur at sowing; Urea in 2 splits (sowing & 30DAS)", notes: "Sulphur is critical for mustard oil content. Use Gypsum or Elemental Sulphur." },
  { crop: "Mustard", soil: "Loamy", season: "Winter", fertilizer: "Urea + DAP + MOP + Sulphur (100:50:40 + 40 kg S)", seed: "Bio-902 / Swarna Jyoti / Laxmi", dose: "100 kg N, 50 kg P, 40 kg K, 40 kg S per hectare", timing: "Half N + full P + K + S at sowing; remaining N at rosette stage", notes: "Boron 1kg/ha improves pod formation. Avoid excess N (reduces oil %)." },

  // Groundnut
  { crop: "Groundnut", soil: "Sandy", season: "Monsoon", fertilizer: "SSP + Gypsum (25:50 P + 500 kg Gypsum/ha)", seed: "TAG-24 / JL-24 / GG-20 / M-13", dose: "25 kg P, 500 kg gypsum per hectare (N from Rhizobium)", timing: "SSP at sowing; Gypsum at pegging stage (40-45 DAS)", notes: "Gypsum at pegging is ESSENTIAL for pod filling. Prevents empty pods." },
  { crop: "Groundnut", soil: "Loamy", season: "Monsoon", fertilizer: "DAP + Gypsum + Rhizobium (20:40 P + 400 kg Gypsum)", seed: "GPBD-4 / Kadiri-6 / VRI-2", dose: "20 kg N (Rhizobium), 40 kg P, 400 kg Gypsum per hectare", timing: "DAP at sowing; Gypsum at 30-35 DAS when pegs penetrate soil", notes: "Sandy loam is best. Ca from gypsum is key for quality nuts." },

  // Gram (Chickpea)
  { crop: "Gram", soil: "Clay", season: "Winter", fertilizer: "DAP + Rhizobium (20:40 NPK kg/ha)", seed: "JG-11 / GNG-1581 / JAKI-9218 / Vihar", dose: "20 kg N, 40 kg P per hectare (K from soil)", timing: "DAP at sowing; Rhizobium + PSB seed treatment", notes: "Gram is drought-tolerant. Only 1-2 irrigations needed. Avoid excess N." },
  { crop: "Gram", soil: "Sandy", season: "Winter", fertilizer: "SSP + Rhizobium + FYM (15:30 NPK kg/ha)", seed: "Phule G-5 / NBeG-47 / JAKI-9218", dose: "15 kg N, 30 kg P per hectare + FYM 5t/ha", timing: "SSP at sowing; FYM 3 weeks before sowing", notes: "Sandy soils need FYM. Zinc 25 kg/ha prevents micronutrient issues." },

  // Potato
  { crop: "Potato", soil: "Loamy", season: "Winter", fertilizer: "Urea + DAP + MOP (180:80:120 NPK kg/ha)", seed: "Kufri Pukhraj / Kufri Jyoti / Kufri Chipsona", dose: "180 kg N, 80 kg P, 120 kg K per hectare", timing: "Half N + full P + K at planting; remaining N at hilling (30DAS)", notes: "Potassium is critical — use 150 kg MOP/ha for processing varieties. FYM 20t/ha." },

  // Onion
  { crop: "Onion", soil: "Loamy", season: "Winter", fertilizer: "Urea + SSP + MOP (100:50:50 NPK + Sulphur 30 kg)", seed: "Bhima Super / Phule Samarth / N-53 / Agrifound Light Red", dose: "100 kg N, 50 kg P, 50 kg K, 30 kg S per hectare", timing: "SSP+MOP+S at planting; Urea in 3 splits (transplant, 30, 45 DAS)", notes: "Sulphur essential for pungency. Avoid excess N after bulbing stage." },

  // Bajra
  { crop: "Bajra", soil: "Sandy", season: "Monsoon", fertilizer: "Urea + SSP (60:30:0 NPK kg/ha)", seed: "HHB-67 / Pusa Composite 383 / GHB-526", dose: "60 kg N, 30 kg P per hectare", timing: "SSP at sowing; Urea in 2 splits (sowing & 30DAS)", notes: "Bajra needs minimal inputs. Zinc 15kg/ha improves grain quality. No K needed in sandy soil." },

  // Sunflower
  { crop: "Sunflower", soil: "Sandy", season: "Summer", fertilizer: "Urea + DAP + MOP + Boron (80:60:60 + B 1 kg/ha)", seed: "KBSH-44 / MSFH-19 / Sungold / BSH-1", dose: "80 kg N, 60 kg P, 60 kg K, 1 kg Boron per hectare", timing: "DAP+MOP+Boron at sowing; Urea in splits at flower bud & full bloom", notes: "Boron spray at bud stage prevents empty achenes. Bee pollination improves yield 15%." },

  // Lentil (Masoor)
  { crop: "Lentil", soil: "Clay", season: "Winter", fertilizer: "DAP + Rhizobium (15:30 NPK kg/ha)", seed: "Pant L-406 / DPL-15 / HM-1 / Noori", dose: "15 kg N, 30 kg P per hectare", timing: "DAP at sowing; Rhizobium seed treatment compulsory", notes: "No top-dress N. Rhizobium fixes own N. P application doubles yield." },

  // Jowar
  { crop: "Jowar", soil: "Loamy", season: "Monsoon", fertilizer: "Urea + SSP (80:40:0 NPK kg/ha)", seed: "CSH-16 / Parbhani Moti / PhuleYashoda / M-35-1", dose: "80 kg N, 40 kg P per hectare", timing: "SSP at sowing; Urea in 2 splits (basal & 30DAS knee-height)", notes: "K not needed in loamy soils. Great drought-resilient crop." },

  // Sesame
  { crop: "Sesame", soil: "Sandy", season: "Summer", fertilizer: "Urea + SSP + Sulphur (30:30:20 + S 20 kg/ha)", seed: "GT-10 / JT-11 / Pragati / TC-25", dose: "30 kg N, 30 kg P, 20 kg K, 20 kg S per hectare", timing: "All at sowing. No top-dressing (short crop season)", notes: "Sulphur improves oil content and yield. Thin sowing (2kg seed/ha)." },

  // Green Gram (Moong)
  { crop: "Green Gram (Moong)", soil: "Sandy", season: "Summer", fertilizer: "DAP + Rhizobium (20:40 NPK kg/ha)", seed: "Pusa Vishal / ML-818 / HUM-16 / Pant Moong-5", dose: "20 kg N, 40 kg P per hectare (Rhizobium for N)", timing: "DAP at sowing; Rhizobium seed treatment before sowing", notes: "Short duration (60-70 days). Grown as catch crop. No irrigation after pod filling." },

  // Castor
  { crop: "Castor", soil: "Loamy", season: "Monsoon", fertilizer: "Urea + SSP + MOP (60:30:30 NPK kg/ha)", seed: "GCH-7 / GAUCH-1 / DCH-519 / Jyoti", dose: "60 kg N, 30 kg P, 30 kg K per hectare", timing: "SSP+MOP at sowing; Urea in splits at 30 and 60 DAS", notes: "Gujarat is world's #1 castor producer. High oil crop. Grows on marginal land." },

  // Finger Millet (Ragi)
  { crop: "Finger Millet (Ragi)", soil: "Sandy", season: "Summer", fertilizer: "Urea + SSP (60:40 NPK kg/ha)", seed: "GPU-28 / VL-315 / Indaf-5 / Bhairav", dose: "60 kg N, 40 kg P per hectare", timing: "SSP at transplanting; Urea in 2 splits (21 & 45 DAS)", notes: "Rich in calcium — excellent food security crop. Drought tolerant. FYM 10t/ha." },
];
