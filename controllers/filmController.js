const Film = require('../models/Film');
const APIFeatures = require('../utils/apiFeatures');

exports.getFilms = async (req, res, next) => {
  try {
    const features = new APIFeatures(Film.find(), req.query, 'title').search().filter();
    const totalRecords = await Film.countDocuments(features.query.getFilter ? features.query.getFilter() : {});

    const paginated = new APIFeatures(features.query, req.query, 'title').paginate();
    const results = await paginated.query;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const totalPages = Math.ceil(totalRecords / limit) || 1;

    res.status(200).json({ success: true, totalRecords, currentPage: page, totalPages, results });
  } catch (error) {
    next(error);
  }
};

exports.getFilmById = async (req, res, next) => {
  try {
    const film = await Film.findById(req.params.id);
    if (!film) {
      return res.status(404).json({ success: false, message: 'Film not found' });
    }
    res.status(200).json({ success: true, data: film });
  } catch (error) {
    next(error);
  }
};

exports.createFilm = async (req, res, next) => {
  try {
    const film = await Film.create(req.body);
    res.status(201).json({ success: true, data: film });
  } catch (error) {
    next(error);
  }
};

exports.updateFilm = async (req, res, next) => {
  try {
    const film = await Film.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!film) {
      return res.status(404).json({ success: false, message: 'Film not found' });
    }
    res.status(200).json({ success: true, data: film });
  } catch (error) {
    next(error);
  }
};

exports.deleteFilm = async (req, res, next) => {
  try {
    const film = await Film.findByIdAndDelete(req.params.id);
    if (!film) {
      return res.status(404).json({ success: false, message: 'Film not found' });
    }
    res.status(200).json({ success: true, message: 'Film deleted successfully' });
  } catch (error) {
    next(error);
  }
};
