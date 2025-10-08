const express = require('express');
const router = express.Router();
const db = require('../Database/dbconnection');

router.post('/Users', (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM user WHERE username = ? AND password = ?";
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.error("Lỗi truy vấn:", err);
            return res.status(500).json({ message: "Lỗi server!" });
        }

        if (result.length === 0) {
            return res.status(401).json({ message: "Sai tên đăng nhập hoặc mật khẩu!" });
        }

        const user = result[0]; 
        res.status(200).json({
            message: "Đăng nhập thành công!",
            user: {
                id: user.id,
                username: user.username
            }
        });
    })
})

module.exports = router