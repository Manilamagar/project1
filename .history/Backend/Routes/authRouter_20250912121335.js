const express = require('express');
const router = express.Router();

// Example login route
router.post('/login', (req, res) => {
  res.send('Login successful');
});

// Example signup route
router.post('/signup', (req, res) => {
  res.send('Signup successful');
});

module.exports = router;
