# 🌾 KishanPortal

**KishanPortal** is a smart digital farming assistant built for Indian farmers. It started as a Java console application and has been expanded into a fully functional **web application** — no server or installation required.

---

## 🌟 Live Demo

> Open `kishan-portal-web/index.html` directly in any browser — no installation needed!

---

## 📸 Features

| Feature | Description |
|---|---|
| 🌤️ **Live Weather** | Real-time weather + 3-day forecast via Open-Meteo API |
| 🌱 **Crop Advisory** | Crop recommendations based on soil type, season & state |
| 🔬 **Disease Diagnosis** | Identify crop diseases from symptoms + treatment advice |
| 💰 **Expense Tracker** | Track farm income & expenses (saved in browser) |
| 📈 **Market Prices** | Mandi & MSP prices for 29 Indian states |
| 🌿 **Fertilizer & Seed** | NPK dosage + best seed variety recommendations |
| 🐛 **Pest Alerts** | State-wise pest alerts with control measures |
| 🚜 **Equipment Rental** | Token-based equipment queue management |
| 🏛️ **Farmer Schemes** | Eligibility check for 17+ govt schemes (PM-KISAN, KCC etc.) |

---

## 🗂️ Project Structure

```
KishanPortal4 (3)/
│
├── KishanPortal4/              ← Java Console Application
│   └── src/
│       ├── portal/
│       │   ├── KishanPortal.java      (Main app — 1133 lines)
│       │   ├── Crop.java
│       │   ├── Equipment.java
│       │   ├── DatabaseAccessible.java
│       │   ├── PortalFeature.java
│       │   ├── features/              (8 feature classes)
│       │   └── weather/
│       │       └── WeatherService.java
│       └── datastructures/
│           ├── LinkedList.java
│           ├── Queue.java
│           └── Stack.java
│
└── kishan-portal-web/          ← Web Application
    ├── index.html              (Main app — open in browser)
    ├── styles.css              (Design system)
    ├── app.js                  (All logic — 9 features)
    └── data/
        ├── crops.js            (60+ crop advisory entries)
        ├── diseases.js         (20 diseases + treatments)
        ├── fertilizers.js      (Fertilizer & seed data)
        └── portal-data.js      (Pests, prices, schemes)
```

---

## 🚀 How to Run the Web App

1. Download / clone this repository
2. Open the `kishan-portal-web/` folder
3. **Double-click `index.html`** — it opens in your browser instantly!

> ✅ No Node.js, no npm, no server needed.  
> 🌐 Weather feature requires an internet connection (uses Open-Meteo API — free, no key needed).

---

## ⚙️ Java App Setup

The original Java console app requires:

- **Java 11+**
- **MySQL** running on `localhost:3307`
- Database: `kishan_portal`
- Build with **IntelliJ IDEA** (`.iml` project files included)

> ⚠️ **Never commit real database passwords** to GitHub. The connection string in `KishanPortal.java` uses an empty password for local dev only.

---

## 🛠️ Tech Stack

### Java App
- Java 17 (console-based)
- MySQL via JDBC
- Custom data structures (LinkedList, Stack, Queue, CircularQueue)
- Open-Meteo API for weather

### Web App
- Pure HTML5 + CSS3 + Vanilla JavaScript
- Open-Meteo API (real-time weather)
- Browser `localStorage` (expense & equipment data)
- Google Fonts (Outfit)

---

## 🌍 Data Coverage

- **29 Indian States** — crop, price, pest and scheme data
- **30+ crops** — Wheat, Rice, Cotton, Mustard, Soybean, Maize and more
- **20 disease symptoms** — with chemical and organic treatments
- **40+ pest entries** — state-wise with severity levels
- **17 government schemes** — PM-KISAN, KCC, PMFBY, Rythu Bandhu, KALIA and more

---

## 📄 License

This project is open source and free to use for educational and agricultural purposes.

---

## 🙏 Acknowledgements

- [Open-Meteo](https://open-meteo.com/) — Free weather API
- ICAR, State Agriculture Departments — Crop & pest data reference
- Government of India — Farmer scheme information

---

*Made with ❤️ for Indian farmers — किसान भाइयों के लिए*
