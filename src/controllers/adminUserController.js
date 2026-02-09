const pool = require("../config/db");
const bcrypt = require("bcrypt");

function generateTempPassword(length = 8) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
    let pass = "";
    for (let i = 0; i < length; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
    }
    return pass;
}

exports.createResident = async (req, res) => {
    const { full_name, email, area } = req.body;

    const [existing] = await pool.query(
        "SELECT id FROM users WHERE email = ?",
        [email]
    );

    if (existing.length > 0) {
        return res.status(400).json({ message: "Email already exists" });
    }

    const tempPassword = generateTempPassword();
    const hash = await bcrypt.hash(tempPassword, 10);

    await pool.query(
        `INSERT INTO users
        (full_name, email, password_hash, role, area, must_change_password)
        VALUES (?, ?, ?, 'resident', ?, 1)`,
        [full_name, email, hash, area]
    );

    res.json({
        message: "Resident account created",
        tempPassword
    });
};