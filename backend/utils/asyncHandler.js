export function catchAsyncError(func) {
  return (req, res, next) => {
    console.log("hit")
    Promise.resolve(func(req, res, next)).catch(next);
  };
}
