package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class ExpenseTrackerFeature extends PortalFeature implements DatabaseAccessible {
    public ExpenseTrackerFeature() { super("Expense Tracker"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.expenseTracker(conn); }
}
