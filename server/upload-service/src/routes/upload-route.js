const express = require('express');
const multer = require('multer');
const authenticatedRequest = require('../middleware/auth-middleware');
const { uploadMedia, getAllMediaByUser } = require('../controllers/upload.controller');
const { generateImageFromAi } = require('../controllers/ai.image.controller');

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: 10 * 1024 * 1024
}).single('file');

router.post('/upload', authenticatedRequest,
  (req, res, next) => {
    upload(req, res, function (err) {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          success: false,
          message: err.message
        })
      } else if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        })
      }
      next()
    })

  },uploadMedia)

router.get('/get', authenticatedRequest,getAllMediaByUser);

router.post('/ai-image-generate', authenticatedRequest,generateImageFromAi);

module.exports = router