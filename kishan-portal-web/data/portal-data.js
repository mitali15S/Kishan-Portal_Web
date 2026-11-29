const PEST_DATA = [
  { region: "Punjab", pest: "Pink Bollworm", crop: "Cotton", action: "Spray Cypermethrin 10EC @ 1ml/L. Use pheromone traps 5/acre. Destroy crop residues.", season: "Kharif", severity: "High", image: "🐛" },
  { region: "Punjab", pest: "Wheat Stem Fly", crop: "Wheat", action: "Spray Dimethoate 30EC @ 1ml/L at tillering. Early sowing (Nov 1–15) avoids peak pest.", season: "Rabi", severity: "Medium", image: "🦟" },
  { region: "Punjab", pest: "Rice Leaf Folder", crop: "Rice", action: "Spray Chlorpyrifos 20EC @ 2ml/L or Cartap 50SP @ 1g/L at 50% leaf folding.", season: "Kharif", severity: "High", image: "🐛" },
  { region: "Punjab", pest: "Aphids (Mustard Aphid)", crop: "Mustard", action: "Spray Dimethoate 30EC @ 750ml/ha. Apply when aphid population exceeds 10–15/plant.", season: "Rabi", severity: "High", image: "🦟" },

  { region: "Maharashtra", pest: "Helicoverpa (Bollworm)", crop: "Cotton", action: "Install pheromone traps. Spray Spinosad 45SC @ 0.5ml/L. Use HaNPV 250 LE/ha as bioagent.", season: "Kharif", severity: "Critical", image: "🐛" },
  { region: "Maharashtra", pest: "Soybean Yellow Mosaic Virus (Whitefly Vector)", crop: "Soybean", action: "Control whitefly: spray Imidacloprid 17.8SL @ 0.5ml/L. Uproot infected plants. Reflective mulch.", season: "Kharif", severity: "High", image: "🦟" },
  { region: "Maharashtra", pest: "Grape Mealybug", crop: "Grapes", action: "Spray Buprofezin 25SC @ 1.5ml/L or Spirotetramat 15OD @ 2ml/L. Prune and dispose infested shoots.", season: "Annual", severity: "High", image: "🐞" },
  { region: "Maharashtra", pest: "Thrips on Onion", crop: "Onion", action: "Spray Spinosad @ 0.5ml/L or Fipronil 5SC @ 1ml/L. Blue sticky traps 10/acre.", season: "Rabi", severity: "Medium", image: "🐜" },

  { region: "Gujarat", pest: "Spodoptera (Fall Armyworm)", crop: "Maize", action: "Apply Emamectin Benzoate 5SG @ 0.4g/L in whorl. Pheromone traps 15/acre. CABI biocontrol.", season: "Kharif", severity: "Critical", image: "🐛" },
  { region: "Gujarat", pest: "Whitefly on Cotton", crop: "Cotton", action: "Avoid excess N. Spray Triazophos 40EC @ 2ml/L. Yellow sticky traps. Neem oil 5ml/L.", season: "Kharif", severity: "High", image: "🦟" },
  { region: "Gujarat", pest: "Locust (Desert Locust)", crop: "All Crops", action: "Alert state agriculture dept immediately. Use Malathion 96% ULV aerial spray. NLCC guidelines.", season: "Summer", severity: "Critical", image: "🦗" },
  { region: "Gujarat", pest: "Castor Semilooper", crop: "Castor", action: "Spray Quinalphos 25EC @ 2ml/L. Collect and destroy egg masses. Light traps in evening.", season: "Kharif", severity: "Medium", image: "🐛" },

  { region: "Karnataka", pest: "Rice Brown Planthopper", crop: "Rice", action: "Avoid excess N. Spray Buprofezin 25SC @ 1ml/L or Thiamethoxam 25WG @ 0.5g/L at base of plant.", season: "Kharif", severity: "High", image: "🦟" },
  { region: "Karnataka", pest: "Red Spider Mite on Cotton", crop: "Cotton", action: "Spray Dicofol 18.5EC @ 2ml/L or Abamectin 1.8EC @ 0.5ml/L. Increase relative humidity.", season: "Kharif", severity: "Medium", image: "🕷️" },
  { region: "Karnataka", pest: "Diamondback Moth on Cabbage", crop: "Cabbage", action: "Spray Spinosad 45SC @ 0.5ml/L or Bt kurstaki 2g/L. Yellow traps 10/acre.", season: "Annual", severity: "Medium", image: "🦋" },
  { region: "Karnataka", pest: "Aphids on Sunflower", crop: "Sunflower", action: "Spray Dimethoate 30EC @ 1ml/L. Encourage aphid parasitoids by reducing broad-spectrum sprays.", season: "Kharif", severity: "Medium", image: "🦟" },

  { region: "Tamil Nadu", pest: "Stem Borer (Yellow Rice)", crop: "Rice", action: "Apply Carbofuran 3G @ 15kg/ha at 15 & 40 DAS. Spray Chlorantraniliprole 18.5SC @ 0.3ml/L.", season: "Kharif", severity: "High", image: "🐛" },
  { region: "Tamil Nadu", pest: "Leafhopper on Rice", crop: "Rice", action: "Spray Imidacloprid 17.8SL @ 0.3ml/L at base. Use resistant varieties. Avoid pyrethroid overuse.", season: "Kharif", severity: "High", image: "🦟" },
  { region: "Tamil Nadu", pest: "Thrips on Groundnut", crop: "Groundnut", action: "Spray Dimethoate 30EC @ 1ml/L or Spinosad @ 0.5ml/L. Blue sticky traps.", season: "Kharif", severity: "Medium", image: "🐜" },

  { region: "Andhra Pradesh", pest: "Rice Gall Midge", crop: "Rice", action: "Apply Phorate 10G @ 10kg/ha at transplanting. Use resistant varieties (Phalguna, Jaya). Drain fields.", season: "Kharif", severity: "High", image: "🦟" },
  { region: "Andhra Pradesh", pest: "Cotton Jassid (Leafhopper)", crop: "Cotton", action: "Spray Dimethoate 30EC @ 1ml/L. Yellow sticky traps 10/acre. Dust Methyl Parathion 2% if severe.", season: "Kharif", severity: "Medium", image: "🦟" },
  { region: "Andhra Pradesh", pest: "Blister Beetle on Groundnut", crop: "Groundnut", action: "Hand-pick beetles in morning. Dust Malathion 5% at @ 25kg/ha. Destroy egg clusters.", season: "Kharif", severity: "Low", image: "🐞" },

  { region: "Haryana", pest: "Termites on Wheat", crop: "Wheat", action: "Seed treatment with Chlorpyrifos 20EC @ 5ml/kg. Soil application Phorate 10G @ 10kg/ha at sowing.", season: "Rabi", severity: "High", image: "🐜" },
  { region: "Haryana", pest: "Aphids on Wheat", crop: "Wheat", action: "Spray Dimethoate 30EC @ 1L/ha when infestation exceeds 5–10 aphids/tiller. One spray usually sufficient.", season: "Rabi", severity: "Medium", image: "🦟" },
  { region: "Haryana", pest: "Shoot Fly on Bajra", crop: "Bajra", action: "Seed treatment with Imidacloprid 48FS @ 2ml/kg. Early sowing helps escape peak shoot fly season.", season: "Kharif", severity: "Medium", image: "🦟" },

  { region: "Uttar Pradesh", pest: "Aphids on Mustard", crop: "Mustard", action: "Spray Dimethoate 30EC @ 750ml/ha. Economic threshold: 15–20 aphids/plant. One spray at onset.", season: "Rabi", severity: "High", image: "🦟" },
  { region: "Uttar Pradesh", pest: "Potato Late Blight", crop: "Potato", action: "Spray Mancozeb 75WP @ 2g/L every 7–10 days. Use certified seed. Destroy volunteer plants.", season: "Rabi", severity: "Critical", image: "🍄" },
  { region: "Uttar Pradesh", pest: "Rice Hispa (Leaf Miner)", crop: "Rice", action: "Clip shoot tips with larvae. Spray Chlorpyrifos 20EC @ 1.5ml/L when infestation > 2 adults/tiller.", season: "Kharif", severity: "Medium", image: "🐛" },

  { region: "West Bengal", pest: "Rice Brown Planthopper (BPH)", crop: "Rice", action: "Do not over-apply N. Spray Buprofezin 25SC @ 1ml/L. Drain field for 7 days to kill nymphs.", season: "Kharif", severity: "Critical", image: "🦟" },
  { region: "West Bengal", pest: "Jute Stem Weevil", crop: "Jute", action: "Spray Carbaryl 50WP @ 2g/L at base of stem in July-August. Destroy infected plants.", season: "Kharif", severity: "High", image: "🐛" },

  { region: "Bihar", pest: "Yellow Stem Borer in Rice", crop: "Rice", action: "Apply Carbofuran 3G @ 20kg/ha at seedling stage. Spray Chlorantraniliprole 0.3ml/L at tillering.", season: "Kharif", severity: "High", image: "🐛" },
  { region: "Bihar", pest: "Aphids on Lentil", crop: "Lentil", action: "Spray Dimethoate 30EC @ 1ml/L when 10+ aphids/plant. One targeted spray usually controls.", season: "Rabi", severity: "Medium", image: "🦟" },

  { region: "Rajasthan", pest: "Desert Locust", crop: "All Crops", action: "Spray Malathion 96% ULV @1.3L/ha by tractor-mounted sprayer. Report swarms to 1551 helpline.", season: "Summer", severity: "Critical", image: "🦗" },
  { region: "Rajasthan", pest: "Blister Beetles on Mustard", crop: "Mustard", action: "Collect beetles in early morning in jars. Dust Malathion 5% @ 25kg/ha.", season: "Rabi", severity: "Low", image: "🐞" },
  { region: "Rajasthan", pest: "Aphids on Cumin", crop: "Cumin", action: "Spray Dimethoate 30EC @ 1ml/L when 25+ aphids/plant. Avoid overhead irrigation (promotes fungus).", season: "Rabi", severity: "High", image: "🦟" },

  { region: "Madhya Pradesh", pest: "Pod Borer on Gram", crop: "Gram", action: "Install pheromone traps 5/acre. Spray HaNPV 250 LE/ha. If severe: Spinosad 0.5ml/L.", season: "Rabi", severity: "High", image: "🐛" },
  { region: "Madhya Pradesh", pest: "Girdle Beetle on Soybean", crop: "Soybean", action: "No effective spray. Collect and destroy pods with eggs. Early sowing reduces damage.", season: "Kharif", severity: "High", image: "🐞" },
  { region: "Madhya Pradesh", pest: "White Grubs on Wheat", crop: "Wheat", action: "Soil treatment with Chlorpyrifos 20EC @ 2.5L/ha at sowing. Seed treatment with Imidacloprid.", season: "Rabi", severity: "High", image: "🐛" },

  { region: "Odisha", pest: "Rice Hispa", crop: "Rice", action: "Spray Carbaryl 50WP @ 2g/L when > 2 adults/tiller. Clip leaf tips to destroy larvae.", season: "Kharif", severity: "Medium", image: "🐛" },
  { region: "Odisha", pest: "Stem Borer in Maize", crop: "Maize", action: "Apply Carbofuran 3G in whorl @ 10kg/ha at 15 DAS. Pheromone traps 15/acre.", season: "Kharif", severity: "High", image: "🐛" },

  { region: "Kerala", pest: "Coconut Rhinoceros Beetle", crop: "Coconut", action: "Hook out grubs from crown. Apply Oryctes virus biopesticide. Destroy rotting wood (breeding sites).", season: "Annual", severity: "High", image: "🪲" },
  { region: "Kerala", pest: "Rice Leaffolder", crop: "Rice", action: "Spray Cartap Hydrochloride 50SP @ 1g/L or Chlorpyrifos 20EC @ 2ml/L at 50% folding.", season: "Kharif", severity: "High", image: "🐛" },

  { region: "Assam", pest: "Rice Gall Midge", crop: "Rice", action: "Use resistant varieties (Muktashri, Phalguna). Apply Carbofuran 3G at transplanting.", season: "Kharif", severity: "High", image: "🦟" },
  { region: "Assam", pest: "Tea Mosquito Bug", crop: "Tea", action: "Spray Dimethoate 30EC @ 1.5ml/L. Prune affected tips. Avoid excess shade.", season: "Annual", severity: "High", image: "🦟" },

  { region: "Telangana", pest: "Red Hairy Caterpillar", crop: "Cotton", action: "Light traps. Spray Quinalphos 25EC @ 2ml/L at first instar. Destroy egg masses on leaves.", season: "Kharif", severity: "High", image: "🐛" },
  { region: "Telangana", pest: "Spodoptera on Maize (FAW)", crop: "Maize", action: "Emamectin Benzoate 5SG @ 0.4g/L in whorl. Pheromone traps 15/acre minimum.", season: "Kharif", severity: "Critical", image: "🐛" },
];

