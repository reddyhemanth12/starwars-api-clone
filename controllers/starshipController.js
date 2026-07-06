const Starship = require('../models/Starship');
const APIFeatures = require('../utils/apiFeatures');

exports.getStarships = async (req, res, next) => {
  try {
    const features = new APIFeatures(Starship.find(), req.query, 'name').search().filter();
    const totalRecords = await Starship.countDocuments(features.query.getFilter ? features.query.getFilter() : {});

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

exports.getStarshipById = async (req, res, next) => {
  try {
    const starship = await Starship.findById(req.params.id);
    if (!starship) {
      return res.status(404).json({ success: false, message: 'Starship not found' });
    }
    res.status(200).json({ success: true, data: starship });
  } catch (error) {
    next(error);
  }
};

exports.createStarship = async (req, res, next) => {
  try {
    const starship = await Starship.create(req.body);
    res.status(201).json({ success: true, data: starship });
  } catch (error) {
    next(error);
  }
};

exports.updateStarship = async (req, res, next) => {
  try {
    const starship = await Starship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!starship) {
      return res.status(404).json({ success: false, message: 'Starship not found' });
    }
    res.status(200).json({ success: true, data: starship });
  } catch (error) {
    next(error);
  }
};

exports.deleteStarship = async (req, res, next) => {
  try {
    const starship = await Starship.findByIdAndDelete(req.params.id);
    if (!starship) {
      return res.status(404).json({ success: false, message: 'Starship not found' });
    }
    res.status(200).json({ success: true, message: 'Starship deleted successfully' });
  } catch (error) {
    next(error);
  }
};
