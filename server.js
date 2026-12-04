const dotenv = require("dotenv");
const express = require("express");

dotenv.config();

const connectDB = require("./config/db");
const orderRoutes = require("./routes/orderRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/orders", orderRoutes);

// Error middleware (must be last)
app.use(errorMiddleware);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();