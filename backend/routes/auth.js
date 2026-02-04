const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');  
const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

router.get('/me', protect, (req, res) => {
  res.json({
    user: {
      id: req.user.id,
      username: req.user.username,
      email: req.user.email,
    }
  });
});

module.exports = router;