const express = require('express');
const { body } = require('express-validator');
const protect = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');
const {
  getPlanets,
  getPlanetById,
  createPlanet,
  updatePlanet,
  deletePlanet,
} = require('../controllers/planetController');

const router = express.Router();

router.use(protect);

router.get('/', getPlanets);
router.get('/:id', getPlanetById);
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    handleValidationErrors,
  ],
  createPlanet
);
router.put(
  '/:id',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    handleValidationErrors,
  ],
  updatePlanet
);
router.delete('/:id', deletePlanet);

module.exports = router;
