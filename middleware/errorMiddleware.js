const errorMiddleware = (err, req, res, next) => {
    console.log(err);

    let statusCode = 500;
    let message = "Internal Server Error";

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = err.message;
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID format";
    }

    if (err.code === 11000) {
        statusCode = 400;
        message = "Duplicate value";
    }

    res.status(statusCode).json({
        success: false,
        message,
        data: null
    });
};

module.exports = errorMiddleware;