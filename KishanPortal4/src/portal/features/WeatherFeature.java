package portal.features;

import portal.PortalFeature;
import portal.weather.WeatherService;

import java.sql.Connection;
import java.util.Scanner;

public class WeatherFeature extends PortalFeature {
    public WeatherFeature() { super("Weather Info"); }

    @Override
    public void execute(Connection conn) throws Exception {
        Scanner sc = new Scanner(System.in);

        // Step 1: Select State
        System.out.println("Available States:");
        for (String state : WeatherService.getStates()) {
            System.out.print(state + " | ");
        }
        System.out.print("\nEnter State name: ");
        String state = sc.nextLine();

        // Step 2: Select City
        System.out.println("\nAvailable Cities in " + state + ":");
        for (String city : WeatherService.getCities(state)) {
            System.out.print(city + " | ");
        }
        System.out.print("\nEnter City name: ");
        String city = sc.nextLine();

        // Step 3: Show Weather
        String currentWeather = WeatherService.getCurrentWeather(city, state);
        String forecast = WeatherService.get3DayForecast(city, state);

        System.out.println("\n🌤 Current Weather: \n" + currentWeather);
        System.out.println("\n📅 3-Day Forecast: \n" + forecast);
    }
}
