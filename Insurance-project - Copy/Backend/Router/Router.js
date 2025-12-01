// Router/Router.js
const express = require("express");
const router = express.Router();

const productRouter = require("./ProductRouter");
const { login } = require("../Controller/AuthController");

// ✅ Final API path: /api/products
router.use("/products", productRouter);

// ✅ Auth routes
router.post("/login", login);

module.exports = router;
