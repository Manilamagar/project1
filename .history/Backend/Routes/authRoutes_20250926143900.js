const express = require('express');
const routes = express.Routes();outer();

// Example route
router.post('/login', (req, res) => {
    res.send('Login route works!');
});

module.exports = routes;
