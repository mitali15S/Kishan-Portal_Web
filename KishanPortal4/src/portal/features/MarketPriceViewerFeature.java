package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class MarketPriceViewerFeature extends PortalFeature implements DatabaseAccessible {
    public MarketPriceViewerFeature() { super("Market Prices"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.marketPriceViewer(conn); }
}
