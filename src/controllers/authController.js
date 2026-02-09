const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    const { email, password } = req.body;

    const [rows] = await pool.query(
        "SELECT id, password_hash, role, must_change_password FROM users WHERE email = ?",
        [email]
    );

    if (rows.length === 0) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
        return res.status(400).json({ message: "Invalid credential" });
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    res.json({
        token,
        role: user.role,
        mustChangePassword: user.must_change_password === 1
    });
};

exports.changePassword = async (req, res) => {
    const { newPassword } = req.body;

    const hash = await bcrypt.hash(newPassword, 10);

    await pool.query(
        `UPDATE users
        SET password_hash = ?, must_change_password = 0, password_changed_at = NOW()
        WHERE id = ?`,
        [hash, req.user.id] 
    );

    res.json({ message: "Password changed successfully" });
};