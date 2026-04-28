const express = require("express");
const connectDB = require("./db");

const productRouter = require("./routes/product");

const app = express();

connectDB();

app.use(express.json());

app.use("/api/products", productRouter);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});

module.exports = app;