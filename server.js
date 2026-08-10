const express = require("express");
require("dotenv").config();

const { connectDB } = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(express.json());

app.use("/", studentRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Student Management Backend API"
    });
});

connectDB()
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
    });

module.exports = app;