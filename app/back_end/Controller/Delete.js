const express = require("express");
const router = express.Router();
const db = require("../Database/dbconnection");

router.delete("/Users/delete/:job_id", (req, res) => {
    const {job_id} = req.params;

    const sql = "DELETE FROM job WHERE job_id = ?";
    db.query(sql, [job_id], (err, result) => {
        if (err) {
            console.error("Lỗi hệ thống", res.status);
            return;
        }
        console.log("Xóa thành công");
        res.status(200).json({message : "Xóa thành công"})
    })
})

module.exports = router;