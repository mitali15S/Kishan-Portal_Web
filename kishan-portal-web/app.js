// ============================================================
// KISHANPORTAL WEB APP — MAIN APPLICATION
// ============================================================

// ── Translation strings ──────────────────────────────────────
const T = {
  en: {
    appName: "KishanPortal", appSubtitle: "Smart Farming",
    dashboard: "Dashboard", cropAdvisory: "Crop Advisory",
    diseaseDiag: "Disease Diagnosis", expenseTracker: "Expense Tracker",
    marketPrices: "Market Prices", fertSeed: "Fertilizer & Seed",
    pestAlerts: "Pest Alerts", equipRental: "Equipment Rental",
    farmerSchemes: "Farmer Schemes", weather: "Weather",
    navigation: "NAVIGATION", tools: "TOOLS",
    welcomeBack: "Welcome back, Farmer! 🌾",
    dashSubtitle: "Here's what's happening on your farm today.",
    totalIncome: "Total Income", totalExpenses: "Total Expenses",
    netBalance: "Net Balance", activeAlerts: "Active Alerts",
    featuresTitle: "Quick Access",
    getSoilRec: "Get Crop Recommendation",
    soil: "Soil Type", season: "Season", state: "State / Region",
    selectSoil: "-- Select Soil Type --", selectSeason: "-- Select Season --", selectState: "-- Select State --",
    clay: "Clay", sandy: "Sandy", loamy: "Loamy",
    winter: "Winter", monsoon: "Monsoon", summer: "Summer",
    getRecommendation: "Get Recommendation",
    recommendedCrop: "Recommended Crop", cropDetails: "Crop Details",
    cropName: "Crop", soilType: "Soil Type", seasonLabel: "Season",
    region: "Region", marketPrice: "Market Price",
    waterReq: "Water Req.", duration: "Duration", growingTips: "Growing Tips",
    selectSymptom: "Select Symptom",
    diagnose: "Diagnose Disease",
    diagnosis: "Diagnosis Result",
    diseaseName: "Disease", treatment: "Treatment",
    severity: "Severity", organicTreatment: "Organic Alternative",
    addExpense: "Add Expense", addIncome: "Add Income",
    viewAll: "All Transactions", searchTrans: "Search",
    expDesc: "Description", amount: "Amount (₹)", type: "Type",
    date: "Date", id: "ID", actions: "Actions",
    income: "Income", expense: "Expense", net: "Net Balance",
    summary: "Summary",
    deleteConfirm: "Are you sure you want to delete this transaction?",
    selectRegion: "Select Region / State",
    getMarketPrice: "View Market Prices",
    cropNameLabel: "Crop Name", price: "Price (₹/quintal)",
    selectCrop: "Select Crop",
    getSuggestion: "Get Suggestion",
    fertilizerRec: "Fertilizer & Seed Recommendation",
    fertilizer: "Fertilizer", seedType: "Seed Variety",
    dosage: "Dosage", timing: "Application Timing", notes: "Notes",
    selectStateForPest: "Select State for Pest Alerts",
    getPestAlerts: "Get Pest Alerts",
    pestName: "Pest Name", cropAffected: "Crop Affected", suggestedAction: "Suggested Action",
    searchEquipment: "Search Equipment", rentEquipment: "Rent Equipment",
    viewQueue: "View Waiting Queue", returnEquipment: "Return Equipment",
    equipType: "Equipment Type", farmerName: "Your Name",
    tokenIssued: "Token Issued", waitingQueue: "Waiting Queue",
    enterIncome: "Enter Annual Income (₹)",
    checkEligibility: "Check Eligibility",
    eligibleSchemes: "Eligible Government Schemes",
    schemeName: "Scheme Name", benefit: "Benefit", category: "Category",
    selectCity: "Select City", selectStateWeather: "Select State",
    getWeather: "Get Weather",
    humidity: "Humidity", windSpeed: "Wind Speed", feelsLike: "Feels Like",
    visibility: "Visibility", forecast: "3-Day Forecast",
    low: "Low", medium: "Medium", high: "High", critical: "Critical",
    noResults: "No results found", tryDifferent: "Try different filter options",
    added: "Added successfully!", deleted: "Deleted!", error: "Something went wrong",
    close: "Close", cancel: "Cancel", confirm: "Confirm",
    search: "Search transactions...",
    enterDesc: "Enter description", enterAmount: "Enter amount",
    enterName: "Enter your name", enterAnnualIncome: "e.g. 150000",
    contactInfo: "Contact Info", location: "Location",
    position: "Position in Queue", capacity: "Queue Capacity",
    noQueue: "No one in queue", queueEmpty: "Queue is empty for this equipment in this state",
    equipReturned: "Equipment returned! Next in queue notified.",
    fullQueue: "Queue is full (max 10). Please try later.",
    transDeleted: "Transaction deleted successfully",
    incomeAdded: "Income recorded successfully",
    expenseAdded: "Expense recorded successfully",
    fieldRequired: "Please fill all required fields",
    invalidAmount: "Please enter a valid positive amount",
    realTime: "Real-time",
    lastUpdated: "Last updated",
    farmingTip: "💡 Farming Tip",
    noPestAlerts: "✅ No major pest alerts for this region right now.",
    learnMore: "Learn More",
  },
  hi: {
    appName: "किसान पोर्टल", appSubtitle: "स्मार्ट खेती",
    dashboard: "डैशबोर्ड", cropAdvisory: "फसल सलाह",
    diseaseDiag: "रोग निदान", expenseTracker: "खर्च ट्रैकर",
    marketPrices: "बाज़ार भाव", fertSeed: "उर्वरक व बीज",
    pestAlerts: "कीट अलर्ट", equipRental: "उपकरण किराया",
    farmerSchemes: "किसान योजनाएं", weather: "मौसम",
    navigation: "नेविगेशन", tools: "उपकरण",
    welcomeBack: "स्वागत है, किसान भाई! 🌾",
    dashSubtitle: "आज आपके खेत की ताज़ा जानकारी।",
    totalIncome: "कुल आय", totalExpenses: "कुल खर्च",
    netBalance: "शुद्ध बैलेंस", activeAlerts: "सक्रिय अलर्ट",
    featuresTitle: "त्वरित पहुँच",
    getSoilRec: "फसल सिफारिश पाएं",
    soil: "मिट्टी का प्रकार", season: "मौसम", state: "राज्य / क्षेत्र",
    selectSoil: "-- मिट्टी चुनें --", selectSeason: "-- मौसम चुनें --", selectState: "-- राज्य चुनें --",
    clay: "चिकनी मिट्टी", sandy: "बलुई मिट्टी", loamy: "दोमट मिट्टी",
    winter: "रबी (सर्दी)", monsoon: "खरीफ (मानसून)", summer: "जायद (गर्मी)",
    getRecommendation: "सिफारिश पाएं",
    recommendedCrop: "सुझाई गई फसल", cropDetails: "फसल विवरण",
    cropName: "फसल", soilType: "मिट्टी का प्रकार", seasonLabel: "मौसम",
    region: "क्षेत्र", marketPrice: "बाज़ार भाव",
    waterReq: "सिंचाई आवश्यकता", duration: "अवधि", growingTips: "खेती के सुझाव",
    selectSymptom: "लक्षण चुनें",
    diagnose: "रोग पहचानें",
    diagnosis: "निदान परिणाम",
    diseaseName: "रोग", treatment: "उपचार",
    severity: "गंभीरता", organicTreatment: "जैविक विकल्प",
    addExpense: "खर्च जोड़ें", addIncome: "आय जोड़ें",
    viewAll: "सभी लेनदेन", searchTrans: "खोजें",
    expDesc: "विवरण", amount: "राशि (₹)", type: "प्रकार",
    date: "तारीख", id: "आईडी", actions: "कार्रवाई",
    income: "आय", expense: "खर्च", net: "शुद्ध बैलेंस",
    summary: "सारांश",
    deleteConfirm: "क्या आप इस लेनदेन को हटाना चाहते हैं?",
    selectRegion: "राज्य / क्षेत्र चुनें",
    getMarketPrice: "बाज़ार भाव देखें",
    cropNameLabel: "फसल का नाम", price: "मूल्य (₹/क्विंटल)",
    selectCrop: "फसल चुनें",
    getSuggestion: "सुझाव पाएं",
    fertilizerRec: "उर्वरक व बीज सिफारिश",
    fertilizer: "उर्वरक", seedType: "बीज किस्म",
    dosage: "मात्रा", timing: "डालने का समय", notes: "विशेष नोट",
    selectStateForPest: "कीट अलर्ट के लिए राज्य चुनें",
    getPestAlerts: "कीट अलर्ट देखें",
    pestName: "कीट का नाम", cropAffected: "प्रभावित फसल", suggestedAction: "अनुशंसित कार्रवाई",
    searchEquipment: "उपकरण खोजें", rentEquipment: "उपकरण किराए पर लें",
    viewQueue: "प्रतीक्षा कतार देखें", returnEquipment: "उपकरण वापस करें",
    equipType: "उपकरण प्रकार", farmerName: "आपका नाम",
    tokenIssued: "टोकन जारी", waitingQueue: "प्रतीक्षा कतार",
    enterIncome: "वार्षिक आय दर्ज करें (₹)",
    checkEligibility: "पात्रता जांचें",
    eligibleSchemes: "पात्र सरकारी योजनाएं",
    schemeName: "योजना का नाम", benefit: "लाभ", category: "श्रेणी",
    selectCity: "शहर चुनें", selectStateWeather: "राज्य चुनें",
    getWeather: "मौसम देखें",
    humidity: "आर्द्रता", windSpeed: "हवा की गति", feelsLike: "महसूस होता है",
    visibility: "दृश्यता", forecast: "3-दिन का पूर्वानुमान",
    low: "कम", medium: "मध्यम", high: "अधिक", critical: "गंभीर",
    noResults: "कोई परिणाम नहीं मिला", tryDifferent: "अलग फ़िल्टर आज़माएं",
    added: "सफलतापूर्वक जोड़ा गया!", deleted: "हटाया गया!", error: "कुछ गलत हुआ",
    close: "बंद करें", cancel: "रद्द करें", confirm: "पुष्टि करें",
    search: "लेनदेन खोजें...",
    enterDesc: "विवरण दर्ज करें", enterAmount: "राशि दर्ज करें",
    enterName: "अपना नाम दर्ज करें", enterAnnualIncome: "जैसे 150000",
    contactInfo: "संपर्क जानकारी", location: "स्थान",
    position: "कतार में स्थिति", capacity: "कतार क्षमता",
    noQueue: "कतार में कोई नहीं", queueEmpty: "इस उपकरण के लिए कोई प्रतीक्षा नहीं",
    equipReturned: "उपकरण वापस! अगले को सूचित किया गया।",
    fullQueue: "कतार भरी है (अधिकतम 10)। बाद में प्रयास करें।",
    transDeleted: "लेनदेन सफलतापूर्वक हटाया",
    incomeAdded: "आय सफलतापूर्वक दर्ज",
    expenseAdded: "खर्च सफलतापूर्वक दर्ज",
    fieldRequired: "कृपया सभी आवश्यक फ़ील्ड भरें",
    invalidAmount: "कृपया एक वैध धनात्मक राशि दर्ज करें",
    realTime: "लाइव",
    lastUpdated: "अंतिम अपडेट",
    farmingTip: "💡 खेती का सुझाव",
    noPestAlerts: "✅ इस समय इस क्षेत्र में कोई बड़ा कीट अलर्ट नहीं है।",
    learnMore: "अधिक जानें",
  }
};

