const express = require('express');
const router = express.Router();
const db = require('../Database/dbconnection');

router.post("/Users/jobs", (req, res) => {
    const { username, job } = req.body;
    console.log("Dữ liệu nhận:", req.body);
    
    const sql = "SELECT id FROM user WHERE username = ?";
    db.query(sql, [username], (err, result) => {
        if (err) {
            console.error("Lỗi database");
            res.status(500).json({ message: "Lỗi hệ thống!" });
        }

        const user_id = result[0].id;

        const insestSql = "INSERT INTO job(user_id, job) VALUES (?, ?)";
        db.query(insestSql, [user_id, job], (err, result) => {
            if (err) {
                console.error("Lỗi database");
                res.status(500).json({ message: "Lỗi hệ thống!" });
            } else {
                console.log("Thêm tài job!");
                res.status(200).json({ message: "Thêm thành công!" });
            }

        })
    })
})

module.exports = router;