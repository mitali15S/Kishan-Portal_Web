package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class CropAdvisoryFeature extends PortalFeature implements DatabaseAccessible {
    public CropAdvisoryFeature() { super("Crop Advisory"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.cropAdvisory(conn); }
}
