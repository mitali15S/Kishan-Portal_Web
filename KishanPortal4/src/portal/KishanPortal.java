package portal;

import datastructures.LinkedList;
import datastructures.Stack;
import datastructures.Queue;
import java.util.Map;
import java.util.HashMap;
import java.util.List;
import java.util.ArrayList;
import datastructures.CircularQueue;
import portal.features.*;
import portal.weather.WeatherService;
import portal.features.WeatherFeature;

import java.sql.*;
import java.util.*;

public class KishanPortal {

    private static Scanner sc = new Scanner(System.in);
    private static Stack<String> symptomHistory = new Stack<>();
    private static LinkedList<String> expenses = new LinkedList<>();
    private static Queue<String> alerts = new Queue<>();
    private static double totalIncome = 0, totalExpenses = 0;
    private static final int TOKEN_QUEUE_CAPACITY = 10;

    private static Map<String,CircularQueue<String>> equipmentWaitingQueues = new HashMap<>();

    // ====== FIXED OPTION LISTS (used for number-based menus) ======

    private static final String[] SOIL_TYPES = {"Clay", "Sandy", "Loamy"};

    private static final String[] SEASONS = {"Winter", "Monsoon", "Summer"};

    private static final String[] SYMPTOMS = {
            "Yellow leaves", "Brown spots", "Wilting", "White powder", "Black spots",
            "Curled leaves", "Stunted growth", "Purple leaves", "Holes in leaves", "Rust colored spots",
            "Mosaic pattern", "Root rot", "Stem rot", "Fruit rot", "Dry leaves",
            "Sticky leaves", "Yellow veins", "Gray mold", "Water soaked spots", "Leaf scorch"
    };

    private static final String[] EQUIPMENT_TYPES = {
            "Tractor", "Laser Land Leveler", "Thresher", "Rotavator", "Plough",
            "Harvester", "Tiller", "Sprayer", "Seeder"
    };

    private static final String[] CROPS = {
            "Wheat", "Gram", "Mustard", "Barley", "Lentil", "Potato", "Onion", "Garlic", "Coriander", "Cumin",
            "Maize", "Groundnut", "Green Gram (Moong)", "Black Gram (Urad)", "Sesame",
            "Sunflower", "Watermelon", "Muskmelon", "Cucumber", "Okra",
            "Rice", "Cotton", "Soybean", "Pigeon Pea (Tur)", "Bajra",
            "Jowar", "Finger Millet (Ragi)", "Castor", "Cowpea", "Foxtail Millet"
    };

    private static final String[] STATES = {
            "Punjab", "Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu",
            "Andhra Pradesh", "Haryana", "Uttar Pradesh", "West Bengal", "Bihar",
            "Rajasthan", "Madhya Pradesh", "Odisha", "Kerala", "Delhi",
            "Assam", "Himachal Pradesh", "Uttarakhand", "Jharkhand", "Chhattisgarh",
            "Goa", "Telangana", "Arunachal Pradesh", "Manipur", "Meghalaya",
            "Mizoram", "Nagaland", "Sikkim", "Tripura"
    };

    // ====== GENERIC NUMBERED-MENU HELPERS ======

    /** Reads a number from input, re-prompting until it's a valid integer between 1 and max (inclusive). */
    private static int readIndexChoice(int max) {
        while (true) {
            String input = sc.nextLine().trim();
            if (input.matches("\\d+")) {
                int idx = Integer.parseInt(input);
                if (idx >= 1 && idx <= max) {
                    return idx;
                }
            }
            System.out.print("❌ Invalid choice! Enter a number between 1 and " + max + ": ");
        }
    }

    /** Same as readIndexChoice, but also accepts 0 as a valid "extra option" (e.g. view history / go back). */
    private static int readIndexChoiceWithZero(int max) {
        while (true) {
            String input = sc.nextLine().trim();
            if (input.matches("\\d+")) {
                int idx = Integer.parseInt(input);
                if (idx >= 0 && idx <= max) {
                    return idx;
                }
            }
            System.out.print("❌ Invalid choice! Enter a number between 0 and " + max + ": ");
        }
    }

    /** Prints a numbered menu for the given options and returns the option the user picked. */
    private static String selectFromNumberedList(String title, String[] options) {
        System.out.println("\n" + title);
        for (int i = 0; i < options.length; i++) {
            System.out.println((i + 1) + ". " + options[i]);
        }
        System.out.print("Enter choice number: ");
        int idx = readIndexChoice(options.length);
        return options[idx - 1];
    }

