package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class PestAlertsFeature extends PortalFeature implements DatabaseAccessible {
    public PestAlertsFeature() { super("Pest Alerts"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.pestAlertSystem(conn); }
}