// ── App State ────────────────────────────────────────────────
let lang = 'en';
let theme = 'light';
let currentSection = 'dashboard';
let transactions = JSON.parse(localStorage.getItem('kp_transactions') || '[]');
let equipQueues  = JSON.parse(localStorage.getItem('kp_equip_queues') || '{}');

const STATES = ["Punjab","Maharashtra","Gujarat","Karnataka","Tamil Nadu","Andhra Pradesh","Haryana","Uttar Pradesh","West Bengal","Bihar","Rajasthan","Madhya Pradesh","Odisha","Kerala","Delhi","Assam","Himachal Pradesh","Uttarakhand","Jharkhand","Chhattisgarh","Goa","Telangana","Arunachal Pradesh","Manipur","Meghalaya","Mizoram","Nagaland","Sikkim","Tripura"];
const EQUIPMENT_TYPES = ["Tractor","Laser Land Leveler","Thresher","Rotavator","Plough","Harvester","Tiller","Sprayer","Seeder"];
const SYMPTOMS = ["Yellow leaves","Brown spots","Wilting","White powder","Black spots","Curled leaves","Stunted growth","Purple leaves","Holes in leaves","Rust colored spots","Mosaic pattern","Root rot","Stem rot","Fruit rot","Dry leaves","Sticky leaves","Yellow veins","Gray mold","Water soaked spots","Leaf scorch"];
const CROPS_LIST = ["Wheat","Gram","Mustard","Barley","Lentil","Potato","Onion","Garlic","Coriander","Cumin","Maize","Groundnut","Green Gram (Moong)","Black Gram (Urad)","Sesame","Sunflower","Watermelon","Muskmelon","Cucumber","Okra","Rice","Cotton","Soybean","Pigeon Pea (Tur)","Bajra","Jowar","Finger Millet (Ragi)","Castor","Cowpea","Foxtail Millet"];

