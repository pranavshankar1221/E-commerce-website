const express = require("express");
const { createOrder, getUserOrders } = require("../controllers/OrderController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, createOrder);
router.get("/", auth, getUserOrders);

module.exports = router;
