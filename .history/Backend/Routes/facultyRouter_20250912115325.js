const express2 = require('express');
const r2 = express2.Router();
const fCtrl = require('../controllers/facultyController');
const auth = require('../middleware/auth');


r2.post('/', auth, fCtrl.createFaculty);
r2.get('/', auth, fCtrl.getFaculties);
module.exports = r2;