// City coordinates map for weather
const CITY_MAP = {
  "Punjab":{"Chandigarh":[30.7333,76.7794],"Ludhiana":[30.9010,75.8573],"Amritsar":[31.6340,74.8723],"Jalandhar":[31.3260,75.5762]},
  "Maharashtra":{"Mumbai":[19.0760,72.8777],"Pune":[18.5204,73.8567],"Nagpur":[21.1458,79.0882],"Nashik":[19.9975,73.7898]},
  "Gujarat":{"Ahmedabad":[23.0225,72.5714],"Surat":[21.1702,72.8311],"Vadodara":[22.3072,73.1812],"Rajkot":[22.3039,70.8022]},
  "Karnataka":{"Bengaluru":[12.9716,77.5946],"Mysuru":[12.2958,76.6394],"Hubli":[15.3647,75.1240],"Mangaluru":[12.9141,74.8560]},
  "Tamil Nadu":{"Chennai":[13.0827,80.2707],"Coimbatore":[11.0168,76.9558],"Madurai":[9.9252,78.1198],"Salem":[11.6643,78.1460]},
  "Andhra Pradesh":{"Visakhapatnam":[17.6868,83.2185],"Vijayawada":[16.5062,80.6480],"Tirupati":[13.6288,79.4192],"Guntur":[16.3067,80.4365]},
  "Haryana":{"Gurgaon":[28.4595,77.0266],"Faridabad":[28.4089,77.3178],"Panipat":[29.3909,76.9635],"Ambala":[30.3782,76.7767]},
  "Uttar Pradesh":{"Lucknow":[26.8467,80.9462],"Agra":[27.1767,78.0081],"Varanasi":[25.3176,82.9739],"Kanpur":[26.4499,80.3319]},
  "West Bengal":{"Kolkata":[22.5726,88.3639],"Siliguri":[26.7271,88.3953],"Durgapur":[23.5204,87.3119],"Asansol":[23.6889,86.9661]},
  "Bihar":{"Patna":[25.5941,85.1376],"Gaya":[24.7955,85.0077],"Muzaffarpur":[26.1209,85.3647],"Bhagalpur":[25.2430,87.0169]},
  "Rajasthan":{"Jaipur":[26.9124,75.7873],"Jodhpur":[26.2389,73.0243],"Udaipur":[24.5854,73.7125],"Bikaner":[28.0229,73.3119]},
  "Madhya Pradesh":{"Bhopal":[23.2599,77.4126],"Indore":[22.7196,75.8577],"Gwalior":[26.2183,78.1828],"Jabalpur":[23.1815,79.9864]},
  "Odisha":{"Bhubaneswar":[20.2961,85.8245],"Cuttack":[20.4625,85.8830],"Rourkela":[22.2604,84.8536],"Berhampur":[19.3150,84.7941]},
  "Kerala":{"Thiruvananthapuram":[8.5241,76.9366],"Kochi":[9.9312,76.2673],"Kozhikode":[11.2588,75.7804],"Thrissur":[10.5276,76.2144]},
  "Delhi":{"New Delhi":[28.6139,77.2090],"Dwarka":[28.5921,77.0460],"Rohini":[28.7041,77.1205]},
  "Assam":{"Guwahati":[26.1445,91.7362],"Dispur":[26.2006,92.9376],"Dibrugarh":[27.4728,94.9110],"Silchar":[24.8333,92.7789]},
  "Himachal Pradesh":{"Shimla":[31.1048,77.1734],"Dharamshala":[32.2190,76.3234],"Manali":[32.2396,77.1887]},
  "Uttarakhand":{"Dehradun":[30.3165,78.0322],"Haridwar":[29.9457,78.1642],"Rishikesh":[30.0869,78.2676]},
  "Jharkhand":{"Ranchi":[23.3441,85.3096],"Jamshedpur":[22.8046,86.2029],"Dhanbad":[23.7957,86.4304]},
  "Chhattisgarh":{"Raipur":[21.2514,81.6296],"Bhilai":[21.1898,81.3500],"Bilaspur":[22.0797,82.1391]},
  "Goa":{"Panaji":[15.4909,73.8278],"Margao":[15.2736,73.9581]},
  "Telangana":{"Hyderabad":[17.3850,78.4867],"Warangal":[17.9784,79.5941],"Karimnagar":[18.4386,79.1288]},
  "Arunachal Pradesh":{"Itanagar":[27.1004,93.6167],"Tawang":[27.5742,91.8933]},
  "Manipur":{"Imphal":[24.8170,93.9368]},
  "Meghalaya":{"Shillong":[25.5788,91.8933]},
  "Mizoram":{"Aizawl":[23.7307,92.7173]},
  "Nagaland":{"Kohima":[25.6667,94.1167]},
  "Sikkim":{"Gangtok":[27.3314,88.6138]},
  "Tripura":{"Agartala":[23.8315,91.2868]},
};

