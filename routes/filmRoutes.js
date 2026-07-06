const express = require('express');
const { body } = require('express-validator');
const protect = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');
const { getFilms, getFilmById, createFilm, updateFilm, deleteFilm } = require('../controllers/filmController');

const router = express.Router();

router.use(protect);

router.get('/', getFilms);
router.get('/:id', getFilmById);
router.post(
  '/',
  [
    body('title').notEmpty().withMessage('Title is required'),
    handleValidationErrors,
  ],
  createFilm
);
router.put(
  '/:id',
  [
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    handleValidationErrors,
  ],
  updateFilm
);
router.delete('/:id', deleteFilm);

module.exports = router;
