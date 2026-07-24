const express = require('express');
const router = express.Router();

const {
  validateRegister,
  validateUpdateProfile,
  validateGetUser,
} = require('../validators/user.validators');

const {
  registerUser,
  updateProfile,
  getUserById,
} = require('../controllers/user.controller');

router.post('/register', validateRegister, registerUser);
router.put('/:id/profile', validateUpdateProfile, updateProfile);
router.get('/:id', validateGetUser, getUserById);

module.exports = router;