// ── Helper: t() ──────────────────────────────────────────────
function t(key) { return T[lang][key] || T['en'][key] || key; }

// ── Toast ────────────────────────────────────────────────────
function toast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icons = { success:'✅', error:'❌', info:'ℹ️' };
  el.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => { el.classList.add('hiding'); setTimeout(() => el.remove(), 300); }, 3200);
}

// ── Save helpers ─────────────────────────────────────────────
function saveTransactions() { localStorage.setItem('kp_transactions', JSON.stringify(transactions)); }
function saveQueues()       { localStorage.setItem('kp_equip_queues', JSON.stringify(equipQueues)); }

// ── Navigate ─────────────────────────────────────────────────
function navigate(id) {
  currentSection = id;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById('section-' + id);
  if (sec) sec.classList.add('active');
  document.querySelectorAll(`[data-nav="${id}"]`).forEach(n => n.classList.add('active'));
  // close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
  if (id === 'dashboard') updateDashboard();
  if (id === 'expense') renderTransactions();
}

// ── Theme toggle ─────────────────────────────────────────────
function toggleTheme() {
  theme = theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeBtn').textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('kp_theme', theme);
}

// ── Lang toggle ──────────────────────────────────────────────
function toggleLang() {
  lang = lang === 'en' ? 'hi' : 'en';
  document.getElementById('langBtn').textContent = lang === 'en' ? 'हिंदी' : 'English';
  localStorage.setItem('kp_lang', lang);
  applyTranslations();
}

function applyTranslations() {
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-tp]').forEach(el => {
    const key = el.getAttribute('data-tp');
    el.placeholder = t(key);
  });
  updateDashboard();
}

// ── Dashboard ─────────────────────────────────────────────────
function updateDashboard() {
  let totalInc = 0, totalExp = 0;
  transactions.forEach(tx => {
    if (tx.type === 'income') totalInc += tx.amount;
    else totalExp += tx.amount;
  });
  const net = totalInc - totalExp;
  document.getElementById('dashIncome').textContent  = '₹' + totalInc.toLocaleString('en-IN', {minimumFractionDigits:2});
  document.getElementById('dashExpense').textContent = '₹' + totalExp.toLocaleString('en-IN', {minimumFractionDigits:2});
  document.getElementById('dashNet').textContent     = '₹' + net.toLocaleString('en-IN', {minimumFractionDigits:2});
  document.getElementById('dashNet').style.color     = net >= 0 ? 'var(--green-500)' : 'var(--red-500)';
}

// ── State/City selects ────────────────────────────────────────
function buildStateSelect(id, placeholderKey) {
  const sel = document.getElementById(id);
  if (!sel) return;
  sel.innerHTML = `<option value="">${t(placeholderKey)}</option>` +
    STATES.map(s => `<option value="${s}">${s}</option>`).join('');
}

function buildCitySelect(stateSelId, citySelId) {
  const stateSel = document.getElementById(stateSelId);
  const citySel  = document.getElementById(citySelId);
  if (!stateSel || !citySel) return;
  stateSel.addEventListener('change', () => {
    const cities = CITY_MAP[stateSel.value] ? Object.keys(CITY_MAP[stateSel.value]) : [];
    citySel.innerHTML = `<option value="">-- ${t('selectCity')} --</option>` +
      cities.map(c => `<option value="${c}">${c}</option>`).join('');
  });
}

// ── CROP ADVISORY ─────────────────────────────────────────────
function getCropRecommendation() {
  const soil   = document.getElementById('cropSoil').value;
  const season = document.getElementById('cropSeason').value;
  const state  = document.getElementById('cropState').value;
  if (!soil || !season || !state) { toast(t('fieldRequired'), 'error'); return; }
  const result = CROP_DATA.find(c => c.soil === soil && c.season === season && c.state === state);
  const box = document.getElementById('cropResult');
  if (!result) {
    // Closest fallback
    const fallback = CROP_DATA.find(c => c.season === season && c.state === state) ||
                     CROP_DATA.find(c => c.state === state) ||
                     CROP_DATA.find(c => c.season === season && c.soil === soil);
    if (fallback) {
      box.innerHTML = renderCropResult(fallback, true);
    } else {
      box.innerHTML = `<div class="empty-state"><div class="empty-icon">🌱</div><h3>${t('noResults')}</h3><p>${t('tryDifferent')}</p></div>`;
    }
    box.style.display = 'block';
    return;
  }
  box.innerHTML = renderCropResult(result, false);
  box.style.display = 'block';
}

function renderCropResult(r, isFallback) {
  return `
  <div class="result-box">
    <div class="result-card">
      <div class="result-header">
        <div class="result-badge">🌾</div>
        <div>
          <div class="result-title">${isFallback ? '(Closest Match) ' : ''}${r.crop}</div>
          <div class="result-subtitle">${t('recommendedCrop')}</div>
        </div>
        <span class="badge badge-green" style="margin-left:auto">✅ ${t('cropDetails')}</span>
      </div>
      <div class="info-grid">
        <div class="info-item"><div class="info-item-label">${t('cropName')}</div><div class="info-item-value">🌱 ${r.crop}</div></div>
        <div class="info-item"><div class="info-item-label">${t('soilType')}</div><div class="info-item-value">🪨 ${r.soil}</div></div>
        <div class="info-item"><div class="info-item-label">${t('seasonLabel')}</div><div class="info-item-value">📅 ${r.season}</div></div>
        <div class="info-item"><div class="info-item-label">${t('region')}</div><div class="info-item-value">📍 ${r.state}</div></div>
        <div class="info-item"><div class="info-item-label">${t('marketPrice')}</div><div class="info-item-value" style="color:var(--green-500)">₹${r.price.toLocaleString('en-IN')}/qtl</div></div>
        <div class="info-item"><div class="info-item-label">${t('waterReq')}</div><div class="info-item-value">💧 ${r.water}</div></div>
        <div class="info-item"><div class="info-item-label">${t('duration')}</div><div class="info-item-value">⏱️ ${r.duration}</div></div>
      </div>
      <div class="tip-box"><strong>${t('growingTips')}:</strong> ${r.tips}</div>
    </div>
  </div>`;
}

