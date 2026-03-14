const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./src/db/db");
const authRoutes = require("./src/routes/auth.routes");
const productRoutes = require("./src/routes/productRoutes");

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// connect database
connectDB();

// auth routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", productRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Server working");
});

// server port
const PORT = 5500;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});