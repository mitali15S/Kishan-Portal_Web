package portal;

public class Crop {
    String soilType, season, cropName, state;
    double price;
    public Crop(String soilType, String season, String cropName, String state,double price) {
        this.soilType = soilType;
        this.season = season;
        this.cropName = cropName;
        this.state = state;
        this.price=price;
    }
    public String toString() {
        return "✅ Best crop for " + soilType + " soil in " + season + ": " + cropName +"\n"+
                "Estimated price of "+cropName+" in "+state+" : "+"₹"+price;
    }
}
