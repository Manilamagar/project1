const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();


exports.register = async (req, res) => {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
try {
const exists = await Admin.findOne({ where: { username } });
if (exists) return res.status(400).json({ message: 'Username already exists' });
const salt = await bcrypt.genSalt(10);
const hash = await bcrypt.hash(password, salt);
const admin = await Admin.create({ username, password: hash });
return res.status(201).json({ admin_id: admin.admin_id, username: admin.username });
} catch (err) {
console.error(err);
return res.status(500).json({ message: 'Server error' });
}
};


exports.login = async (req, res) => {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ message: 'Username and password required' });
try {
const admin = await Admin.findOne({ where: { username } });
if (!admin) return res.status(400).json({ message: 'Invalid credentials' });
const match = await bcrypt.compare(password, admin.password);
if (!match) return res.status(400).json({ message: 'Invalid credentials' });
const token = jwt.sign({ admin_id: admin.admin_id, username: admin.username }, process.env.JWT_SECRET, { expiresIn: '8h' });
return res.json({ token });
} catch (err) {
console.error(err);
return res.status(500).json({ message: 'Server error' });
}
};