// ── DISEASE DIAGNOSIS ─────────────────────────────────────────
function diagnoseDisease() {
  const symptom = document.getElementById('diseaseSymptom').value;
  if (!symptom) { toast(t('fieldRequired'), 'error'); return; }
  const result = DISEASE_DATA.find(d => d.symptom === symptom);
  const box = document.getElementById('diseaseResult');
  if (!result) {
    box.innerHTML = `<div class="empty-state"><div class="empty-icon">🔬</div><h3>${t('noResults')}</h3></div>`;
    box.style.display = 'block';
    return;
  }
  const sevClass = { Low:'badge-green', Medium:'badge-gold', High:'severity-high', Critical:'badge-red' }[result.severity] || 'badge-blue';
  box.innerHTML = `
  <div class="result-box">
    <div class="result-card">
      <div class="result-header">
        <div class="result-badge">🔬</div>
        <div>
          <div class="result-title">${result.disease}</div>
          <div class="result-subtitle">${t('diagnosis')}</div>
        </div>
        <span class="badge ${sevClass}" style="margin-left:auto">${result.severity}</span>
      </div>
      <div class="info-grid">
        <div class="info-item" style="grid-column:1/-1"><div class="info-item-label">${t('treatment')}</div><div class="info-item-value" style="font-size:0.85rem;line-height:1.6;font-weight:500">${result.treatment}</div></div>
      </div>
      <div class="tip-box" style="margin-top:14px"><strong>🌿 ${t('organicTreatment')}:</strong> ${result.organic}</div>
    </div>
  </div>`;
  box.style.display = 'block';
}

// ── EXPENSE TRACKER ───────────────────────────────────────────
function addExpense() {
  const desc   = document.getElementById('expDesc').value.trim();
  const amount = parseFloat(document.getElementById('expAmount').value);
  if (!desc || isNaN(amount) || amount <= 0) { toast(t('fieldRequired'), 'error'); return; }
  transactions.push({ id: Date.now(), desc, amount, type:'expense', date: new Date().toLocaleDateString('en-IN') });
  saveTransactions();
  document.getElementById('expDesc').value = '';
  document.getElementById('expAmount').value = '';
  toast(t('expenseAdded'));
  renderTransactions();
  updateDashboard();
}

function addIncome() {
  const amount = parseFloat(document.getElementById('incAmount').value);
  const desc   = document.getElementById('incDesc').value.trim() || 'Income';
  if (isNaN(amount) || amount <= 0) { toast(t('invalidAmount'), 'error'); return; }
  transactions.push({ id: Date.now(), desc, amount, type:'income', date: new Date().toLocaleDateString('en-IN') });
  saveTransactions();
  document.getElementById('incAmount').value = '';
  document.getElementById('incDesc').value = '';
  toast(t('incomeAdded'));
  renderTransactions();
  updateDashboard();
}

function deleteTransaction(id) {
  if (!confirm(t('deleteConfirm'))) return;
  transactions = transactions.filter(tx => tx.id !== id);
  saveTransactions();
  toast(t('transDeleted'));
  renderTransactions();
  updateDashboard();
}

function renderTransactions(filterText) {
  const search = filterText !== undefined ? filterText : (document.getElementById('expSearch')?.value || '');
  let list = transactions.filter(tx => tx.desc.toLowerCase().includes(search.toLowerCase()));
  let totalInc = 0, totalExp = 0;
  transactions.forEach(tx => { if(tx.type==='income') totalInc+=tx.amount; else totalExp+=tx.amount; });
  const net = totalInc - totalExp;
  document.getElementById('expSumIncome').textContent  = '₹' + totalInc.toLocaleString('en-IN', {minimumFractionDigits:2});
  document.getElementById('expSumExpense').textContent = '₹' + totalExp.toLocaleString('en-IN', {minimumFractionDigits:2});
  document.getElementById('expSumNet').textContent     = '₹' + net.toLocaleString('en-IN', {minimumFractionDigits:2});
  document.getElementById('expSumNet').style.color     = net >= 0 ? 'var(--green-500)' : 'var(--red-500)';

  const tbody = document.getElementById('expTableBody');
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-muted)">📋 No transactions found</td></tr>`;
    return;
  }
  tbody.innerHTML = list.slice().reverse().map(tx => `
    <tr>
      <td><span style="font-size:0.8rem;color:var(--text-muted)">#${tx.id.toString().slice(-4)}</span></td>
      <td><span style="font-weight:600">${tx.desc}</span></td>
      <td><span style="font-weight:700;color:${tx.type==='income'?'var(--green-500)':'var(--red-500)'}">${tx.type==='income'?'+':'-'}₹${tx.amount.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></td>
      <td><span class="badge ${tx.type==='income'?'badge-green':'badge-red'}">${tx.type}</span></td>
      <td style="display:flex;gap:8px;align-items:center">
        <span style="font-size:0.8rem;color:var(--text-muted)">${tx.date}</span>
        <button class="btn btn-danger btn-sm" onclick="deleteTransaction(${tx.id})">🗑</button>
      </td>
    </tr>`).join('');
}

