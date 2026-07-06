const Planet = require('../models/Planet');
const APIFeatures = require('../utils/apiFeatures');

exports.getPlanets = async (req, res, next) => {
  try {
    const features = new APIFeatures(Planet.find(), req.query, 'name').search().filter();
    const totalRecords = await Planet.countDocuments(features.query.getFilter ? features.query.getFilter() : {});

    const paginated = new APIFeatures(features.query, req.query, 'name').paginate();
    const results = await paginated.query;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const totalPages = Math.ceil(totalRecords / limit) || 1;

    res.status(200).json({ success: true, totalRecords, currentPage: page, totalPages, results });
  } catch (error) {
    next(error);
  }
};

exports.getPlanetById = async (req, res, next) => {
  try {
    const planet = await Planet.findById(req.params.id);
    if (!planet) {
      return res.status(404).json({ success: false, message: 'Planet not found' });
    }
    res.status(200).json({ success: true, data: planet });
  } catch (error) {
    next(error);
  }
};

exports.createPlanet = async (req, res, next) => {
  try {
    const planet = await Planet.create(req.body);
    res.status(201).json({ success: true, data: planet });
  } catch (error) {
    next(error);
  }
};

exports.updatePlanet = async (req, res, next) => {
  try {
    const planet = await Planet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!planet) {
      return res.status(404).json({ success: false, message: 'Planet not found' });
    }
    res.status(200).json({ success: true, data: planet });
  } catch (error) {
    next(error);
  }
};

exports.deletePlanet = async (req, res, next) => {
  try {
    const planet = await Planet.findByIdAndDelete(req.params.id);
    if (!planet) {
      return res.status(404).json({ success: false, message: 'Planet not found' });
    }
    res.status(200).json({ success: true, message: 'Planet deleted successfully' });
  } catch (error) {
    next(error);
  }
};
