const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const friendController = require('../controllers/friendController');
const auth = require('../middleware/auth');


router.use(auth);


router.get('/', friendController.getFriends);

router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required')
], friendController.addFriend);


router.put('/:id', [
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail()
], friendController.updateFriend);

router.delete('/:id', friendController.deleteFriend);

module.exports = router;