    /** Same as selectFromNumberedList, but built from a dynamic list (e.g. distinct values fetched from DB). */
    private static String selectFromNumberedList(String title, List<String> options) {
        return selectFromNumberedList(title, options.toArray(new String[0]));
    }

    private static String selectState() {
        return selectFromNumberedList("📍 Select a State:", STATES);
    }

    // ====== TABLE PRINTING HELPER ======

    /** Prints a bordered ASCII table (+---+---+ style) for the given headers and rows. */
    private static void printTable(String[] headers, List<String[]> rows) {
        int cols = headers.length;
        int[] widths = new int[cols];

        for (int i = 0; i < cols; i++) {
            widths[i] = headers[i].length();
        }

        for (String[] row : rows) {
            for (int i = 0; i < cols; i++) {
                String val = (i < row.length && row[i] != null) ? row[i] : "";
                widths[i] = Math.max(widths[i], val.length());
            }
        }

        printTableSeparator(widths);
        printTableRow(headers, widths);
        printTableSeparator(widths);

        if (rows.isEmpty()) {
            System.out.println("(no data)");
        } else {
            for (String[] row : rows) {
                printTableRow(row, widths);
            }
        }

        printTableSeparator(widths);
    }

    private static void printTableSeparator(int[] widths) {
        StringBuilder sb = new StringBuilder("+");
        for (int w : widths) {
            sb.append("-".repeat(w + 2)).append("+");
        }
        System.out.println(sb);
    }

    private static void printTableRow(String[] row, int[] widths) {
        StringBuilder sb = new StringBuilder("|");
        for (int i = 0; i < widths.length; i++) {
            String val = (i < row.length && row[i] != null) ? row[i] : "";
            sb.append(" ").append(val).append(" ".repeat(widths[i] - val.length())).append(" |");
        }
        System.out.println(sb);
    }

    public static void main(String[] args) {
        System.out.println("🌾 Welcome to Kishan Portal 🌾");
        try (Connection conn = DriverManager.getConnection("jdbc:mysql://localhost:3307/kishan_portal", "root", "")) {
            Class.forName("com.mysql.cj.jdbc.Driver");

            while (true) {
                System.out.println("\n1. Login");
                System.out.println("2. Sign Up");
                System.out.print("Choose option: ");

                String input = sc.nextLine();

                // Check if input is a number
                if (!input.matches("\\d+")) {
                    System.out.println("❌ Please enter a valid number (1 or 2).");
                    continue;
                }

                int authChoice = Integer.parseInt(input);

                // Check valid choice
                if (authChoice != 1 && authChoice != 2) {
                    System.out.println("❌ Invalid choice! Please enter only 1 or 2.");
                    continue;
                }

                if (authChoice == 1) {
                    if (login(conn)) {
                        break;
                    } else {
                        System.out.println("❌ Login failed.");
                    }
                } else {
                    signup(conn);
                }
            }

            menu(conn);

        } catch (Exception e) {
            System.err.println("❌ Error: " + e.getMessage());
        }
    }

    private static void menu(Connection conn) throws Exception {
        CropAdvisoryFeature cropFeature = new CropAdvisoryFeature();
        DiseaseDiagnosisFeature diseaseFeature = new DiseaseDiagnosisFeature();
        ExpenseTrackerFeature expenseFeature = new ExpenseTrackerFeature();
        MarketPriceViewerFeature marketFeature = new MarketPriceViewerFeature();
        FertilizerSeedFeature fertFeature = new FertilizerSeedFeature();
        PestAlertsFeature pestFeature = new PestAlertsFeature();
        EquipmentRentalFeature equipFeature = new EquipmentRentalFeature();

        while (true) {
            System.out.println("\n1. Crop Advisory\n2. Disease Diagnosis\n3. Expense Tracker\n4. Market Prices\n5. Fertilizer & Seed\n6. Pest Alerts\n7. Equipment Rental\n8. Farmer Schemes\n9.Check Weather\n10.Logout");

            int choice;

            while (true) {
                System.out.print("Enter choice: ");

                if (sc.hasNextInt()) {
                    choice = sc.nextInt();
                    sc.nextLine();

                    if (choice >= 1 && choice <= 10) {
                        break;
                    } else {
                        System.out.println("❌ Please enter a valid choice (1-10).");
                    }

                } else {
                    System.out.println("❌ Invalid input! Enter numbers only.");
                    sc.nextLine();
                }
            }

            switch (choice) {
                case 1:
                    cropFeature.execute(conn);
                    break;
                case 2:
                    diseaseFeature.execute(conn);
                    break;
                case 3:
                    expenseFeature.execute(conn);
                    break;
                case 4:
                    marketFeature.execute(conn);
                    break;
                case 5:
                    fertFeature.execute(conn);
                    break;
                case 6:
                    pestFeature.execute(conn);
                    break;
                case 7:
                    equipFeature.execute(conn);
                    break;
                case 8:
                    new FarmerSchemesFeature().execute(conn);
                    break;
                case 9:
                    new WeatherFeature().execute(conn);
                    break;
                case 10:
                    System.out.println("🚪 Logged out. Goodbye!");
                    System.exit(0);
                default:
                    System.out.println("❌ Invalid option!");
            }
        }
    }

