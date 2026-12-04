const express = require("express");

const router = express.Router();

const {
    createOrder,
    getOrders,
    getOrderById,
    updateOrderStatus,
    deleteOrder,
    getTotalRevenue,
    getOrdersPerUser
} = require("../controllers/orderController");


// CREATE ORDER
router.post("/", createOrder);

// GET ALL ORDERS
router.get("/", getOrders);

// GET SINGLE ORDER
router.get("/:id", getOrderById);

// UPDATE ORDER STATUS
router.patch("/:id/status", updateOrderStatus);

// DELETE ORDER
router.delete("/:id", deleteOrder);

// TOTAL REVENUE
router.get("/stats/revenue", getTotalRevenue);

// ORDERS PER USER
router.get("/stats/users", getOrdersPerUser);

module.exports = router;