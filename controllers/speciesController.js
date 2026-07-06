const Species = require('../models/Species');
const APIFeatures = require('../utils/apiFeatures');

exports.getSpecies = async (req, res, next) => {
  try {
    const features = new APIFeatures(Species.find(), req.query, 'name').search().filter();
    const totalRecords = await Species.countDocuments(features.query.getFilter ? features.query.getFilter() : {});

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

exports.getSpeciesById = async (req, res, next) => {
  try {
    const species = await Species.findById(req.params.id);
    if (!species) {
      return res.status(404).json({ success: false, message: 'Species not found' });
    }
    res.status(200).json({ success: true, data: species });
  } catch (error) {
    next(error);
  }
};

exports.createSpecies = async (req, res, next) => {
  try {
    const species = await Species.create(req.body);
    res.status(201).json({ success: true, data: species });
  } catch (error) {
    next(error);
  }
};

exports.updateSpecies = async (req, res, next) => {
  try {
    const species = await Species.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!species) {
      return res.status(404).json({ success: false, message: 'Species not found' });
    }
    res.status(200).json({ success: true, data: species });
  } catch (error) {
    next(error);
  }
};

exports.deleteSpecies = async (req, res, next) => {
  try {
    const species = await Species.findByIdAndDelete(req.params.id);
    if (!species) {
      return res.status(404).json({ success: false, message: 'Species not found' });
    }
    res.status(200).json({ success: true, message: 'Species deleted successfully' });
  } catch (error) {
    next(error);
  }
};
