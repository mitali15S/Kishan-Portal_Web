package portal.weather;

import java.net.http.*;
import java.net.URI;
import java.io.IOException;
import java.util.*;

/**
 * WeatherService
 * - Large built-in state->city->coordinates map (~29 states + UTs)
 * - No external JSON library used; parsing done with String ops
 * - Methods: getStates(), getCities(state), getCurrentWeather(city,state), get3DayForecast(city,state)
 */
public class WeatherService {
    private static final HttpClient client = HttpClient.newHttpClient();

    // State -> (City -> [lat, lon])
    private static final Map<String, Map<String, double[]>> stateCityCoordinates = Map.ofEntries(
            // ---------- 1 Andhra Pradesh ----------
            Map.entry("Andhra Pradesh", Map.of(
                    "Visakhapatnam", new double[]{17.6868, 83.2185},
                    "Vijayawada", new double[]{16.5062, 80.6480},
                    "Tirupati", new double[]{13.6288, 79.4192},
                    "Guntur", new double[]{16.3067, 80.4365},
                    "Kakinada", new double[]{16.9891, 82.2475}
            )),
            // ---------- 2 Arunachal Pradesh ----------
            Map.entry("Arunachal Pradesh", Map.of(
                    "Itanagar", new double[]{27.1004, 93.6167},
                    "Tawang", new double[]{27.5742, 91.8933},
                    "Pasighat", new double[]{28.0667, 95.3333},
                    "Ziro", new double[]{27.5940, 93.8280},
                    "Naharlagun", new double[]{27.0620, 93.6056}
            )),
            // ---------- 3 Assam ----------
            Map.entry("Assam", Map.of(
                    "Dispur", new double[]{26.2006, 92.9376},
                    "Guwahati", new double[]{26.1445, 91.7362},
                    "Dibrugarh", new double[]{27.4728, 94.9110},
                    "Silchar", new double[]{24.8333, 92.7789},
                    "Tezpur", new double[]{26.6333, 92.8000}
            )),
            // ---------- 4 Bihar ----------
            Map.entry("Bihar", Map.of(
                    "Patna", new double[]{25.5941, 85.1376},
                    "Gaya", new double[]{24.7955, 85.0077},
                    "Muzaffarpur", new double[]{26.1209, 85.3647},
                    "Bhagalpur", new double[]{25.2430, 87.0169},
                    "Darbhanga", new double[]{26.1542, 85.8918}
            )),
            // ---------- 5 Chhattisgarh ----------
            Map.entry("Chhattisgarh", Map.of(
                    "Raipur", new double[]{21.2514, 81.6296},
                    "Bhilai", new double[]{21.1898, 81.3500},
                    "Bilaspur", new double[]{22.0797, 82.1391},
                    "Korba", new double[]{22.3452, 82.6963},
                    "Jagdalpur", new double[]{19.0748, 82.0080}
            )),
            // ---------- 6 Goa ----------
            Map.entry("Goa", Map.of(
                    "Panaji", new double[]{15.4909, 73.8278},
                    "Margao", new double[]{15.2736, 73.9581},
                    "Vasco da Gama", new double[]{15.3860, 73.8440},
                    "Mapusa", new double[]{15.5910, 73.8087},
                    "Ponda", new double[]{15.4039, 74.0155}
            )),
            // ---------- 7 Gujarat ----------
            Map.entry("Gujarat", Map.of(
                    "Ahmedabad", new double[]{23.0225, 72.5714},
                    "Surat", new double[]{21.1702, 72.8311},
                    "Vadodara", new double[]{22.3072, 73.1812},
                    "Rajkot", new double[]{22.3039, 70.8022},
                    "Bhavnagar", new double[]{21.7645, 72.1519}
            )),
            // ---------- 8 Haryana ----------
            Map.entry("Haryana", Map.of(
                    "Gurgaon", new double[]{28.4595, 77.0266},
                    "Faridabad", new double[]{28.4089, 77.3178},
                    "Panipat", new double[]{29.3909, 76.9635},
                    "Ambala", new double[]{30.3782, 76.7767},
                    "Karnal", new double[]{29.6857, 76.9905}
            )),
            // ---------- 9 Himachal Pradesh ----------
            Map.entry("Himachal Pradesh", Map.of(
                    "Shimla", new double[]{31.1048, 77.1734},
                    "Manali", new double[]{32.2432, 77.1892},
                    "Dharamshala", new double[]{32.2190, 76.3234},
                    "Mandi", new double[]{31.7110, 76.9330},
                    "Solan", new double[]{30.9170, 77.1096}
            )),
            // ---------- 10 Jharkhand ----------
            Map.entry("Jharkhand", Map.of(
                    "Ranchi", new double[]{23.3441, 85.3096},
                    "Jamshedpur", new double[]{22.8046, 86.2029},
                    "Dhanbad", new double[]{23.7957, 86.4304},
                    "Bokaro", new double[]{23.6693, 86.1511},
                    "Hazaribagh", new double[]{23.9966, 85.3691}
            )),
            // ---------- 11 Karnataka ----------
            Map.entry("Karnataka", Map.of(
                    "Bengaluru", new double[]{12.9716, 77.5946},
                    "Mysuru", new double[]{12.2958, 76.6394},
                    "Mangaluru", new double[]{12.9141, 74.8560},
                    "Hubli", new double[]{15.3647, 75.1239},
                    "Belagavi", new double[]{15.8497, 74.4977}
            )),
            // ---------- 12 Kerala ----------
            Map.entry("Kerala", Map.of(
                    "Thiruvananthapuram", new double[]{8.5241, 76.9366},
                    "Kochi", new double[]{9.9312, 76.2673},
                    "Kozhikode", new double[]{11.2588, 75.7804},
                    "Thrissur", new double[]{10.5276, 76.2144},
                    "Alappuzha", new double[]{9.4981, 76.3388}
            )),
            // ---------- 13 Madhya Pradesh ----------
            Map.entry("Madhya Pradesh", Map.of(
                    "Bhopal", new double[]{23.2599, 77.4126},
                    "Indore", new double[]{22.7196, 75.8577},
                    "Gwalior", new double[]{26.2183, 78.1828},
                    "Jabalpur", new double[]{23.1815, 79.9864},
                    "Ujjain", new double[]{23.1765, 75.7885}
            )),
            // ---------- 14 Maharashtra ----------
            Map.entry("Maharashtra", Map.of(
                    "Mumbai", new double[]{19.0760, 72.8777},
                    "Pune", new double[]{18.5204, 73.8567},
                    "Nagpur", new double[]{21.1458, 79.0882},
                    "Nashik", new double[]{19.9975, 73.7898},
                    "Aurangabad", new double[]{19.8762, 75.3433}
            )),
            // ---------- 15 Manipur ----------
            Map.entry("Manipur", Map.of(
                    "Imphal", new double[]{24.8170, 93.9368},
                    "Thoubal", new double[]{24.6386, 94.0136},
                    "Churachandpur", new double[]{24.3333, 93.6667},
                    "Kakching", new double[]{24.4842, 93.9813},
                    "Ukhrul", new double[]{25.1266, 94.3601}
            )),
            // ---------- 16 Meghalaya ----------
            Map.entry("Meghalaya", Map.of(
                    "Shillong", new double[]{25.5788, 91.8933},
                    "Tura", new double[]{25.5142, 90.2026},
                    "Jowai", new double[]{25.4524, 92.1908},
                    "Baghmara", new double[]{25.2154, 90.6514},
                    "Nongpoh", new double[]{25.9025, 91.8769}
            )),
            // ---------- 17 Mizoram ----------
            Map.entry("Mizoram", Map.of(
                    "Aizawl", new double[]{23.1645, 92.9376},
                    "Lunglei", new double[]{22.8671, 92.7655},
                    "Champhai", new double[]{23.4567, 93.3255},
                    "Serchhip", new double[]{23.2930, 92.8460},
                    "Kolasib", new double[]{24.2236, 92.6789}
            )),
            // ---------- 18 Nagaland ----------
            Map.entry("Nagaland", Map.of(
                    "Kohima", new double[]{25.6751, 94.1086},
                    "Dimapur", new double[]{25.9063, 93.7274},
                    "Mokokchung", new double[]{26.3260, 94.5203},
                    "Wokha", new double[]{26.0974, 94.2585},
                    "Zunheboto", new double[]{26.0090, 94.5306}
            )),
            // ---------- 19 Odisha ----------
            Map.entry("Odisha", Map.of(
                    "Bhubaneswar", new double[]{20.2961, 85.8245},
                    "Cuttack", new double[]{20.4625, 85.8828},
                    "Rourkela", new double[]{22.2604, 84.8536},
                    "Sambalpur", new double[]{21.4669, 83.9812},
                    "Berhampur", new double[]{19.3149, 84.7941}
            )),
            // ---------- 20 Punjab ----------
            Map.entry("Punjab", Map.of(
                    "Amritsar", new double[]{31.6340, 74.8723},
                    "Ludhiana", new double[]{30.9010, 75.8573},
                    "Jalandhar", new double[]{31.3260, 75.5762},
                    "Patiala", new double[]{30.3398, 76.3869},
                    "Bathinda", new double[]{30.2100, 74.9455}
            )),
            // ---------- 21 Rajasthan ----------
            Map.entry("Rajasthan", Map.of(
                    "Jaipur", new double[]{26.9124, 75.7873},
                    "Jodhpur", new double[]{26.2389, 73.0243},
                    "Udaipur", new double[]{24.5854, 73.7125},
                    "Kota", new double[]{25.2138, 75.8648},
                    "Ajmer", new double[]{26.4499, 74.6399}
            )),
            // ---------- 22 Sikkim ----------
            Map.entry("Sikkim", Map.of(
                    "Gangtok", new double[]{27.3389, 88.6065},
                    "Namchi", new double[]{27.1630, 88.3630},
                    "Mangan", new double[]{27.5170, 88.5330},
                    "Geyzing", new double[]{27.2891, 88.2582},
                    "Rangpo", new double[]{27.1767, 88.5291}
            )),
            // ---------- 23 Tamil Nadu ----------
            Map.entry("Tamil Nadu", Map.of(
                    "Chennai", new double[]{13.0827, 80.2707},
                    "Coimbatore", new double[]{11.0168, 76.9558},
                    "Madurai", new double[]{9.9252, 78.1198},
                    "Tiruchirappalli", new double[]{10.7905, 78.7047},
                    "Salem", new double[]{11.6643, 78.1460}
            )),
            // ---------- 24 Telangana ----------
            Map.entry("Telangana", Map.of(
                    "Hyderabad", new double[]{17.3850, 78.4867},
                    "Warangal", new double[]{17.9784, 79.5941},
                    "Nizamabad", new double[]{18.6725, 78.0941},
                    "Khammam", new double[]{17.2473, 80.1514},
                    "Karimnagar", new double[]{18.4386, 79.1288}
            )),
            // ---------- 25 Tripura ----------
            Map.entry("Tripura", Map.of(
                    "Agartala", new double[]{23.8315, 91.2868},
                    "Udaipur", new double[]{23.5330, 91.4821},
                    "Dharmanagar", new double[]{24.3669, 92.1715},
                    "Kailasahar", new double[]{24.3216, 92.0167},
                    "Belonia", new double[]{23.2516, 91.4526}
            )),
            // ---------- 26 Uttar Pradesh ----------
            Map.entry("Uttar Pradesh", Map.of(
                    "Lucknow", new double[]{26.8467, 80.9462},
                    "Varanasi", new double[]{25.3176, 82.9739},
                    "Kanpur", new double[]{26.4499, 80.3319},
                    "Agra", new double[]{27.1767, 78.0081},
                    "Prayagraj", new double[]{25.4358, 81.8463}
            )),
            // ---------- 27 Uttarakhand ----------
            Map.entry("Uttarakhand", Map.of(
                    "Dehradun", new double[]{30.3165, 78.0322},
                    "Haridwar", new double[]{29.9457, 78.1642},
                    "Rishikesh", new double[]{30.0869, 78.2676},
                    "Nainital", new double[]{29.3919, 79.4542},
                    "Haldwani", new double[]{29.2183, 79.5126}
            )),
            // ---------- 28 West Bengal ----------
            Map.entry("West Bengal", Map.of(
                    "Kolkata", new double[]{22.5726, 88.3639},
                    "Siliguri", new double[]{26.7271, 88.3953},
                    "Durgapur", new double[]{23.5204, 87.3119},
                    "Asansol", new double[]{23.6739, 86.9524},
                    "Howrah", new double[]{22.5958, 88.2636}
            )),
            // ---------- 29 Jammu and Kashmir (treated as state entry to reach 29) ----------
            Map.entry("Jammu and Kashmir", Map.of(
                    "Srinagar", new double[]{34.0837, 74.7973},
                    "Jammu", new double[]{32.7266, 74.8570},
                    "Baramulla", new double[]{34.1989, 74.3566},
                    "Sopore", new double[]{34.2719, 74.4579},
                    "Anantnag", new double[]{33.7294, 75.1499}
            )),
            // ---------- Union Territories ----------
            Map.entry("Andaman and Nicobar Islands", Map.of(
                    "Port Blair", new double[]{11.6667, 92.7450},
                    "Havelock Island", new double[]{11.9644, 92.9956},
                    "Neil Island", new double[]{11.8482, 92.7758},
                    "Car Nicobar", new double[]{9.1525, 92.7796},
                    "Long Island", new double[]{12.0236, 92.7897}
            )),
            Map.entry("Chandigarh", Map.of(
                    "Chandigarh", new double[]{30.7333, 76.7794},
                    "Mohali", new double[]{30.7046, 76.7179},
                    "Panchkula", new double[]{30.6946, 76.8530},
                    "Dera Bassi", new double[]{30.5719, 76.6780},
                    "Kharar", new double[]{30.7107, 76.7080}
            )),
            Map.entry("Dadra and Nagar Haveli and Daman and Diu", Map.of(
                    "Daman", new double[]{20.4283, 72.8397},
                    "Diu", new double[]{20.7140, 70.9845},
                    "Silvassa", new double[]{20.2700, 73.0080},
                    "Vapi", new double[]{20.3714, 72.9046},
                    "Nani Daman", new double[]{20.3974, 72.8328}
            )),
            Map.entry("Delhi (UT)", Map.of(
                    "Delhi", new double[]{28.7041, 77.1025},
                    "New Delhi", new double[]{28.6139, 77.2090},
                    "Rohini", new double[]{28.7360, 77.1200},
                    "Saket", new double[]{28.5286, 77.2193},
                    "Dwarka", new double[]{28.6090, 77.0377}
            )),
            Map.entry("Jammu & Kashmir (UT)", Map.of( // variant entry for UT style users
                    "Srinagar", new double[]{34.0837, 74.7973},
                    "Jammu", new double[]{32.7266, 74.8570},
                    "Baramulla", new double[]{34.1989, 74.3566},
                    "Sopore", new double[]{34.2719, 74.4579},
                    "Anantnag", new double[]{33.7294, 75.1499}
            )),
            Map.entry("Ladakh", Map.of(
                    "Leh", new double[]{34.1526, 77.5770},
                    "Kargil", new double[]{34.5603, 76.1340},
                    "Padum", new double[]{33.5277, 76.4667},
                    "Sakti", new double[]{34.0333, 77.3333},
                    "Diskit", new double[]{34.4296, 77.6236}
            )),
            Map.entry("Lakshadweep", Map.of(
                    "Kavaratti", new double[]{10.5667, 72.6417},
                    "Agatti", new double[]{10.8170, 72.1655},
                    "Minicoy", new double[]{8.2833, 73.0167},
                    "Amini", new double[]{11.1483, 72.9667},
                    "Kadmat", new double[]{11.2700, 72.6567}
            )),
            Map.entry("Puducherry", Map.of(
                    "Puducherry", new double[]{11.9416, 79.8083},
                    "Karaikal", new double[]{10.9258, 79.8380},
                    "Mahe", new double[]{11.7066, 75.5246},
                    "Yanam", new double[]{16.7333, 82.2167},
                    "Villupuram", new double[]{11.9400, 79.4850}
            ))
    );