    // ====== AUTH ======

    private static boolean login(Connection conn) throws SQLException {

        String username;

        while (true) {
            System.out.print("👤 Username: ");
            username = sc.nextLine();

            if (Character.isDigit(username.charAt(0))) {
                System.out.println("❌ Username cannot start with a number. Try again.");
            } else {
                break;
            }
        }

        System.out.print("🔒 Password: ");
        String password = sc.nextLine();

        PreparedStatement ps = conn.prepareStatement(
                "SELECT id FROM users WHERE username=? AND password=?");

        ps.setString(1, username);
        ps.setString(2, password);

        ResultSet rs = ps.executeQuery();

        if (rs.next()) {
            System.out.println("✅ Login successful. Welcome " + username + "!");
            return true;
        } else {
            System.out.println("❌ Invalid credentials.");
            return false;
        }
    }

    public static void signup(Connection conn) {
        try {

            Scanner sc = new Scanner(System.in);

            // Username
            String username;
            while (true) {
                System.out.print("Enter Username: ");
                username = sc.nextLine();

                boolean valid = true;

                for (int i = 0; i < username.length(); i++) {
                    if (Character.isDigit(username.charAt(i))) {
                        valid = false;
                        break;
                    }
                }

                if (valid) {
                    break;
                } else {
                    System.out.println("❌ Username cannot contain numbers.");
                }
            }

            // Password
            String password;

            while (true) {
                System.out.print("Enter Password: ");
                password = sc.nextLine();

                // Check password length
                if (password.length() < 8) {
                    System.out.println("❌ Password must be at least 8 characters.");
                    continue;
                }

                // Check for at least one special character
                boolean special = false;

                for (int i = 0; i < password.length(); i++) {
                    char ch = password.charAt(i);

                    if (!Character.isLetterOrDigit(ch)) {
                        special = true;
                        break;
                    }
                }

                if (!special) {
                    System.out.println("❌ Password must contain at least one special character. \n Example is @, #, $, %, &, *, !, _ etc...");
                    continue;
                }

                break;
            }

            // Full Name
            String name;
            while (true) {
                System.out.print("Enter Full Name: ");
                name = sc.nextLine();

                boolean valid = true;

                for (int i = 0; i < name.length(); i++) {
                    if (Character.isDigit(name.charAt(i))) {
                        valid = false;
                        break;
                    }
                }

                if (valid) {
                    break;
                } else {
                    System.out.println("❌ Full Name cannot contain numbers.");
                }
            }

            // Email — must contain exactly one '@', have text before it, and end with @gmail.com
            String email;
            while (true) {
                System.out.print("Enter Email: ");
                email = sc.nextLine();

                long atCount = email.chars().filter(c -> c == '@').count();

                if (atCount == 0) {
                    System.out.println("❌ Email must contain an '@' symbol.");
                    continue;
                }

                if (atCount > 1) {
                    System.out.println("❌ Email cannot contain more than one '@' symbol.");
                    continue;
                }

                String localPart = email.substring(0, email.indexOf('@'));

                if (localPart.isEmpty()) {
                    System.out.println("❌ Email must have characters before the '@' symbol.");
                    continue;
                }

                if (!email.endsWith("@gmail.com")) {
                    System.out.println("❌ Enter a valid Gmail address (must end with @gmail.com).");
                    continue;
                }

                break;
            }

            // Mobile Number
            String mobile;

            while (true) {
                System.out.print("Enter Mobile Number: ");
                mobile = sc.nextLine();

                // Check length
                if (mobile.length() != 10) {
                    System.out.println("❌ Mobile number must be exactly 10 digits.");
                    continue;
                }

                // Check all characters are digits
                boolean valid = true;
                for (int i = 0; i < mobile.length(); i++) {
                    if (!Character.isDigit(mobile.charAt(i))) {
                        valid = false;
                        break;
                    }
                }

                if (!valid) {
                    System.out.println("❌ Mobile number must contain only digits.");
                    continue;
                }

                // First digit should be 6,7,8 or 9
                char first = mobile.charAt(0);
                if (first != '6' && first != '7' && first != '8' && first != '9') {
                    System.out.println("❌ Mobile number must start with 6, 7, 8 or 9.");
                    continue;
                }

                break;
            }

            long mobileNo = Long.parseLong(mobile);

            PreparedStatement stmt = conn.prepareStatement(
                    "INSERT INTO users(username, password, name, email, mobile_no) VALUES(?,?,?,?,?)"
            );

            stmt.setString(1, username);
            stmt.setString(2, password);
            stmt.setString(3, name);
            stmt.setString(4, email);
            stmt.setLong(5, mobileNo);

            stmt.executeUpdate();

            System.out.println("✅ User registered successfully!");

        } catch (SQLIntegrityConstraintViolationException e) {
            System.out.println("❌ Username or Email already exists.");
        } catch (Exception e) {
            System.out.println("Signup error: " + e.getMessage());
        }
    }

