const express = require('express');
const router = express.Route();

// Example route
router.post('/login', (req, res) => {
    res.send('Login route works!');
});

module.exports = router;
