 function TryCatch(handlerFunc) {
  return async (req, res, next) => {
    try {
      await handlerFunc(req, res, next)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}

module.exports=TryCatch