    // ====== FEATURE METHODS ======

    public static void cropAdvisory(Connection conn) throws SQLException {
        String soil = selectFromNumberedList("Select Soil Type:", SOIL_TYPES);
        String season = selectFromNumberedList("Select Season:", SEASONS);
        String state = selectState();

        PreparedStatement ps = conn.prepareStatement("select crop_name from crops where soil_type=? and season=? and state=?");
        ps.setString(1, soil);
        ps.setString(2, season);
        ps.setString(3, state);
        ResultSet rs = ps.executeQuery();

        PreparedStatement ps2 = conn.prepareStatement("select crop_name from crops where soil_type=? and season=? and state=?");
        ps2.setString(1, soil);
        ps2.setString(2, season);
        ps2.setString(3, state);
        ResultSet rs2 = ps2.executeQuery();

        String crop1 = "";
        if (rs.next()) {
            crop1 = rs.getString("crop_name");
        } else {
            System.out.println("❌ No crop found.");
        }

        PreparedStatement ps1 = conn.prepareStatement("SELECT price FROM prices WHERE region=? and crop_name=?");
        ps1.setString(2, crop1);
        ps1.setString(1, state);
        ResultSet rs1 = ps1.executeQuery();

        double price = 0;
        if (rs1.next()) {
            price = rs1.getDouble("price");
        }

        if (rs2.next()) {
            Crop crop = new Crop(soil, season, crop1, state, price);

            List<String[]> rows = new ArrayList<>();
            rows.add(new String[]{crop1, soil, season, state, String.format("₹%.2f", price)});
            printTable(new String[]{"Crop", "Soil Type", "Season", "State", "Price"}, rows);
        }
    }

    public static void diseaseDiagnosis(Connection conn) throws SQLException {
        System.out.println("Select Symptom (or 0 to view history):");
        for (int i = 0; i < SYMPTOMS.length; i++) {
            System.out.println((i + 1) + ". " + SYMPTOMS[i]);
        }
        System.out.print("Enter choice number: ");
        int choice = readIndexChoiceWithZero(SYMPTOMS.length);

        if (choice == 0) {
            if (symptomHistory.isEmpty()) {
                System.out.println("📜 No symptom history.");
            } else {
                symptomHistory.display();
            }
            return;
        }

        String symptom = SYMPTOMS[choice - 1];

        symptomHistory.push(symptom);
        PreparedStatement ps = conn.prepareStatement("SELECT disease_name, treatment FROM diseases WHERE symptom LIKE ?");
        ps.setString(1, "%" + symptom + "%");
        ResultSet rs = ps.executeQuery();

        if (rs.next()) {
            List<String[]> rows = new ArrayList<>();
            rows.add(new String[]{rs.getString("disease_name"), rs.getString("treatment")});
            printTable(new String[]{"Disease", "Treatment"}, rows);
        } else {
            System.out.println("❌ No match found.");
        }
    }

