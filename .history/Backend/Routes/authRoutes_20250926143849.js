const express = require('express');
const router = express.Routes();

// Example route
router.post('/login', (req, res) => {
    res.send('Login route works!');
});

module.exports = router;
