const express = require("express");
const router = express.Router();
const db = require("../Database/dbconnection");

router.post("/Users/submit", (req, res) => {
    const {username, job_id} = req.body;

    const sql = "SELECT id FROM user WHERE username = ?";
    db.query(sql, [username], (err, result) => {
        if (err) {
            console.log("get id eroor");
            console.error("Lỗi hệ thống", res.status);
            return;
        }

        if (result.length === 0) {
            console.log("Không tìm thấy tài khoản!");
            return;
        }

        const user_id = result[0].id;

        
        const GetjobSql = "SELECT job FROM job WHERE job_id = ?";
        db.query(GetjobSql, [job_id], (err, result) => {
            if (err) {
                console.log("get job error")
                console.error("Lỗi hệ thống", res.status);
                return;
            }

            if (result.length === 0) {
                console.log("Không tìm thấy job!");
                return;
            }
            const job = result[0].job;

            const Insertsql = "INSERT INTO finish_job(user_id, job, finished_date) VALUES (?,?, NOW())";
            db.query(Insertsql, [user_id, job], (err, result) => {
                if (err) {
                    console.log('sadf')
                    console.error("Lỗi hệ thống", res.status);
                    return;
                }

                console.log("Thêm thành công!");
                res.status(200).json({message : "Thêm thành công!"});
            })
        })
    }
)})

module.exports = router;