    public static void expenseTracker(Connection conn) throws SQLException {
        while (true) {
            System.out.println("1. Add Expense\n2. Add Income\n3. View Summary\n4. View All Transaction\n5.Search Transaction\n6.Delete Transaction\n7. Back");
            String input;
            int choice;

            while (true) {
                System.out.print("Enter Choice: ");
                input = sc.nextLine();

                boolean valid = true;

                for (int i = 0; i < input.length(); i++) {
                    if (!Character.isDigit(input.charAt(i))) {
                        valid = false;
                        break;
                    }
                }

                if (!valid) {
                    System.out.println("❌ Enter numbers only.");
                    continue;
                }

                choice = Integer.parseInt(input);

                if (choice >= 1 && choice <= 7) {
                    break;
                } else {
                    System.out.println("❌ Please enter a choice between 1 and 7.");
                }
            }

            if (choice == 1) {
                String desc;

                while (true) {
                    System.out.print("Expense Description: ");
                    desc = sc.nextLine();

                    boolean valid = true;

                    for (int i = 0; i < desc.length(); i++) {
                        char ch = desc.charAt(i);

                        if (!Character.isLetter(ch) && ch != ' ') {
                            valid = false;
                            break;
                        }
                    }

                    if (valid && !desc.isEmpty()) {
                        break;
                    } else {
                        System.out.println("❌ Description should contain only letters.");
                    }
                }
                double amt;

                while (true) {
                    System.out.print("Amount: ₹");
                    String amount = sc.nextLine();

                    try {
                        amt = Double.parseDouble(amount);

                        if (amt > 0) {
                            break;
                        } else {
                            System.out.println("❌ Amount must be greater than 0.");
                        }

                    } catch (Exception e) {
                        System.out.println("❌ Enter numbers only.");
                    }
                }
                expenses.add(desc + ": ₹" + amt);
                totalExpenses += amt;
                storeTransaction(conn, desc, amt, "expense");
            } else if (choice == 2) {
                double amt;

                while (true) {
                    System.out.print("Amount: ₹");
                    String amount = sc.nextLine();

                    try {
                        amt = Double.parseDouble(amount);

                        if (amt > 0) {
                            break;
                        } else {
                            System.out.println("❌ Amount must be greater than 0.");
                        }

                    } catch (Exception e) {
                        System.out.println("❌ Enter numbers only.");
                    }
                }
                totalIncome += amt;
                storeTransaction(conn, "Income", amt, "income");
            } else if (choice == 3) {
                List<String[]> rows = new ArrayList<>();
                rows.add(new String[]{"Income", String.format("₹%.2f", totalIncome)});
                rows.add(new String[]{"Expenses", String.format("₹%.2f", totalExpenses)});
                rows.add(new String[]{"Net", String.format("₹%.2f", (totalIncome - totalExpenses))});
                printTable(new String[]{"Type", "Amount"}, rows);
            } else if (choice == 4) {

                PreparedStatement ps =
                        conn.prepareStatement("SELECT * FROM expenses");

                ResultSet rs = ps.executeQuery();

                List<String[]> rows = new ArrayList<>();
                while (rs.next()) {
                    rows.add(new String[]{
                            String.valueOf(rs.getInt("id")),
                            rs.getString("description"),
                            String.format("₹%.2f", rs.getDouble("amount")),
                            rs.getString("type"),
                            String.valueOf(rs.getDate("date"))
                    });
                }
                printTable(new String[]{"ID", "Description", "Amount", "Type", "Date"}, rows);
            } else if (choice == 5) {

                System.out.print("Enter Description: ");
                String desc = sc.nextLine();

                PreparedStatement ps =
                        conn.prepareStatement("SELECT * FROM expenses WHERE description LIKE ?");

                ps.setString(1, "%" + desc + "%");

                ResultSet rs = ps.executeQuery();

                List<String[]> rows = new ArrayList<>();
                while (rs.next()) {
                    rows.add(new String[]{
                            String.valueOf(rs.getInt("id")),
                            rs.getString("description"),
                            String.format("₹%.2f", rs.getDouble("amount")),
                            rs.getString("type"),
                            String.valueOf(rs.getDate("date"))
                    });
                }

                if (rows.isEmpty()) {
                    System.out.println("❌ No Transaction Found.");
                } else {
                    printTable(new String[]{"ID", "Description", "Amount", "Type", "Date"}, rows);
                }
            } else if (choice == 6) {
                PreparedStatement p = conn.prepareStatement("SELECT * FROM expenses");
                ResultSet r = p.executeQuery();

                List<String[]> rows = new ArrayList<>();
                while (r.next()) {
                    rows.add(new String[]{String.valueOf(r.getInt("ID")), r.getString("description")});
                }
                printTable(new String[]{"ID", "Description"}, rows);

                String idInput;
                int id;

                while (true) {
                    System.out.print("Enter Transaction ID: ");
                    idInput = sc.nextLine();

                    boolean valid = true;

                    for (int i = 0; i < idInput.length(); i++) {
                        if (!Character.isDigit(idInput.charAt(i))) {
                            valid = false;
                            break;
                        }
                    }

                    if (!valid || idInput.isEmpty()) {
                        System.out.println("❌ Please enter a valid Transaction ID.");
                        continue;
                    }

                    id = Integer.parseInt(idInput);

                    if (id > 0) {
                        break;
                    } else {
                        System.out.println("❌ Transaction ID must be greater than 0.");
                    }
                }

                PreparedStatement ps =
                        conn.prepareStatement("DELETE FROM expenses WHERE id=?");

                ps.setInt(1, id);

                if (ps.executeUpdate() > 0)
                    System.out.println("Transaction Deleted Successfully.");
                else
                    System.out.println("Transaction Not Found.");
            } else if (choice == 7) {
                return;
            } else {
                System.out.println("Enter valid choice(1-7)");
            }
        }
    }

