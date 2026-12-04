const Order = require("../models/Order");

// 1. CREATE ORDER
exports.createOrder = async (req, res, next) => {
    try {
        const { userId, products } = req.body;

        if (!userId || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "User ID and products are required"
            });
        }

        // Calculate total amount
        const totalAmount = products.reduce((total, item) => {
            return total + item.quantity * item.price;
        }, 0);

        const order = await Order.create({
            userId,
            products,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// 2. GET ALL ORDERS
exports.getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().populate("userId", "name email");

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: orders
        });

    } catch (error) {
        next(error);
    }
};


// 3. GET SINGLE ORDER
exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("userId", "name email");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order fetched successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// 4. UPDATE ORDER STATUS
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatus = ["pending", "shipped", "delivered"];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Use pending, shipped or delivered"
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// 5. DELETE ORDER
exports.deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// 6. TOTAL REVENUE
exports.getTotalRevenue = async (req, res, next) => {
    try {
        const result = await Order.aggregate([
            {
                $match: {
                    status: "delivered"
                }
            },
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount"
                    }
                }
            }
        ]);

        const totalRevenue = result.length > 0
            ? result[0].totalRevenue
            : 0;

        res.status(200).json({
            success: true,
            message: "Total revenue calculated successfully",
            data: {
                totalRevenue
            }
        });

    } catch (error) {
        next(error);
    }
};


// 7. ORDERS PER USER
exports.getOrdersPerUser = async (req, res, next) => {
    try {
        const result = await Order.aggregate([
            {
                $group: {
                    _id: "$userId",
                    totalOrders: {
                        $sum: 1
                    },
                    totalAmount: {
                        $sum: "$totalAmount"
                    }
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user"
                }
            },
            {
                $unwind: {
                    path: "$user",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    _id: 0,
                    userId: "$_id",
                    userName: "$user.name",
                    totalOrders: 1,
                    totalAmount: 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            message: "Orders per user fetched successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
};