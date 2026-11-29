package portal.features;

import portal.DatabaseAccessible;
import portal.PortalFeature;
import portal.KishanPortal;
import java.sql.Connection;

public class DiseaseDiagnosisFeature extends PortalFeature implements DatabaseAccessible {
    public DiseaseDiagnosisFeature() { super("Disease Diagnosis"); }
    @Override public void execute(Connection conn) throws Exception { runQuery(conn); }
    @Override public void runQuery(Connection conn) throws Exception { KishanPortal.diseaseDiagnosis(conn); }
}