const MARKET_PRICES = {
  "Punjab": { "Wheat": 2275, "Rice (Basmati)": 3800, "Mustard": 5450, "Maize": 1860, "Barley": 1850, "Cotton": 6600, "Gram": 5300, "Sunflower": 6400 },
  "Maharashtra": { "Soybean": 4320, "Cotton": 6700, "Onion": 2200, "Tomato": 1800, "Wheat": 2300, "Rice": 2200, "Groundnut": 5900, "Gram": 5400 },
  "Gujarat": { "Groundnut": 5900, "Cotton": 6600, "Castor": 6350, "Wheat": 2275, "Sesame": 15000, "Cumin": 24000, "Coriander": 6500, "Soybean": 4200 },
  "Karnataka": { "Rice": 2200, "Sunflower": 6500, "Cotton": 6700, "Maize": 1900, "Ragi": 3600, "Groundnut": 5800, "Soybean": 4300, "Gram": 5300 },
  "Tamil Nadu": { "Rice": 2250, "Groundnut": 5750, "Maize": 1950, "Ragi": 3550, "Sugarcane": 320, "Banana": 2200, "Cotton": 6500, "Turmeric": 15000 },
  "Andhra Pradesh": { "Rice": 2200, "Groundnut": 5800, "Cotton": 6650, "Maize": 1900, "Chillies": 15000, "Tobacco": 20000, "Lemon": 4000, "Papaya": 1800 },
  "Haryana": { "Wheat": 2275, "Rice": 2183, "Mustard": 5450, "Barley": 1850, "Bajra": 2500, "Sunflower": 6400, "Potato": 1800, "Gram": 5300 },
  "Uttar Pradesh": { "Wheat": 2275, "Rice": 2183, "Potato": 1750, "Sugarcane": 350, "Mustard": 5450, "Lentil": 7000, "Gram": 5440, "Maize": 1850 },
  "West Bengal": { "Rice": 2200, "Potato": 1700, "Jute": 4500, "Mustard": 5300, "Wheat": 2200, "Lentil": 6900, "Onion": 2000, "Tomato": 1500 },
  "Bihar": { "Wheat": 2275, "Rice": 2183, "Lentil": 7000, "Mustard": 5450, "Maize": 1850, "Potato": 1750, "Onion": 1900, "Gram": 5300 },
  "Rajasthan": { "Mustard": 5450, "Bajra": 2500, "Wheat": 2275, "Cumin": 25000, "Coriander": 6500, "Gram": 5440, "Jowar": 2900, "Sesame": 14000 },
  "Madhya Pradesh": { "Wheat": 2275, "Soybean": 4300, "Gram": 5440, "Maize": 1850, "Cotton": 6500, "Groundnut": 5700, "Lentil": 6800, "Rice": 2183 },
  "Odisha": { "Rice": 2183, "Maize": 1850, "Mustard": 5300, "Cotton": 6400, "Groundnut": 5700, "Lentil": 6800, "Jute": 4400, "Gram": 5200 },
  "Kerala": { "Rice": 2300, "Rubber": 18000, "Coconut": 3200, "Pepper": 45000, "Cardamom": 100000, "Tea": 20000, "Coffee": 25000, "Banana": 2500 },
  "Delhi": { "Wheat": 2300, "Vegetables (avg)": 3000, "Mustard": 5500, "Maize": 1900, "Onion": 2500, "Tomato": 2200, "Potato": 1900, "Gram": 5500 },
  "Assam": { "Rice": 2200, "Tea": 18000, "Jute": 4500, "Mustard": 5200, "Maize": 1800, "Potato": 1700, "Ginger": 8000, "Turmeric": 12000 },
  "Himachal Pradesh": { "Apple": 80000, "Wheat": 2275, "Maize": 1850, "Potato": 2000, "Tomato": 2000, "Peas": 5000, "Mushroom": 10000, "Barley": 1900 },
  "Uttarakhand": { "Wheat": 2275, "Rice": 2183, "Ragi": 3500, "Maize": 1850, "Potato": 1800, "Lentil": 6800, "Mustard": 5300, "Basmati Rice": 4000 },
  "Jharkhand": { "Rice": 2183, "Maize": 1850, "Wheat": 2200, "Potato": 1700, "Mustard": 5200, "Gram": 5200, "Lentil": 6700, "Tomato": 1500 },
  "Chhattisgarh": { "Rice": 2183, "Maize": 1850, "Wheat": 2200, "Soybean": 4200, "Groundnut": 5600, "Gram": 5200, "Mustard": 5200, "Lentil": 6700 },
  "Goa": { "Rice": 2300, "Cashew": 120000, "Coconut": 3400, "Mango": 8000, "Pineapple": 2000, "Banana": 2500, "Jackfruit": 1500, "Pepper": 42000 },
  "Telangana": { "Cotton": 6700, "Rice": 2200, "Maize": 1900, "Soybean": 4300, "Chillies": 14000, "Turmeric": 13000, "Groundnut": 5800, "Gram": 5300 },
  "Arunachal Pradesh": { "Rice": 2300, "Maize": 1900, "Ginger": 8000, "Orange": 6000, "Apple": 60000, "Cardamom": 90000, "Potato": 2000, "Mustard": 5300 },
  "Manipur": { "Rice": 2300, "Maize": 1900, "Ginger": 7500, "Mustard": 5200, "Pineapple": 2500, "Orange": 5500, "Potato": 1900, "Tomato": 1800 },
  "Meghalaya": { "Rice": 2300, "Maize": 1900, "Potato": 2000, "Ginger": 8000, "Turmeric": 12000, "Pineapple": 2500, "Orange": 5500, "Mustard": 5200 },
  "Mizoram": { "Maize": 1900, "Ginger": 7000, "Rice": 2300, "Orange": 5000, "Banana": 2200, "Passion Fruit": 10000, "Potato": 2000, "Mustard": 5100 },
  "Nagaland": { "Rice": 2300, "Maize": 1900, "Ginger": 7500, "Soybean": 4200, "Potato": 2000, "Tomato": 1800, "Mustard": 5100, "Sesame": 13000 },
  "Sikkim": { "Cardamom": 100000, "Ginger": 9000, "Rice": 2400, "Maize": 2000, "Orange": 6000, "Apple": 65000, "Mustard": 5300, "Potato": 2100 },
  "Tripura": { "Rice": 2200, "Pineapple": 2500, "Rubber": 16000, "Jute": 4300, "Banana": 2000, "Mustard": 5100, "Potato": 1800, "Maize": 1850 },
};

