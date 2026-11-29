package portal;

import java.sql.Connection;

public abstract class PortalFeature {
    private final String name;
    protected PortalFeature(String name) { this.name = name; }
    public String getName() { return name; }
    public abstract void execute(Connection conn) throws Exception;

}
