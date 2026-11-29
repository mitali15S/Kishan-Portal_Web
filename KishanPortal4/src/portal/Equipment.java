package portal;

public class Equipment {
    String name, contact, location, state;
    public Equipment(String name, String contact, String location, String state) {
        this.name = name; this.contact = contact;
        this.location = location; this.state = state;
    }
    public String toString() {
        return name + " - Contact: " + contact + " - Location: " + location;
    }
}
