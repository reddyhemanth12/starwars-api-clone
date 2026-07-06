const express = require('express');
const protect = require('../middleware/auth');
const { getStarships, getStarshipById, createStarship, updateStarship, deleteStarship } = require('../controllers/starshipController');

const router = express.Router();

router.use(protect);

router.get('/', getStarships);
router.get('/:id', getStarshipById);
router.post('/', createStarship);
router.put('/:id', updateStarship);
router.delete('/:id', deleteStarship);

module.exports = router;
