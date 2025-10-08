const express = require('express');
const router = express.Router();
const db = require('../Database/dbconnection');

router.post('/Register', (req, res) => {
    const { username, password } = req.body;

    const sql = "INSERT INTO user(username, password) VALUES (?,?)";
    
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.log("Lỗi khi thêm tài khoản!");
            res.status(500).json({message: "Lỗi khi thêm tài khoản"})
        } else {
            console.log("Thêm tài khoản thành công!");
            res.status(200).json({message: "Tạo tài khoản thành công"})
        }
    })
})

module.exports = router;