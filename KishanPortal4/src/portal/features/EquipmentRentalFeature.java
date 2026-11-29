package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class EquipmentRentalFeature extends PortalFeature implements DatabaseAccessible {
    public EquipmentRentalFeature() { super("Equipment Rental"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.equipmentRental(conn); }
}
