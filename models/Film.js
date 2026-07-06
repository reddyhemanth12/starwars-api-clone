const mongoose = require('mongoose');

const filmSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    director: { type: String, trim: true },
    producer: { type: String, trim: true },
    releaseDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Film', filmSchema);
