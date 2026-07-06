const People = require('../models/People');
const APIFeatures = require('../utils/apiFeatures');

exports.getPeople = async (req, res, next) => {
  try {
    const features = new APIFeatures(
      People.find(),
      req.query,
      'name'
    ).search().filter();

    const totalRecords = await People.countDocuments(
      features.query.getFilter ? features.query.getFilter() : {}
    );

    const paginated = new APIFeatures(
      features.query,
      req.query,
      'name'
    ).paginate();

    const results = await paginated.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const totalPages = Math.ceil(totalRecords / limit) || 1;

    res.status(200).json({
      success: true,
      totalRecords,
      currentPage: page,
      totalPages,
      results,
    });
  } catch (error) {
    next(error);
  }
};

exports.getPersonById = async (req, res, next) => {
  try {
    console.log("GET ID:", req.params.id);

    const person = await People.findById(req.params.id);

    if (!person) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    res.status(200).json({
      success: true,
      data: person,
    });
  } catch (error) {
    next(error);
  }
};

exports.createPerson = async (req, res, next) => {
  try {
    const person = await People.create(req.body);

    res.status(201).json({
      success: true,
      data: person,
    });
  } catch (error) {
    next(error);
  }
};

exports.updatePerson = async (req, res, next) => {
  try {
    console.log("========== UPDATE ==========");
    console.log("params:", req.params);
    console.log("id:", req.params.id);
    console.log("typeof:", typeof req.params.id);

    const person = await People.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!person) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    res.status(200).json({
      success: true,
      data: person,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.deletePerson = async (req, res, next) => {
  try {
    console.log("========== DELETE ==========");
    console.log("params:", req.params);
    console.log("id:", req.params.id);
    console.log("typeof:", typeof req.params.id);

    const person = await People.findByIdAndDelete(req.params.id);

    if (!person) {
      return res.status(404).json({
        success: false,
        message: "Person not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Person deleted successfully",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};