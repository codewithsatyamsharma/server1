const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/product.routes");

require("dotenv").config();

const app = express();
connectDB();
app.use(express.json());
app.use("/api/products", productRoutes);

module.exports = app;
