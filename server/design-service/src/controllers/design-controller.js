const Design = require('../models/design.js')
const TryCatch = require('../utils/tryCatch')

const getUserDesigns = TryCatch(
  async (req, res) => {
    const userId = req.user.userId;
    const designs = await Design.find({ userId }).sort({ createdAt: -1 })
    return res.status(200).json({
      success: true,
      data: designs
    })
  })

 const getUserDesignById = TryCatch(
  async (req, res) => {
    const userId = req.user.userId;
    const designId = req.params.id;
    const design = await Design.findOne({ _id: designId, userId });

    if (!design) {
      return res.status(404).json({
        success: false,
        message: "Design Not Found"
      })
    }
    res.status(200).json({
      message: true,
      data: design
    })
  })

 const saveDesign = TryCatch(
  async (req, res) => {
    const userId = req.user.userId;
    const { designId, name, canvasData, width, height, category } = req.body;
    console.log(userId,req.body)

    if (designId) {
      const design = await Design.findOne({ _id: designId, userId });
      if (!design) {
        return res.status(404).json({
          success: false,
          message: "Design Not Found"
        })
      }

      if (name) design.name = name
      if (canvasData) design.canvasData = canvasData
      if (width) design.width = width
      if (height) design.height = height
      if (category) design.category = category

      const updatedDesign = await design.save();
      return res.status(200).json({
        message: true,
        data: updatedDesign
      })
    } else {
      const newDesign = new Design({
        userId,
        name: name || 'Untitled Design',
        canvasData,
        width,
        height,
        category
      })
      const savedDesign = await newDesign.save();
      return res.status(200).json({
        message: true,
        data: savedDesign
      })
    }
  })

 const deleteDesign = TryCatch(
  async (req, res) => {
    const userId = req.user.userId;
    const designId = req.params.id;
    const design = await Design.findOne({ _id: designId, userId });

    if (!design) {
      return res.status(404).json({
        success: false,
        message: "Design Not Found"
      })
    }
    await Design.deleteOne({ _id: designId });
    res.status(200).json({
      success: true,
      message: "design deleted successfully"
    })
  })

module.exports = {
  getUserDesigns,
  getUserDesignById,
  saveDesign,
  deleteDesign,
};