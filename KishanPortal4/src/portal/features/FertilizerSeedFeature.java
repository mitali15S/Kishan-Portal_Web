package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class FertilizerSeedFeature extends PortalFeature implements DatabaseAccessible {
    public FertilizerSeedFeature() { super("Fertilizer & Seed"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.fertilizerSeedSuggestions(conn); }
}
