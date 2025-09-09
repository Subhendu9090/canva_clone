const express = require('express');
const { getUserDesigns, getUserDesignById, saveDesign, deleteDesign } = require('../controllers/design-controller')
const authenticatedRequest = require('../middleware/auth-middleware')

const router = express.Router();

router.use(authenticatedRequest)
router.get('/', getUserDesigns)
router.get('/:id', getUserDesignById)
router.post('/', saveDesign)
router.get('/:id', deleteDesign)

module.exports = router;
