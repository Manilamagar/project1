const Student = require('../Models/studentModel');


exports.createStudent = async (req, res) => {
try {
const { full_name, email, phone, faculty_id } = req.body;
const s = await Student.create({ full_name, email, phone, faculty_id });
res.status(201).json(s);
} catch (err) { res.status(500).json({ message: 'Server error' }); }
};
exports.getStudents = async (req, res) => {
const data = await Student.findAll({ include: [{ association: 'faculty' }] });
res.json(data);
};