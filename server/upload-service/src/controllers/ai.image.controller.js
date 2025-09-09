const axios = require("axios");
const Media = require("../models/media");
const { uploadMediaToCloudinary } = require("../utils/Cloudinary");

const stabilityApiKey = process.env.STABILITY_API_KEY;
const stabilityEngineId = "stable-diffusion-xl-1024-v1-0";
const stabilityHost = "https://api.stability.ai";

const generateImageFromAi = async (req, res) => {
  const prompt = req.body.prompt;
  const userId = req.user.userId;
  console.log(prompt, userId)
  try {

    const response = await axios.post(
      `${stabilityHost}/v1/generation/${stabilityEngineId}/text-to-image`,
      {
        text_prompts: [{ text: prompt }],
        height: 1024,
        width: 1024,
        steps: 30,
        samples: 1,
        cfg_scale: 7,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${stabilityApiKey}`,
        },
      }
    );

    console.log("Res", response)

    const generatedImage = response.data.artifacts[0];
    if (!generatedImage) {
     return res.status(400).json({message:"Token Expired"})
    }
    const imageBuffer = Buffer.from(generatedImage.base64, 'base64');

    const file = {
      buffer: imageBuffer,
      originalName: `ai-generated-${Date.now()}.png`,
      mimetype: 'image/png',
      size: imageBuffer.length,
      width: 1024,
      height: 1024
    }
    const cloudinaryResult = await uploadMediaToCloudinary(file);

    const newlyCreatedMedia = new Media({
      userid:userId,
      name: `AI Generated ${prompt.substring(0, 30)}`,
      cloudinaryId: cloudinaryResult.public_id,
      url: cloudinaryResult.secure_url,
      mimeType: "image/png",
      size: imageBuffer.length,
      width: 1024,
      height: 1024
    })
    await newlyCreatedMedia.save();

    return res.status(201).json({
      success: true,
      data: newlyCreatedMedia,
      prompt,
      seed: generatedImage.seed,
      message: "AI Image generated and upload to db successfully "
    })

  } catch (error) {
    console.log("Error", error)
    console.log("Error", error.message)
    res.status(500).json({
      success: false,
      message: "Image Creation Failed"
    })
  }
}

module.exports = { generateImageFromAi }