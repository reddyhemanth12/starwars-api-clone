const mongoose = require('mongoose');

const speciesSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    classification: { type: String, trim: true },
    language: { type: String, trim: true },
    averageLifespan: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Species', speciesSchema);
