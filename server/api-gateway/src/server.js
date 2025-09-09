const express = require('express');
const helmet = require('helmet')
const cors = require('cors')
const morgan = require('morgan')
const proxy = require('express-http-proxy')
require('dotenv').config()
const authMiddleware = require('./middleware/auth-middleware')

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(helmet())
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(morgan())

const proxyOptions = {
  proxyReqPathResolver: (req) => {
    return req.originalUrl.replace(/^\/v1/, '/api');
  },
  proxyErrorHandler: (err, res, next) => {
    res.status(500).json({
      message: "Internal Server Error",
      error: err.message
    })
  }
}

app.use('/v1/subscription', authMiddleware, proxy(process.env.SUBSCRIPTION, {
  ...proxyOptions
}))

app.use('/v1/designs', authMiddleware, proxy(process.env.DESIGN, {
  ...proxyOptions,
  parseReqBody: true
}))

app.use('/v1/media/upload', authMiddleware, proxy(process.env.UPLOAD, {
  ...proxyOptions,
  parseReqBody: false
}))

app.use('/v1/media', authMiddleware, proxy(process.env.UPLOAD, {
  ...proxyOptions,
  parseReqBody: true
}))

app.listen(port, () => {
  console.log(`API Gateway is running on port ${port} `)
  console.log(`DESIGN Service is running on port ${process.env.DESIGN} `)
  console.log(`UPLOAD Service is running on port ${process.env.UPLOAD} `)
  console.log(`SUBSCRIPTION Service is running on port ${process.env.SUBSCRIPTION} `)
})