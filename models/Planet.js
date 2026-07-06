const mongoose = require('mongoose');

const planetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    climate: { type: String, trim: true },
    terrain: { type: String, trim: true },
    population: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Planet', planetSchema);
