const User = require('../models/User');
const jwt = require('jsonwebtoken');

// @desc    Auth with Google
// @route   POST /api/auth/google
// @access  Public
exports.googleAuth = async (req, res) => {
  const { googleId, email, name, photo } = req.body;

  try {
    let user = await User.findOne({ googleId });

    if (user) {
      // User exists - Update login time/info if needed
      user = await User.findOneAndUpdate({ googleId }, { name, photo }, { new: true });
    } else {
      // Create new user
      user = await User.create({
        googleId,
        email,
        name,
        photo,
        role: 'Student • Year 1', // Default
        balance: 150 // Welcome Bonus
      });
    }

    // Create JWT Token
    // In production, use a long random string for secret
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret123', {
      expiresIn: '30d',
    });

    res.status(200).json({ success: true, token, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
