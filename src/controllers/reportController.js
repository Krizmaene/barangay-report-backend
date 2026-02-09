const pool = require("../config/db");

// RESIDENT: create report
exports.createReport = async (req, res) => {
    const { title, description, location, area, person_involved } = req.body;

    await pool.query(
        `INSERT INTO reports
        (user_id, title, description, location, area, person_involved, status)
        VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
        [req.user.id, title || null, description, location, area, person_involved || null]
    );

    res.json({ message: "Report submitted" });
};

// RESIDENT: view own reports
exports.getMyReports = async (req, res) => {
    const [rows] = await pool.query(
        `SELECT id, title, description, location, area, person_involved, status, created_at, updated_at
        FROM reports
        WHERE user_id = ?
        ORDER BY created_at DESC`,
        [req.user.id]
    );

    res.json(rows);
};

// ADMIN: view all reports
exports.getAllReports = async (req, res) => {
    const [rows] = await pool.query(
        `SELECT r.*, u.full_name, u.email, u.area AS user_area
        FROM reports r
        JOIN users u ON r.user_id = u.id
        ORDER BY r.created_at DESC`
    );

    res.json(rows);
};

// ADMIN: update report status
exports.updateReportStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["pending", "in_progress", "resolved"];
    if (!allowed.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
    }

    await pool.query(
        `UPDATE reports SET status = ? WHERE id = ?`,
        [status, id]
    );

    res.json({ message: "Status updated" });
};