// ── MARKET PRICES ─────────────────────────────────────────────
function getMarketPrices() {
  const state = document.getElementById('marketState').value;
  if (!state) { toast(t('fieldRequired'), 'error'); return; }
  const prices = MARKET_PRICES[state];
  const box = document.getElementById('marketResult');
  if (!prices) {
    box.innerHTML = `<div class="empty-state"><div class="empty-icon">📊</div><h3>${t('noResults')}</h3></div>`;
    box.style.display = 'block';
    return;
  }
  const rows = Object.entries(prices).map(([crop, price]) => {
    const change = (Math.random() * 6 - 3).toFixed(1);
    const dir = change > 0 ? 'up' : 'down';
    const arrow = dir === 'up' ? '↑' : '↓';
    return `<tr>
      <td>🌾 ${crop}</td>
      <td class="price-cell">₹${price.toLocaleString('en-IN')}</td>
      <td><span class="price-change ${dir}">${arrow} ${Math.abs(change)}%</span></td>
      <td><span class="badge badge-green">MSP Listed</span></td>
    </tr>`;
  }).join('');
  box.innerHTML = `
  <div class="result-box">
    <div class="flex-between mb-16">
      <h3 style="font-size:1.1rem;font-weight:700">📍 ${state} — ${t('price')}</h3>
      <span class="badge badge-blue">📡 ${t('realTime')}</span>
    </div>
    <div class="table-wrapper">
      <table>
        <thead><tr><th>${t('cropNameLabel')}</th><th>${t('price')}</th><th>Change</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
  box.style.display = 'block';
}

// ── FERTILIZER & SEED ─────────────────────────────────────────
function getFertilizerSuggestion() {
  const crop   = document.getElementById('fertCrop').value;
  const soil   = document.getElementById('fertSoil').value;
  const season = document.getElementById('fertSeason').value;
  if (!crop || !soil || !season) { toast(t('fieldRequired'), 'error'); return; }
  let result = FERTILIZER_DATA.find(f => f.crop === crop && f.soil === soil && f.season === season);
  if (!result) result = FERTILIZER_DATA.find(f => f.crop === crop && f.soil === soil);
  if (!result) result = FERTILIZER_DATA.find(f => f.crop === crop);
  const box = document.getElementById('fertResult');
  if (!result) {
    box.innerHTML = `<div class="empty-state"><div class="empty-icon">🌿</div><h3>${t('noResults')}</h3><p>${t('tryDifferent')}</p></div>`;
    box.style.display = 'block';
    return;
  }
  box.innerHTML = `
  <div class="result-box">
    <div class="result-card">
      <div class="result-header">
        <div class="result-badge">🌿</div>
        <div>
          <div class="result-title">${result.crop} — ${t('fertilizerRec')}</div>
          <div class="result-subtitle">${result.soil} Soil · ${result.season}</div>
        </div>
      </div>
      <div class="info-grid">
        <div class="info-item"><div class="info-item-label">${t('fertilizer')}</div><div class="info-item-value" style="font-size:0.82rem;line-height:1.5">🧪 ${result.fertilizer}</div></div>
        <div class="info-item"><div class="info-item-label">${t('seedType')}</div><div class="info-item-value" style="font-size:0.82rem;line-height:1.5">🌱 ${result.seed}</div></div>
        <div class="info-item"><div class="info-item-label">${t('dosage')}</div><div class="info-item-value" style="font-size:0.82rem">📏 ${result.dose}</div></div>
        <div class="info-item"><div class="info-item-label">${t('timing')}</div><div class="info-item-value" style="font-size:0.82rem">⏰ ${result.timing}</div></div>
      </div>
      <div class="tip-box"><strong>${t('notes')}:</strong> ${result.notes}</div>
    </div>
  </div>`;
  box.style.display = 'block';
}

// ── PEST ALERTS ───────────────────────────────────────────────
function getPestAlerts() {
  const state = document.getElementById('pestState').value;
  if (!state) { toast(t('fieldRequired'), 'error'); return; }
  const alerts = PEST_DATA.filter(p => p.region === state);
  const box = document.getElementById('pestResult');
  if (!alerts.length) {
    box.innerHTML = `<div class="result-box"><div class="result-card"><p style="text-align:center;font-size:1.1rem;padding:12px">${t('noPestAlerts')}</p></div></div>`;
    box.style.display = 'block';
    return;
  }
  const rows = alerts.map(a => `
    <tr>
      <td>${a.image} ${a.pest}</td>
      <td>🌾 ${a.crop}</td>
      <td><span class="badge severity-${a.severity.toLowerCase()}">${a.severity}</span></td>
      <td style="font-size:0.8rem;max-width:300px">${a.action}</td>
      <td><span class="badge badge-blue">${a.season}</span></td>
    </tr>`).join('');
  box.innerHTML = `
  <div class="result-box">
    <div class="flex-between mb-16">
      <h3 style="font-size:1.1rem;font-weight:700">🐛 ${state} — Pest Alerts</h3>
      <span class="badge badge-red">⚠️ ${alerts.length} Active</span>
    </div>
    <div class="table-wrapper">
      <table>
        <thead><tr><th>${t('pestName')}</th><th>${t('cropAffected')}</th><th>${t('severity')}</th><th>${t('suggestedAction')}</th><th>Season</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
  box.style.display = 'block';
}

