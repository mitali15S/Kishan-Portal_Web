package portal;

import java.sql.Connection;

public interface DatabaseAccessible {
    void runQuery(Connection conn) throws Exception;
}
