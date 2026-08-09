const express = require("express");
require("dotenv").config();

const { connectDB } = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(express.json());

app.use("/", studentRoutes);

connectDB()
    .then(() => {

        app.listen(process.env.PORT, () => {

            console.log(`Server running on port ${process.env.PORT}`);

        });

    })
    .catch((err) => {

        console.log(err);

    });

    app.get("/", (req, res) => {
    res.json({
        message: "Student Management Backend API"
    });
});