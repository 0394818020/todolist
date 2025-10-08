const express = require('express');
const router = express.Router();
const db = require("../Database/dbconnection");

router.get("/Register", (req, res) => {
    const username = req.query.username;
    
    const sql = "SELECT * FROM user WHERE username = ?";
    db.query(sql, [username], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({message: "Server error"});
        }
        res.status(200).json(result);
    })
})

module.exports = router;