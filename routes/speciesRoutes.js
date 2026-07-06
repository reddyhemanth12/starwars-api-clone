const express = require('express');
const protect = require('../middleware/auth');
const { getSpecies, getSpeciesById, createSpecies, updateSpecies, deleteSpecies } = require('../controllers/speciesController');

const router = express.Router();

router.use(protect);

router.get('/', getSpecies);
router.get('/:id', getSpeciesById);
router.post('/', createSpecies);
router.put('/:id', updateSpecies);
router.delete('/:id', deleteSpecies);

module.exports = router;