    public static void storeTransaction(Connection conn, String desc, double amt, String type) throws SQLException {
        PreparedStatement ps = conn.prepareStatement("INSERT INTO expenses (description, amount, type, date) VALUES (?, ?, ?, NOW())");
        ps.setString(1, desc);
        ps.setDouble(2, amt);
        ps.setString(3, type);
        ps.executeUpdate();
        System.out.println("✅ " + type + " recorded.");
    }

    public static void marketPriceViewer(Connection conn) throws SQLException {

        String region = selectState();

        PreparedStatement ps = conn.prepareStatement(
                "SELECT crop_name, price FROM prices WHERE region=?");
        ps.setString(1, region);
        ResultSet rs = ps.executeQuery();

        List<String[]> rows = new ArrayList<>();
        Queue<String> queue = new Queue<>();

        while (rs.next()) {
            String cropName = rs.getString("crop_name");
            double price = rs.getDouble("price");
            queue.enqueue(cropName + " : ₹" + price);
            rows.add(new String[]{cropName, String.format("₹%.2f", price)});
        }

        if (rows.isEmpty()) {
            System.out.println("❌ No prices found for this state.");
            return;
        }

        printTable(new String[]{"Crop Name", "Price"}, rows);
    }

    public static void fertilizerSeedSuggestions(Connection conn) throws SQLException {
        String crop = selectFromNumberedList("Select Crop:", CROPS);

        PreparedStatement p1 = conn.prepareStatement("SELECT DISTINCT soil_type FROM fertilizerseedssuggestions WHERE crop_name = ?");
        p1.setString(1, crop);
        ResultSet r1 = p1.executeQuery();

        List<String> soilOptions = new ArrayList<>();
        while (r1.next()) {
            soilOptions.add(r1.getString("soil_type"));
        }

        if (soilOptions.isEmpty()) {
            System.out.println("❌ No suggestions available for this crop.");
            return;
        }

        String soiltype = selectFromNumberedList("Select Soil Type:", soilOptions);

        PreparedStatement p2 = conn.prepareStatement("SELECT DISTINCT season FROM fertilizerseedssuggestions WHERE soil_type=? AND crop_name=?");
        p2.setString(1, soiltype);
        p2.setString(2, crop);
        ResultSet r2 = p2.executeQuery();

        List<String> seasonOptions = new ArrayList<>();
        while (r2.next()) {
            seasonOptions.add(r2.getString("season"));
        }

        if (seasonOptions.isEmpty()) {
            System.out.println("❌ No suggestions available for this soil type.");
            return;
        }

        String season = selectFromNumberedList("Select Season:", seasonOptions);

        PreparedStatement p3 = conn.prepareStatement("SELECT DISTINCT fertilizer,seed_type FROM fertilizerseedssuggestions WHERE soil_type=? AND crop_name=? AND Season=?");
        p3.setString(1, soiltype);
        p3.setString(2, crop);
        p3.setString(3, season);
        ResultSet r3 = p3.executeQuery();

        if (r3.next()) {
            List<String[]> rows = new ArrayList<>();
            rows.add(new String[]{crop, soiltype, season, r3.getString("fertilizer"), r3.getString("seed_type")});
            printTable(new String[]{"Crop", "Soil Type", "Season", "Fertilizer", "Seed"}, rows);
        } else {
            System.out.println("❌ No suggestions.");
        }
    }

