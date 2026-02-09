const pool = require("../config/db");

exports.getStats = async (req, res) => {
    const [[total]] = await pool.query(
        "SELECT COUNT(*) AS totalReports FROM reports"
    );

    const [byStatus] = await pool.query(
        "SELECT status, COUNT(*) AS count FROM reports GROUP BY status"
    );

    const [byArea] = await pool.query(
        "SELECT area, COUNT(*) AS count FROM reports GROUP BY area"
    );

    res.json({
        totalReports: total.totalReports,
        byStatus,
        byArea
    });
};