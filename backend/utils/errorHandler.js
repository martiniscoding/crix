export const errorMiddleware = (err, req, res, next) => {
  console.log("sending error");

  res.status(err.statusCode || 400).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
