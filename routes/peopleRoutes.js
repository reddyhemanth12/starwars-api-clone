const express = require('express');
const { body } = require('express-validator');
const protect = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validation');
const {
  getPeople,
  getPersonById,
  createPerson,
  updatePerson,
  deletePerson,
} = require('../controllers/peopleController');

const router = express.Router();

router.use(protect);

router.get('/', getPeople);
router.get('/:id', getPersonById);
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('height').optional().isNumeric().withMessage('Height must be numeric'),
    body('mass').optional().isNumeric().withMessage('Mass must be numeric'),
    handleValidationErrors,
  ],
  createPerson
);
router.put(
  '/:id',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('height').optional().isNumeric().withMessage('Height must be numeric'),
    body('mass').optional().isNumeric().withMessage('Mass must be numeric'),
    handleValidationErrors,
  ],
  updatePerson
);
router.delete('/:id', deletePerson);

module.exports = router;
