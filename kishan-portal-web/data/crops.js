const CROP_DATA = [
  // Punjab
  { state: "Punjab", soil: "Clay", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Best suited for irrigated plains. Apply DAP at sowing." },
  { state: "Punjab", soil: "Sandy", season: "Winter", crop: "Barley", price: 1900, water: "Low", duration: "100 days", tips: "Tolerates dry spells. Good for light sandy Punjab soils." },
  { state: "Punjab", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Needs waterlogged fields. Basmati varieties fetch premium prices." },
  { state: "Punjab", soil: "Clay", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Plant in rows with 60cm spacing for best yield." },
  { state: "Punjab", soil: "Loamy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Excellent oilseed crop for Punjab winters. Apply sulphur fertilizer." },
  { state: "Punjab", soil: "Sandy", season: "Summer", crop: "Sunflower", price: 6400, water: "Medium", duration: "95 days", tips: "Great kharif crop for sandy soils. Needs well-drained land." },

  // Maharashtra
  { state: "Maharashtra", soil: "Clay", season: "Monsoon", crop: "Cotton", price: 6600, water: "Medium", duration: "180 days", tips: "Black cotton soil of Vidarbha is ideal. Use BT Cotton seeds." },
  { state: "Maharashtra", soil: "Sandy", season: "Monsoon", crop: "Groundnut", price: 5800, water: "Low", duration: "105 days", tips: "Sandy loam best for groundnut. Apply gypsum at pegging stage." },
  { state: "Maharashtra", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Irrigated wheat in Maharashtra's Nashik and Pune regions." },
  { state: "Maharashtra", soil: "Clay", season: "Winter", crop: "Gram", price: 5440, water: "Low", duration: "100 days", tips: "Rabi pulse crop. Excellent for black clay soils." },
  { state: "Maharashtra", soil: "Loamy", season: "Monsoon", crop: "Soybean", price: 4300, water: "Medium", duration: "100 days", tips: "Major crop in Marathwada & Vidarbha. Inoculate seeds with Rhizobium." },
  { state: "Maharashtra", soil: "Sandy", season: "Summer", crop: "Watermelon", price: 1200, water: "Medium", duration: "75 days", tips: "Sandy soil gives sweetest watermelons. Use drip irrigation." },

  // Gujarat
  { state: "Gujarat", soil: "Sandy", season: "Monsoon", crop: "Groundnut", price: 5800, water: "Low", duration: "105 days", tips: "Gujarat is India's top groundnut state. Use certified seeds." },
  { state: "Gujarat", soil: "Clay", season: "Monsoon", crop: "Cotton", price: 6600, water: "Medium", duration: "180 days", tips: "Bt cotton in Saurashtra region. Well-drained field essential." },
  { state: "Gujarat", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Irrigated wheat with canal water in north Gujarat." },
  { state: "Gujarat", soil: "Sandy", season: "Summer", crop: "Sesame", price: 15000, water: "Low", duration: "80 days", tips: "High-value export crop. Gujarat is top sesame producer." },
  { state: "Gujarat", soil: "Loamy", season: "Monsoon", crop: "Castor", price: 6300, water: "Low", duration: "180 days", tips: "India produces 90% world castor. Gujarat is #1." },

  // Karnataka
  { state: "Karnataka", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Cauvery basin paddy. Use SRI method for 20% more yield." },
  { state: "Karnataka", soil: "Clay", season: "Monsoon", crop: "Cotton", price: 6600, water: "Medium", duration: "180 days", tips: "Northern Karnataka black soil ideal for cotton." },
  { state: "Karnataka", soil: "Sandy", season: "Summer", crop: "Sunflower", price: 6400, water: "Medium", duration: "95 days", tips: "Karnataka is India's top sunflower grower." },
  { state: "Karnataka", soil: "Loamy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Good rabi oilseed for northern Karnataka." },
  { state: "Karnataka", soil: "Clay", season: "Winter", crop: "Gram", price: 5440, water: "Low", duration: "100 days", tips: "Rabi pulse in northern districts like Bidar, Gulbarga." },

  // Tamil Nadu
  { state: "Tamil Nadu", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Cauvery & Palar delta paddy cultivation. Ponni variety preferred." },
  { state: "Tamil Nadu", soil: "Sandy", season: "Summer", crop: "Groundnut", price: 5800, water: "Low", duration: "105 days", tips: "Red sandy loam of Vellore, Krishnagiri ideal for groundnut." },
  { state: "Tamil Nadu", soil: "Loamy", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Grown in Salem and Dharmapuri. High hybrid seed adoption." },
  { state: "Tamil Nadu", soil: "Clay", season: "Winter", crop: "Lentil", price: 7000, water: "Low", duration: "100 days", tips: "Cool-season pulse. Ideal after paddy harvest." },

  // Andhra Pradesh
  { state: "Andhra Pradesh", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Krishna-Godavari delta. World-class paddy belt." },
  { state: "Andhra Pradesh", soil: "Sandy", season: "Monsoon", crop: "Groundnut", price: 5800, water: "Low", duration: "105 days", tips: "Rayalaseema sandy loam excellent for groundnut." },
  { state: "Andhra Pradesh", soil: "Loamy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Rabi oilseed crop in Prakasam and Kurnool." },

  // Haryana
  { state: "Haryana", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Haryana-Punjab wheat belt. HD-2967 and HD-3086 varieties." },
  { state: "Haryana", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Basmati varieties for premium markets." },
  { state: "Haryana", soil: "Sandy", season: "Winter", crop: "Barley", price: 1900, water: "Low", duration: "100 days", tips: "Barley in Sirsa, Bhiwani sandy areas." },
  { state: "Haryana", soil: "Loamy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Second most grown rabi crop in Haryana." },

  // Uttar Pradesh
  { state: "Uttar Pradesh", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "UP is India's #1 wheat state. Use PBW-343 variety." },
  { state: "Uttar Pradesh", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Eastern UP paddy fields. Jetour early variety recommended." },
  { state: "Uttar Pradesh", soil: "Loamy", season: "Winter", crop: "Potato", price: 1800, water: "Medium", duration: "90 days", tips: "Agra, Farrukhabad potato belt. Cold storage marketing." },
  { state: "Uttar Pradesh", soil: "Sandy", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Bundelkhand maize cultivation on sandy loam." },
  { state: "Uttar Pradesh", soil: "Clay", season: "Winter", crop: "Gram", price: 5440, water: "Low", duration: "100 days", tips: "Major rabi pulse in UP. Grows without irrigation." },

  // West Bengal
  { state: "West Bengal", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Bengal is India's top rice state. Gobindobhog is prized." },
  { state: "West Bengal", soil: "Loamy", season: "Winter", crop: "Potato", price: 1800, water: "Medium", duration: "90 days", tips: "Hooghly belt — largest potato area in India." },
  { state: "West Bengal", soil: "Sandy", season: "Summer", crop: "Jute", price: 4500, water: "High", duration: "120 days", tips: "WB produces 50% of India's jute. Alluvial plain." },

  // Bihar
  { state: "Bihar", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Gangetic plain wheat. Irrigated fields best." },
  { state: "Bihar", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Major kharif crop. Use hybrid varieties." },
  { state: "Bihar", soil: "Sandy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Rabi oilseed in Bihar. High oil content varieties." },
  { state: "Bihar", soil: "Loamy", season: "Winter", crop: "Lentil", price: 7000, water: "Low", duration: "100 days", tips: "Bihar lentil has GI tag (Masoor). Quality premium." },

  // Rajasthan
  { state: "Rajasthan", soil: "Sandy", season: "Monsoon", crop: "Bajra", price: 2500, water: "Low", duration: "80 days", tips: "Rajasthan is India's top bajra grower. Drought resistant." },
  { state: "Rajasthan", soil: "Sandy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Rajasthan produces 45% of India's mustard. Sarson variety." },
  { state: "Rajasthan", soil: "Clay", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Irrigated Chambal command area wheat." },
  { state: "Rajasthan", soil: "Loamy", season: "Monsoon", crop: "Jowar", price: 2900, water: "Low", duration: "120 days", tips: "South Rajasthan jowar cultivation. Coarse grain." },
  { state: "Rajasthan", soil: "Sandy", season: "Summer", crop: "Cumin", price: 25000, water: "Low", duration: "100 days", tips: "Rajasthan produces 80% of India's jeera. High value!" },

  // Madhya Pradesh
  { state: "Madhya Pradesh", soil: "Clay", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "MP's Malwa plateau — 'wheat bowl of Central India'." },
  { state: "Madhya Pradesh", soil: "Clay", season: "Winter", crop: "Gram", price: 5440, water: "Low", duration: "100 days", tips: "MP is #1 gram state. Chana in Sehore, Hoshangabad." },
  { state: "Madhya Pradesh", soil: "Loamy", season: "Monsoon", crop: "Soybean", price: 4300, water: "Medium", duration: "100 days", tips: "MP is India's soybean capital. Yellow Revolution state." },
  { state: "Madhya Pradesh", soil: "Sandy", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Vindhyan plateau maize in Chhindwara, Betul." },

  // Odisha
  { state: "Odisha", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Odisha has 100+ indigenous rice varieties. Swarna variety." },
  { state: "Odisha", soil: "Loamy", season: "Winter", crop: "Mustard", price: 5450, water: "Low", duration: "110 days", tips: "Rabi oilseed in Mayurbhanj, Sundargarh." },

  // Kerala
  { state: "Kerala", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Kerala red rice is famous. Pokkali salt-tolerant variety." },
  { state: "Kerala", soil: "Sandy", season: "Summer", crop: "Watermelon", price: 1200, water: "Medium", duration: "75 days", tips: "Sandy coastal soils support summer horticulture." },

  // Delhi
  { state: "Delhi", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Small farm peri-urban wheat in outer Delhi." },
  { state: "Delhi", soil: "Sandy", season: "Summer", crop: "Okra", price: 3500, water: "Medium", duration: "55 days", tips: "Vegetable crops near markets fetch good prices." },

  // Assam
  { state: "Assam", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Assam Brahmaputra valley paddy. Joha rice is fragrant." },
  { state: "Assam", soil: "Sandy", season: "Summer", crop: "Jute", price: 4500, water: "High", duration: "120 days", tips: "Floodplain jute in Dhubri, Goalpara, Barpeta." },

  // Himachal Pradesh
  { state: "Himachal Pradesh", soil: "Loamy", season: "Summer", crop: "Apple", price: 80000, water: "Medium", duration: "150 days", tips: "Shimla-Kullu apple belt. Highest quality fruit." },
  { state: "Himachal Pradesh", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Una, Mandi districts. Use PBW-343 variety." },

  // Uttarakhand
  { state: "Uttarakhand", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Terai belt wheat with Ganga canal irrigation." },
  { state: "Uttarakhand", soil: "Sandy", season: "Summer", crop: "Finger Millet (Ragi)", price: 3500, water: "Low", duration: "120 days", tips: "Mountain staple. Ragi in Garhwal, Kumaon hills." },

  // Jharkhand
  { state: "Jharkhand", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Rainfed paddy. Tank irrigation helps yield." },
  { state: "Jharkhand", soil: "Sandy", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Sandy uplands in Santhal Pargana." },

  // Chhattisgarh
  { state: "Chhattisgarh", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Rice bowl of central India. Dubraj and Lor varieties famous." },
  { state: "Chhattisgarh", soil: "Loamy", season: "Winter", crop: "Wheat", price: 2275, water: "Medium", duration: "120 days", tips: "Rabi season irrigated wheat in Chhattisgarh plains." },

  // Goa
  { state: "Goa", soil: "Sandy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Khazan fields (coastal wetlands). Khazaan paddy." },
  { state: "Goa", soil: "Loamy", season: "Summer", crop: "Cashew", price: 120000, water: "Low", duration: "180 days", tips: "Goa is famous for cashew. High export value." },

  // Telangana
  { state: "Telangana", soil: "Clay", season: "Monsoon", crop: "Cotton", price: 6600, water: "Medium", duration: "180 days", tips: "Red cotton of Warangal, Karimnagar." },
  { state: "Telangana", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Godavari and Krishna delta paddy." },
  { state: "Telangana", soil: "Sandy", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Rainfed maize in Nalgonda, Suryapet." },

  // Fallback generic entries for smaller states
  { state: "Arunachal Pradesh", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Hill paddy. Terrace farming in Arunachal valleys." },
  { state: "Manipur", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Loktak lake area paddy. Floating Phumdis farming." },
  { state: "Meghalaya", soil: "Loamy", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Jhumming (shifting cultivation) + terraced paddy." },
  { state: "Mizoram", soil: "Loamy", season: "Monsoon", crop: "Maize", price: 1850, water: "Medium", duration: "90 days", tips: "Jhum cultivation. Maize and ginger are major crops." },
  { state: "Nagaland", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Terraced hill paddy. Organic farming tradition." },
  { state: "Sikkim", soil: "Loamy", season: "Summer", crop: "Cardamom", price: 100000, water: "Medium", duration: "240 days", tips: "Sikkim is organic state. Large cardamom GI-tagged." },
  { state: "Tripura", soil: "Clay", season: "Monsoon", crop: "Rice", price: 2183, water: "High", duration: "140 days", tips: "Boro rice (winter rice) with tube-well irrigation." },
];