const FARMER_SCHEMES = [
  { name: "PM-KISAN", fullName: "Pradhan Mantri Kisan Samman Nidhi", description: "Direct income support of ₹6,000/year in 3 equal installments directly to farmer bank accounts.", minIncome: 0, maxIncome: 1500000, states: null, benefit: "₹6,000/year", url: "https://pmkisan.gov.in", category: "Income Support" },
  { name: "PM Fasal Bima Yojana", fullName: "Pradhan Mantri Fasal Bima Yojana", description: "Comprehensive crop insurance covering losses due to natural calamities, pests, and diseases. Farmer pays only 1.5-5% premium.", minIncome: 0, maxIncome: 2000000, states: null, benefit: "Full crop loss coverage", url: "https://pmfby.gov.in", category: "Crop Insurance" },
  { name: "Kisan Credit Card", fullName: "Kisan Credit Card (KCC)", description: "Short-term credit facility for farmers to meet crop cultivation expenses, post-harvest expenses, and maintenance at subsidized interest (4% effective rate).", minIncome: 0, maxIncome: 3000000, states: null, benefit: "Credit up to ₹3 lakh @4% interest", url: "https://www.nabard.org", category: "Credit & Finance" },
  { name: "PM Kusum Yojana", fullName: "Pradhan Mantri Kisan Urja Suraksha Evam Utthaan Mahabhiyan", description: "Solar pump installation with 60% subsidy for farmers. Farmers can sell extra solar power to grid. Reduces diesel cost for irrigation.", minIncome: 0, maxIncome: 1500000, states: null, benefit: "Solar pumps at 30-40% cost", url: "https://pmkusum.mnre.gov.in", category: "Solar Energy" },
  { name: "e-NAM", fullName: "National Agriculture Market", description: "Online trading platform for agricultural commodities connecting farmers directly with buyers. Better price discovery, reduced middleman commission.", minIncome: 0, maxIncome: 5000000, states: null, benefit: "Direct market access, 1% commission", url: "https://www.enam.gov.in", category: "Market Access" },
  { name: "RKVY", fullName: "Rashtriya Krishi Vikas Yojana", description: "Central sector scheme for agricultural development. Provides grants for infrastructure, storage, agri-tech, and farmer producer organizations.", minIncome: 0, maxIncome: 1000000, states: null, benefit: "Grants for agriculture projects", url: "https://rkvy.nic.in", category: "Agricultural Development" },
  { name: "PMEGP (Agro)", fullName: "Prime Minister Employment Generation Programme (Agriculture)", description: "For value addition: food processing units, agro-based industries. 25-35% capital subsidy on project cost up to ₹25 lakh.", minIncome: 0, maxIncome: 500000, states: null, benefit: "25-35% subsidy on agro-processing", url: "https://www.kviconline.gov.in", category: "Agri Business" },
  { name: "Soil Health Card", fullName: "Soil Health Card Scheme", description: "Free soil testing and soil health card every 2 years. Personalized fertilizer recommendations to reduce input cost by 10-15%.", minIncome: 0, maxIncome: 10000000, states: null, benefit: "Free soil testing & recommendation", url: "https://soilhealth.dac.gov.in", category: "Soil Health" },
  { name: "NFSM", fullName: "National Food Security Mission", description: "Subsidized certified seeds, fertilizers, farm equipment and training for wheat, rice, pulses, coarse cereals and commercial crops.", minIncome: 0, maxIncome: 800000, states: null, benefit: "50% subsidy on seeds & inputs", url: "https://nfsm.gov.in", category: "Input Subsidy" },
  { name: "MIDH", fullName: "Mission for Integrated Development of Horticulture", description: "50-100% subsidy on setting up orchards, nurseries, cold storage, and pack houses for horticulture crops like fruits, vegetables, spices.", minIncome: 0, maxIncome: 1500000, states: null, benefit: "50-100% subsidy for horticulture", url: "https://midh.gov.in", category: "Horticulture" },
  { name: "ATMA", fullName: "Agricultural Technology Management Agency", description: "Farmer training, exposure visits, farm schools. Free training on modern farming methods, IPM, water management.", minIncome: 0, maxIncome: 10000000, states: null, benefit: "Free training & exposure visits", url: "https://atma.gov.in", category: "Training" },
  { name: "NABARD FPO", fullName: "NABARD Farmer Producer Organisation Support", description: "Financial and technical support to form FPOs. ₹18 lakh grant per FPO over 3 years. Better collective bargaining power.", minIncome: 0, maxIncome: 1000000, states: null, benefit: "₹18 lakh grant to form FPO", url: "https://www.nabard.org/fpo", category: "Collective Farming" },
  // State-specific schemes
  { name: "Mukhyamantri Krishak Sahay Yojana", fullName: "CM Krishak Sahay Yojana (Gujarat)", description: "Gujarat-specific: ₹4000/acre compensation for crop loss exceeding 33% due to unseasonal rains. Quick disbursement.", minIncome: 0, maxIncome: 1000000, states: ["Gujarat"], benefit: "₹4000/acre for crop loss", url: "#", category: "Crop Compensation" },
  { name: "Jalyukt Shivar Abhiyan", fullName: "Jalyukt Shivar Abhiyan (Maharashtra)", description: "Maharashtra's water conservation scheme. Free construction of farm ponds, check dams, and bunding for drought-prone areas.", minIncome: 0, maxIncome: 1000000, states: ["Maharashtra"], benefit: "Free water conservation structures", url: "#", category: "Water Conservation" },
  { name: "Mukhyamantri Kisan Kalyan Yojana", fullName: "CM Kisan Kalyan (Madhya Pradesh)", description: "MP's additional ₹4000/year on top of PM-KISAN. Total ₹10,000/year for MP farmers.", minIncome: 0, maxIncome: 1500000, states: ["Madhya Pradesh"], benefit: "₹4,000 extra per year", url: "#", category: "Income Support" },
  { name: "Rythu Bandhu", fullName: "Rythu Bandhu Scheme (Telangana)", description: "₹10,000/acre/year (₹5000 per season) investment support for all landowning farmers in Telangana.", minIncome: 0, maxIncome: 2000000, states: ["Telangana", "Andhra Pradesh"], benefit: "₹10,000/acre/year", url: "#", category: "Income Support" },
  { name: "Kalia Yojana", fullName: "Krushak Assistance for Livelihood and Income Augmentation (Odisha)", description: "Odisha farmers: ₹10,000/year for cultivation + ₹2000 for maintenance + life insurance. Covers tenant farmers too.", minIncome: 0, maxIncome: 1500000, states: ["Odisha"], benefit: "₹12,000/year + insurance", url: "#", category: "Income Support" },
  { name: "Mukhyamantri Annadata Sukhibhava", fullName: "CM Annadata Sukhibhava (Andhra Pradesh)", description: "AP farmers: ₹13,500/year — combining PM-KISAN (₹6000) + state top-up (₹5500) + bonus ₹2000.", minIncome: 0, maxIncome: 1500000, states: ["Andhra Pradesh"], benefit: "₹13,500/year total", url: "#", category: "Income Support" },
];
