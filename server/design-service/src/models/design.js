const mongoose = require("mongoose");

const DesignSchema = new mongoose.Schema({
  userId: String,
  name: String,
  canvasData: String,
  width: Number,
  height: Number,
  category: String,
}, {
  timestamps: true
})

const Design = mongoose.models.Design || mongoose.model('Design', DesignSchema);

module.exports = Design