    public static void pestAlertSystem(Connection conn) throws SQLException {
        String region = selectState();

        PreparedStatement ps = conn.prepareStatement("SELECT pest_name, crop_affected, suggested_action FROM pest_alerts WHERE region=?");
        ps.setString(1, region);
        ResultSet rs = ps.executeQuery();

        List<String[]> rows = new ArrayList<>();
        Queue<String> alertQ = new Queue<>();

        while (rs.next()) {
            String pest = rs.getString("pest_name");
            String cropAffected = rs.getString("crop_affected");
            String action = rs.getString("suggested_action");

            alertQ.enqueue("• " + pest + " in " + cropAffected);
            alertQ.enqueue("• Action: " + action);

            rows.add(new String[]{pest, cropAffected, action});
        }

        if (rows.isEmpty()) {
            System.out.println("✅ No alerts.");
            return;
        }

        printTable(new String[]{"Pest Name", "Crop Affected", "Suggested Action"}, rows);
    }

    public static void equipmentRental(Connection conn) throws SQLException {
        while (true) {
            System.out.print("""
                    ========================================
                               🚜 EQUIPMENT RENTAL
                    ========================================
                    
                    1. Search Equipment
                    2. Rent Equipment 
                    3. View Waiting Queue 
                    4. Return Equipment
                    5. Back
                    
                    ========================================
                    Enter your choice:
                    """);
            int choice;

            while (true) {
                if (sc.hasNextInt()) {
                    choice = sc.nextInt();
                    sc.nextLine();

                    if (choice >= 1 && choice <= 5) {
                        break;
                    } else {
                        System.out.println("❌ Please enter a valid choice (1-5).");
                    }

                } else {
                    System.out.println("❌ Invalid input! Enter numbers only.");
                    sc.nextLine();
                }
            }

            switch (choice) {
                case 1:
                    searchEquipment(conn);
                    break;
                case 2:
                    rentEquipment(conn);
                    break;
                case 3:
                    viewEquipmentWaitingQueue();
                    break;
                case 4:
                    returnEquipment(conn);
                    break;
                case 5:
                    return;
                default:
                    System.out.println("❌ Invalid option!");
            }
        }
    }

    private static void searchEquipment(Connection conn) throws SQLException {
        String equipment = selectFromNumberedList("Select Equipment:", EQUIPMENT_TYPES);
        String state = selectState();

        PreparedStatement ps = conn.prepareStatement("SELECT equipment_name, contact, location FROM equipment WHERE equipment_type=? and state=?");
        ps.setString(1, equipment);
        ps.setString(2, state);
        ResultSet rs = ps.executeQuery();

        List<String[]> rows = new ArrayList<>();
        List<Equipment> found = new ArrayList<>();
        while (rs.next()) {
            Equipment eq = new Equipment(rs.getString("equipment_name"), rs.getString("contact"), rs.getString("location"), state);
            found.add(eq);
            rows.add(new String[]{rs.getString("equipment_name"), rs.getString("contact"), rs.getString("location"), state});
        }

        if (rows.isEmpty()) {
            System.out.println("❌ No equipment found. You can join the waiting queue instead (option 2) to get a token for when one becomes available.");
            return;
        }

        printTable(new String[]{"Equipment Name", "Contact", "Location", "State"}, rows);
    }

    private static String equipmentQueueKey(String equipment, String state) {
        return (equipment.trim() + "|" + state.trim()).toLowerCase();
    }

    private static void loadEquipmentQueuesFromDB(Connection conn) throws SQLException {
        PreparedStatement ps = conn.prepareStatement(
                "SELECT equipment, name, state FROM equipmentrentalqueue ORDER BY id ASC");
        ResultSet rs = ps.executeQuery();

        while (rs.next()) {
            String equipment = rs.getString("equipment");
            String state = rs.getString("state");
            String name = rs.getString("name");
            String key = equipmentQueueKey(equipment, state);

            CircularQueue<String> queue = equipmentWaitingQueues
                    .computeIfAbsent(key, k -> new CircularQueue<>(TOKEN_QUEUE_CAPACITY));

            if (!queue.isFull()) {
                queue.enqueue(name);
            } else {
                System.out.println("⚠️ Skipped restoring token for " + name +
                        " (" + equipment + ", " + state + ") — queue capacity exceeded.");
            }
        }
    }

