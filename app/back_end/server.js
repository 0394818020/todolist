const express = require('express');
const cors = require('cors');
const db = require('./Database/dbconnection');
const RegisterRouter = require('./Controller/Register');
const ExistedRouter = require('./Controller/Existed');
const LoginRouter = require('./Controller/Login');
const AddjobRouter = require('./Controller/Addjob');
const GetJobsRouter = require("./Controller/Getjobs");
const SubmitRouter = require('./Controller/Submit');
const DeleteRouter = require("./Controller/Delete");

const app = express();
app.use(express.json());
app.use(cors());

db.connect((err) => {
    if (err) throw err;
    console.log("Connection successful");
})

app.use('/', GetJobsRouter)
app.use('/', RegisterRouter);
app.use('/', LoginRouter);
app.use('/', ExistedRouter);
app.use('/', AddjobRouter);
app.use("/", SubmitRouter);
app.use("/", DeleteRouter);

app.listen(3000, () => {
    console.log("server is running");
})
