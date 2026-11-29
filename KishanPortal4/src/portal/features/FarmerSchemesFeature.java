package portal.features;

import portal.KishanPortal;
import portal.PortalFeature;
import portal.DatabaseAccessible;

import java.sql.Connection;

public class FarmerSchemesFeature extends PortalFeature implements DatabaseAccessible {

    public FarmerSchemesFeature() {
        super("Farmer Schemes");
    }

    @Override
    public void execute(Connection conn) throws Exception {
        runQuery(conn);
    }

    @Override
    public void runQuery(Connection conn) throws Exception {
        KishanPortal.farmerSchemes(conn);
    }
}
