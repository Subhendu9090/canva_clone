const Media = require('../models/media');
const { uploadMediaToCloudinary } = require('../utils/Cloudinary');

const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file Found"
      })
    }
    const { originalname, mimetype, size, height, width } = req.file;

    const { userId } = req.user;

    const cloudinaryResult = await uploadMediaToCloudinary(req.file);

    const newlyCreatedMedia = new Media({
      userid:userId,
      name: originalname,
      cloudinaryId: cloudinaryResult.public_id,
      url: cloudinaryResult.secure_url,
      mimeType: mimetype,
      size: size,
      width: width,
      height: height,
    })

    await newlyCreatedMedia.save();

    res.status(201).json({
      success: true,
      data: newlyCreatedMedia
    })

  } catch (error) {
    res.status(500).json({
      success: false, message: "Internal Server Error"
    })
  }
}

const getAllMediaByUser = async (req, res) => {
  try {
    const medias = await Media.find({ userid: req.user.userId }).sort({ createdAt: -1 })
    res.status(200).json({
      success: true,
      data: medias
    })
  } catch (error) {
    res.status(500).json({
      success: false, message: "Internal Server Error"
    })
  }
}

module.exports = { getAllMediaByUser, uploadMedia }