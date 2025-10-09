const express3 = require('express');
const r3 = express3.Router();
const sCtrl = require('../Controllers/studentController');
const auth3 = require('../Middleware/authMiddleware');


r3.post('/', auth3, sCtrl.createStudent);
r3.get('/', auth3, sCtrl.getStudents);
module.exports = r3;