const express = require("express");
const db = require('../Database/dbconnection');
const router = express.Router();

router.get("/jobs", (req, res) => {
    const { username } = req.query;

    const sql = "SELECT id FROM user WHERE username = ?";
    db.query(sql, [username], (err, result) => {
        if (err) {
            console.error("Lỗi hệ thống", res.status);
            return;
        }

        if (result.length === 0) {
            console.log("Không tìm thấy tài khoản!");
            return;
        }

        const user_id = result[0].id;
        const getJobssql = "SELECT job, job_id FROM job WHERE user_id = ?";
        db.query(getJobssql, [user_id], (err, result) => {
            if (err) {
                console.error("Lỗi hệ thống: không tìm thấy id");
                return;
            }

            res.json(result);
        })
    }) 
})

module.exports = router