    // ---------- Public helpers ----------
    public static Set<String> getStates() {
        return stateCityCoordinates.keySet();
    }

    public static Set<String> getCities(String state) {
        Map<String, double[]> m = stateCityCoordinates.get(state);
        return (m == null) ? Collections.emptySet() : m.keySet();
    }

    // Current Weather (parses current_weather block)
    public static String getCurrentWeather(String city, String state) throws IOException, InterruptedException {
        double[] coords = getCoordinates(state, city);
        if (coords == null) return "City not found: " + city + " in " + state;

        String url = String.format(
                "https://api.open-meteo.com/v1/forecast?latitude=%f&longitude=%f&current_weather=true",
                coords[0], coords[1]
        );

        HttpRequest req = HttpRequest.newBuilder().uri(URI.create(url)).build();
        HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
        String body = res.body();
        return parseCurrent(body, city);
    }

    // 3-day forecast (daily values)
    public static String get3DayForecast(String city, String state) throws IOException, InterruptedException {
        double[] coords = getCoordinates(state, city);
        if (coords == null) return "City not found: " + city + " in " + state;

        String url = String.format(
                "https://api.open-meteo.com/v1/forecast?latitude=%f&longitude=%f&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&forecast_days=3&timezone=auto",
                coords[0], coords[1]
        );

        HttpRequest req = HttpRequest.newBuilder().uri(URI.create(url)).build();
        HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
        String body = res.body();
        return parse3DayForecast(body, city);
    }

