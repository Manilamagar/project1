const Faculty = require('../Models/facultyModel');


exports.createFaculty = async (req, res) => {
try {
const { faculty_name } = req.body;
const f = await Faculty.create({ faculty_name });
res.status(201).json(f);
} catch (err) { res.status(500).json({ message: 'Server error' }); }
};
exports.getFaculties = async (req, res) => {
const data = await Faculty.findAll();
res.json(data);
};