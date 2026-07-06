const mongoose = require('mongoose');

const starshipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    model: { type: String, trim: true },
    manufacturer: { type: String, trim: true },
    crew: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Starship', starshipSchema);