    // ---------- Parsing helpers (crude string-based parsing) ----------

    // Parse current_weather block
    private static String parseCurrent(String json, String city) {
        // find "current_weather"
        int cw = json.indexOf("\"current_weather\"");
        if (cw == -1) return city + " → current weather not available";

        double temp = safeExtractDouble(json, "\"temperature\":", cw);
        double wind = safeExtractDouble(json, "\"windspeed\":", cw);
        double windDir = safeExtractDouble(json, "\"winddirection\":", cw);
        int code = (int) safeExtractDouble(json, "\"weathercode\":", cw);
        String time = safeExtractString(json, "\"time\":\"", "\"", cw);

        return String.format("%s → %s, Temperature: %.1f°C, Wind: %.1f km/h (%s°), Time: %s",
                city, weatherCodeToString(code), temp, wind, formatDegree(windDir), time);
    }

    // Parse daily 3-day forecast arrays
    private static String parse3DayForecast(String json, String city) {
        String[] dates = extractArray(json, "\"time\":[");
        String[] tmax = extractArray(json, "\"temperature_2m_max\":[");
        String[] tmin = extractArray(json, "\"temperature_2m_min\":[");
        String[] precip = extractArray(json, "\"precipitation_sum\":[");
        String[] codes = extractArray(json, "\"weathercode\":[");
        int days = Math.min(3, Math.min(Math.min(dates.length, tmax.length), Math.min(tmin.length, codes.length)));

        if (days == 0) return "3-day forecast not available for " + city;

        StringBuilder sb = new StringBuilder("3-Day Forecast for " + city + ":\n");
        for (int i = 0; i < days; i++) {
            String date = dates[i];
            String max = tmax[i];
            String min = tmin[i];
            String pr = (precip.length > i) ? precip[i] : "0";
            int code = tryParseInt(codes[i], -1);
            sb.append(String.format("  %s → %s, Max: %s°C, Min: %s°C, Precip: %s mm\n",
                    date, weatherCodeToString(code), max, min, pr));
        }
        return sb.toString();
    }

