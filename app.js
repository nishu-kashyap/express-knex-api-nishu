const departmentRoutes = require("./routes/departmentRoutes");
const db = require("./config/db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/departments", departmentRoutes);

app.get("/", (req, res) => {
    res.send("Express API is running...");
});
app.get("/test-db", async (req, res) => {
    try {
        await db.raw("SELECT 1");
        res.send("Database connected successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});