// ── EQUIPMENT RENTAL ──────────────────────────────────────────
let equipTab = 'search';
function setEquipTab(tab) {
  equipTab = tab;
  document.querySelectorAll('#section-equipment .tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('equipTab_' + tab).classList.add('active');
  document.querySelectorAll('.equip-panel').forEach(p => p.style.display='none');
  document.getElementById('equipPanel_' + tab).style.display = 'block';
}

function searchEquipment() {
  const type  = document.getElementById('equipSearchType').value;
  const state = document.getElementById('equipSearchState').value;
  if (!type || !state) { toast(t('fieldRequired'), 'error'); return; }
  // Simulated equipment listings
  const listings = [
    { name: `${type} - ${state} Agri Services`, contact: '98765-43210', location: `${state} HQ`, rate: '₹800-1200/day' },
    { name: `${state} Farm Machinery Hub`, contact: '87654-32109', location: `District Headquarters`, rate: '₹600-1000/day' },
    { name: `Kisan ${type} Rental`, contact: '76543-21098', location: `Block Level Center`, rate: '₹700-900/day' },
  ];
  const rows = listings.map(l => `<tr>
    <td>🚜 ${l.name}</td>
    <td>📞 ${l.contact}</td>
    <td>📍 ${l.location}</td>
    <td style="font-weight:700;color:var(--green-500)">${l.rate}</td>
  </tr>`).join('');
  document.getElementById('equipSearchResult').innerHTML = `
  <div class="result-box">
    <div class="table-wrapper">
      <table>
        <thead><tr><th>Name</th><th>${t('contactInfo')}</th><th>${t('location')}</th><th>Rental Rate</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
  document.getElementById('equipSearchResult').style.display = 'block';
}

function rentEquipment() {
  const type   = document.getElementById('equipRentType').value;
  const state  = document.getElementById('equipRentState').value;
  const name   = document.getElementById('equipRentName').value.trim();
  if (!type || !state || !name) { toast(t('fieldRequired'), 'error'); return; }
  const key = `${type}|${state}`;
  if (!equipQueues[key]) equipQueues[key] = [];
  if (equipQueues[key].length >= 10) { toast(t('fullQueue'), 'error'); return; }
  equipQueues[key].push(name);
  saveQueues();
  const pos = equipQueues[key].length;
  document.getElementById('equipRentResult').innerHTML = `
  <div class="result-box">
    <div class="result-card">
      <div class="result-header">
        <div class="result-badge">🎫</div>
        <div><div class="result-title">${t('tokenIssued')}</div><div class="result-subtitle">${name} — ${type} in ${state}</div></div>
      </div>
      <div class="info-grid">
        <div class="info-item"><div class="info-item-label">${t('position')}</div><div class="info-item-value" style="font-size:1.5rem">#${pos}</div></div>
        <div class="info-item"><div class="info-item-label">${t('capacity')}</div><div class="info-item-value">${pos}/10</div></div>
      </div>
      <div class="progress-bar mt-16"><div class="progress-fill" style="width:${pos*10}%"></div></div>
    </div>
  </div>`;
  document.getElementById('equipRentResult').style.display = 'block';
  toast(`🎫 Token #${pos} issued to ${name}`);
}

function viewQueue() {
  const type  = document.getElementById('equipViewType').value;
  const state = document.getElementById('equipViewState').value;
  if (!type || !state) { toast(t('fieldRequired'), 'error'); return; }
  const key = `${type}|${state}`;
  const queue = equipQueues[key] || [];
  const box = document.getElementById('equipViewResult');
  if (!queue.length) {
    box.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><h3>${t('noQueue')}</h3><p>${t('queueEmpty')}</p></div>`;
  } else {
    const tokens = queue.map((n,i) => `<div class="queue-token">🎫 #${i+1} — ${n}</div>`).join('');
    box.innerHTML = `
    <div class="result-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h3 style="font-weight:700">${t('waitingQueue')} — ${type} · ${state}</h3>
        <span class="badge badge-gold">${queue.length}/10</span>
      </div>
      <div class="queue-visual">${tokens}</div>
      <div class="progress-bar mt-16"><div class="progress-fill" style="width:${queue.length*10}%"></div></div>
    </div>`;
  }
  box.style.display = 'block';
}

function returnEquipment() {
  const type  = document.getElementById('equipReturnType').value;
  const state = document.getElementById('equipReturnState').value;
  if (!type || !state) { toast(t('fieldRequired'), 'error'); return; }
  const key = `${type}|${state}`;
  const queue = equipQueues[key] || [];
  if (!queue.length) { toast(t('queueEmpty'), 'info'); return; }
  const served = queue.shift();
  equipQueues[key] = queue;
  saveQueues();
  const next = queue[0];
  document.getElementById('equipReturnResult').innerHTML = `
  <div class="result-box">
    <div class="result-card">
      <div class="result-header"><div class="result-badge">✅</div>
        <div><div class="result-title">${t('equipReturned')}</div><div class="result-subtitle">Served: <strong>${served}</strong></div></div>
      </div>
      ${next ? `<div class="tip-box">👉 Next in queue: <strong>${next}</strong></div>` : '<div class="tip-box">📭 Queue is now empty.</div>'}
    </div>
  </div>`;
  document.getElementById('equipReturnResult').style.display = 'block';
  toast(`✅ Equipment returned. Served ${served}.`);
}

// ── FARMER SCHEMES ────────────────────────────────────────────
function checkSchemes() {
  const incomeStr = document.getElementById('schemeIncome').value;
  const state     = document.getElementById('schemeState').value;
  if (!incomeStr || !state) { toast(t('fieldRequired'), 'error'); return; }
  const income = parseFloat(incomeStr);
  if (isNaN(income) || income < 0) { toast(t('invalidAmount'), 'error'); return; }
  const eligible = FARMER_SCHEMES.filter(s =>
    income >= s.minIncome && income <= s.maxIncome &&
    (s.states === null || s.states.includes(state))
  );
  const box = document.getElementById('schemesResult');
  if (!eligible.length) {
    box.innerHTML = `<div class="empty-state"><div class="empty-icon">🏛️</div><h3>${t('noResults')}</h3></div>`;
    box.style.display = 'block';
    return;
  }
  box.innerHTML = `
  <div class="result-box">
    <div class="flex-between mb-16">
      <h3 style="font-size:1.1rem;font-weight:700">🏛️ ${t('eligibleSchemes')} (${eligible.length})</h3>
      <span class="badge badge-green">Income: ₹${income.toLocaleString('en-IN')}</span>
    </div>
    ${eligible.map((s,i) => `
    <div class="scheme-card mb-16" style="margin-bottom:12px">
      <div class="scheme-num">${i+1}</div>
      <div>
        <div class="scheme-name">${s.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:6px">${s.fullName}</div>
        <div class="scheme-desc">${s.description}</div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <div class="scheme-benefit">💰 ${s.benefit}</div>
          <span class="badge badge-blue">${s.category}</span>
          ${s.url !== '#' ? `<a href="${s.url}" target="_blank" class="btn btn-sm btn-secondary" style="padding:4px 10px;font-size:0.75rem">${t('learnMore')} ↗</a>` : ''}
        </div>
      </div>
    </div>`).join('')}
  </div>`;
  box.style.display = 'block';
}

// ── WEATHER ───────────────────────────────────────────────────
const WMO_ICONS = {
  0:'☀️',1:'🌤️',2:'⛅',3:'☁️',
  45:'🌫️',48:'🌫️',51:'🌦️',53:'🌧️',55:'🌧️',
  61:'🌧️',63:'🌧️',65:'🌊',71:'🌨️',73:'❄️',
  75:'❄️',80:'🌦️',81:'🌧️',82:'⛈️',
  95:'⛈️',96:'⛈️',99:'⛈️'
};
const WMO_DESC = {
  0:'Clear Sky',1:'Mainly Clear',2:'Partly Cloudy',3:'Overcast',
  45:'Foggy',48:'Icy Fog',51:'Light Drizzle',53:'Drizzle',55:'Heavy Drizzle',
  61:'Light Rain',63:'Rain',65:'Heavy Rain',71:'Light Snow',73:'Snow',
  75:'Heavy Snow',80:'Light Showers',81:'Showers',82:'Heavy Showers',
  95:'Thunderstorm',96:'Thunderstorm + Hail',99:'Heavy Thunderstorm'
};

async function getWeather() {
  const state = document.getElementById('weatherState').value;
  const city  = document.getElementById('weatherCity').value;
  if (!state || !city) { toast(t('fieldRequired'), 'error'); return; }
  const coords = CITY_MAP[state]?.[city];
  if (!coords) { toast('City coordinates not found', 'error'); return; }
  const [lat, lon] = coords;
  const box = document.getElementById('weatherResult');
  box.innerHTML = `<div class="spinner-overlay"><div class="spinner"></div><p style="color:var(--text-muted)">Fetching live weather...</p></div>`;
  box.style.display = 'block';
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weathercode,feelslike_2m,visibility&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=4`;
    const res  = await fetch(url);
    const data = await res.json();
    const c    = data.current;
    const d    = data.daily;
    const icon = WMO_ICONS[c.weathercode] || '🌤️';
    const desc = WMO_DESC[c.weathercode] || 'Unknown';
    const days = ['Today', 'Tomorrow', 'Day 3'];
    const forecastCards = [1,2,3].map((i,idx) => {
      const fi = WMO_ICONS[d.weathercode[i]] || '🌤️';
      const fd = WMO_DESC[d.weathercode[i]] || '';
      return `<div class="forecast-card">
        <div class="forecast-day">${days[idx]}</div>
        <div class="forecast-icon">${fi}</div>
        <div class="forecast-temp">${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°</div>
        <div class="forecast-desc">${fd}</div>
      </div>`;
    }).join('');
    box.innerHTML = `
    <div class="result-box">
      <div class="weather-hero">
        <div class="weather-icon">${icon}</div>
        <div style="color:rgba(255,255,255,0.7);font-size:0.8rem;margin-bottom:4px">📍 ${city}, ${state}</div>
        <div class="weather-temp">${Math.round(c.temperature_2m)}°C</div>
        <div class="weather-desc">${desc}</div>
        <div class="weather-stats">
          <div class="weather-stat"><div class="weather-stat-label">${t('humidity')}</div><div class="weather-stat-value">${c.relative_humidity_2m}%</div></div>
          <div class="weather-stat"><div class="weather-stat-label">${t('windSpeed')}</div><div class="weather-stat-value">${c.wind_speed_10m} km/h</div></div>
          <div class="weather-stat"><div class="weather-stat-label">${t('feelsLike')}</div><div class="weather-stat-value">${Math.round(c.feelslike_2m||c.temperature_2m)}°C</div></div>
          <div class="weather-stat"><div class="weather-stat-label">${t('visibility')}</div><div class="weather-stat-value">${((c.visibility||10000)/1000).toFixed(1)} km</div></div>
        </div>
      </div>
      <h3 style="margin:20px 0 12px;font-weight:700">📅 ${t('forecast')}</h3>
      <div class="forecast-grid">${forecastCards}</div>
      <p style="font-size:0.75rem;color:var(--text-muted);margin-top:16px;text-align:right">📡 Source: Open-Meteo API · ${t('realTime')}</p>
    </div>`;
  } catch(e) {
    box.innerHTML = `<div class="empty-state"><div class="empty-icon">❌</div><h3>Failed to fetch weather</h3><p>Please check your internet connection and try again.</p></div>`;
  }
}

// ── INIT ──────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  // Load saved prefs
  const savedTheme = localStorage.getItem('kp_theme');
  const savedLang  = localStorage.getItem('kp_lang');
  if (savedTheme) { theme = savedTheme; document.documentElement.setAttribute('data-theme', theme); document.getElementById('themeBtn').textContent = theme==='dark'?'☀️':'🌙'; }
  if (savedLang)  { lang = savedLang; document.getElementById('langBtn').textContent = lang==='en'?'हिंदी':'English'; }

  // Build state selects
  ['cropState','marketState','pestState','schemeState','equipSearchState','equipRentState','equipViewState','equipReturnState','weatherState'].forEach(id => buildStateSelect(id, 'selectState'));
  buildCitySelect('weatherState','weatherCity');

  // Build equipment selects
  ['equipSearchType','equipRentType','equipViewType','equipReturnType'].forEach(id => {
    const sel = document.getElementById(id);
    if (sel) sel.innerHTML = `<option value="">-- Select Equipment --</option>` + EQUIPMENT_TYPES.map(e=>`<option>${e}</option>`).join('');
  });

  // Build symptom select
  const symSel = document.getElementById('diseaseSymptom');
  if (symSel) symSel.innerHTML = `<option value="">-- ${t('selectSymptom')} --</option>` + SYMPTOMS.map(s=>`<option>${s}</option>`).join('');

  // Build crop selects
  const fertCrop = document.getElementById('fertCrop');
  if (fertCrop) fertCrop.innerHTML = `<option value="">-- ${t('selectCrop')} --</option>` + CROPS_LIST.map(c=>`<option>${c}</option>`).join('');

  // Mobile hamburger
  document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('show');
  });
  document.getElementById('sidebarOverlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('show');
  });

  // Expense search
  document.getElementById('expSearch')?.addEventListener('input', e => renderTransactions(e.target.value));

  // Init dashboard
  navigate('dashboard');
  applyTranslations();
});
