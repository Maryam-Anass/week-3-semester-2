const { validationResult } = require('express-validator');
const User = require('../models/User');
const { sendValidationErrors } = require('../utils/validationError');

// =============================================================================
// CONTROLLER 1: registerUser
// =============================================================================

const registerUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendValidationErrors(res, errors);
    }

    const { name, email, password, age, bio, role } = req.body;
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }
    // Check if a user with this email already exists.
    // If yes, return 409 with: { success: false, message: 'Email already registered' }


    // Create the user and return 201 with: { success: true, message: 'User registered', user: { id, name, email, role } }
    // Do not include the password in the response.
    const newUser = await User.create({ name, email, password, age, bio, role });
    return res.status(201).json({
      success: true,
      message: 'User registered',
      user: { 
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// =============================================================================
// CONTROLLER 2: updateProfile
// =============================================================================

const updateProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendValidationErrors(res, errors);
    }

    const { id } = req.params;
    const { name, bio, age } = req.body;

    // Build an updates object that only includes fields that were provided.
    // Example: if name is undefined, do not include it in updates.
    const updates = {};
    if (!name) {
      updates.name = name;
    }
    if (!bio) {
      updates.bio = bio;
    }
    if (!age) {
      updates.age = age;
    }
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    // Find and update the user. If not found, return 404.
    // Return 200 with: { success: true, message: 'Profile updated', user: updatedUser }
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated',
      user: updatedUser,
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// =============================================================================
// CONTROLLER 3: getUserById
// =============================================================================

const getUserById = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendValidationErrors(res, errors);
    }

    // Find the user by ID. Exclude the password field from the result.
    // If not found, return 404.
    // Return 200 with: { success: true, user }
    const user = await User.findById(id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { registerUser, updateProfile, getUserById };
