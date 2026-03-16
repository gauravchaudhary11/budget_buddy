const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const splitController = require('../controllers/splitController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', splitController.getSplits);

router.post('/', [
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be positive'),
  body('category').notEmpty().withMessage('Category is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('splitWith').isArray({ min: 1 }).withMessage('Must split with at least one friend')
], splitController.createSplit);


router.post('/settle', [
  body('friendId').notEmpty().withMessage('Friend ID is required'),
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be positive')
], splitController.settleUp);

module.exports = router;