    // ---------- small utility extractors ----------
    private static double safeExtractDouble(String json, String key, int fromIndex) {
        int idx = json.indexOf(key, fromIndex);
        if (idx == -1) return Double.NaN;
        int start = idx + key.length();
        int end = findNext(json, start, ',', '}');
        String raw = json.substring(start, end).replaceAll("[^0-9+\\-Ee.]", "");
        try { return Double.parseDouble(raw); } catch (Exception e) { return Double.NaN; }
    }

    private static String safeExtractString(String json, String startToken, String endToken, int fromIndex) {
        int idx = json.indexOf(startToken, fromIndex);
        if (idx == -1) return "";
        idx += startToken.length();
        int end = json.indexOf(endToken, idx);
        if (end == -1) return json.substring(idx);
        return json.substring(idx, end);
    }

    // find next occurrence of any of the chars; returns json.length() if none found
    private static int findNext(String json, int start, char... anyOf) {
        int i = start;
        while (i < json.length()) {
            for (char c : anyOf) if (json.charAt(i) == c) return i;
            i++;
        }
        return json.length();
    }

    private static String[] extractArray(String json, String key) {
        int idx = json.indexOf(key);
        if (idx == -1) return new String[0];
        idx += key.length();
        int end = json.indexOf("]", idx);
        if (end == -1) return new String[0];
        String inside = json.substring(idx, end);
        // split by commas, but remove quotes and whitespace
        String[] parts = inside.split(",");
        for (int i = 0; i < parts.length; i++) {
            parts[i] = parts[i].trim().replaceAll("\"", "");
        }
        return parts;
    }

    private static int tryParseInt(String s, int def) {
        try { return Integer.parseInt(s.trim()); } catch (Exception e) { return def; }
    }

    private static String formatDegree(double d) {
        if (Double.isNaN(d)) return "?";
        return String.format("%.0f", d);
    }

    // Map WMO/OM weather code to emoji + string
    private static String weatherCodeToString(int code) {
        if (code == 0) return "☀️ Clear";
        if (code == 1 || code == 2 || code == 3) return "⛅ Partly cloudy";
        if (code == 45 || code == 48) return "🌫 Fog";
        if (code == 51 || code == 53 || code == 55) return "🌦 Drizzle";
        if (code == 61 || code == 63 || code == 65 || code == 80 || code == 81 || code == 82) return "🌧 Rain";
        if (code == 71 || code == 73 || code == 75 || code == 77 || code == 85 || code == 86) return "❄️ Snow";
        if (code == 95 || code == 96 || code == 99) return "⛈ Thunderstorm";
        return "🌍 Unknown";
    }

    // ---------- coordinates lookup ----------
    private static double[] getCoordinates(String state, String city) {
        Map<String, double[]> cities = stateCityCoordinates.get(state);
        if (cities == null) return null;
        return cities.get(city);
    }
}
