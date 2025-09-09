
const authenticatedRequest = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) {
    return res.status(401).json({
      error: "Access Denied ! Please Login Again"
    })
  }
  req.user = { userId };
  next()
}

module.exports = authenticatedRequest