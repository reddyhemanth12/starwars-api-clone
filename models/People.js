const mongoose = require('mongoose');

const peopleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    height: { type: Number },
    mass: { type: Number },
    gender: { type: String, trim: true },
    homeworld: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('People', peopleSchema);