    private static void rentEquipment(Connection conn) throws SQLException {

        String equipment = selectFromNumberedList("Select Equipment:", EQUIPMENT_TYPES);
        String state = selectState();

        String key = equipmentQueueKey(equipment, state);
        CircularQueue<String> queue = equipmentWaitingQueues.computeIfAbsent(key, k -> new CircularQueue<>(TOKEN_QUEUE_CAPACITY));

        if (queue.isFull()) {
            System.out.println("❌ Waiting queue is full (max " + TOKEN_QUEUE_CAPACITY + " tokens). Please try again later.");
            return;
        }

        System.out.print("Enter your name for the token: ");
        String farmerName = sc.nextLine();

        // DB write first — only touch the in-memory queue if the insert succeeds
        PreparedStatement ps = conn.prepareStatement(
                "INSERT INTO equipmentrentalqueue (equipment, name, state) VALUES (?, ?, ?)");
        ps.setString(1, equipment);
        ps.setString(2, farmerName);
        ps.setString(3, state);
        ps.executeUpdate();

        queue.enqueue(farmerName);
        System.out.println("✅ Token issued to " + farmerName + " for " + equipment + " in " + state +
                " (position " + queue.size() + " of " + TOKEN_QUEUE_CAPACITY + ").");
    }

    private static void viewEquipmentWaitingQueue() {
        String equipment = selectFromNumberedList("Select Equipment:", EQUIPMENT_TYPES);
        String state = selectState();

        String key = equipmentQueueKey(equipment, state);
        CircularQueue<String> queue = equipmentWaitingQueues.get(key);

        if (queue == null || queue.isEmpty()) {
            System.out.println("📭 No one is currently waiting for " + equipment + " in " + state + ".");
            return;
        }

        System.out.println("🎫 Waiting tokens for " + equipment + " in " + state + ":");
        // NOTE: CircularQueue.display() is defined in the datastructures package;
        // converting its internal listing to a bordered table would need a change there too.
        queue.display();
    }

    private static void returnEquipment(Connection conn) throws SQLException {
        String equipment = selectFromNumberedList("Select Equipment:", EQUIPMENT_TYPES);
        String state = selectState();

        String key = equipmentQueueKey(equipment, state);
        CircularQueue<String> queue = equipmentWaitingQueues.get(key);

        if (queue == null || queue.isEmpty()) {
            System.out.println("📭 No farmers are waiting for " + equipment + " in " + state + ".");
            return;
        }

        // Find the oldest row for this equipment/state so DB and memory dequeue the same person
        PreparedStatement findOldest = conn.prepareStatement(
                "SELECT id FROM equipmentrentalqueue WHERE equipment=? AND state=? ORDER BY id ASC LIMIT 1");
        findOldest.setString(1, equipment);
        findOldest.setString(2, state);
        ResultSet rs = findOldest.executeQuery();

        if (rs.next()) {
            int oldestId = rs.getInt("id");
            PreparedStatement del = conn.prepareStatement("DELETE FROM equipmentrentalqueue WHERE id=?");
            del.setInt(1, oldestId);
            del.executeUpdate();
        }

        String served = queue.dequeue();
        System.out.println("✅ Equipment returned! It is now assigned to: " + served);

        if (!queue.isEmpty()) {
            System.out.println("👉 Next in line: " + queue.peekFront());
        }
    }

    public static void farmerSchemes(Connection conn) throws SQLException {
        double income;

        while (true) {
            System.out.print("Enter your annual income: ₹");
            String input = sc.nextLine();

            try {
                income = Double.parseDouble(input);

                if (income < 0) {
                    System.out.println("❌ Income cannot be negative.");
                    continue;
                }

                break;

            } catch (NumberFormatException e) {
                System.out.println("❌ Please enter a valid income.");
            }
        }

        String region = selectState();

        PreparedStatement ps = conn.prepareStatement(
                "SELECT schemeName, description FROM schemes " +
                        "WHERE minIncome <= ? AND maxIncome >= ? " +
                        "AND (state IS NULL OR state = ?)"
        );

        ps.setDouble(1, income);
        ps.setDouble(2, income);
        ps.setString(3, region);

        ResultSet rs = ps.executeQuery();

        List<String[]> rows = new ArrayList<>();
        int count = 1;
        while (rs.next()) {
            rows.add(new String[]{String.valueOf(count++), rs.getString("schemeName"), rs.getString("description")});
        }

        if (rows.isEmpty()) {
            System.out.println("❌ No suitable schemes found.");
            return;
        }

        printTable(new String[]{"#", "Scheme Name", "Description"}, rows);
    }

}