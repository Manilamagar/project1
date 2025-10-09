const Book = require('../models/Book');


exports.createBook = async (req, res) => {
const { title, author, publisher, isbn, quantity } = req.body;
const b = await Book.create({ title, author, publisher, isbn, quantity });
res.status(201).json(b);
};
exports.getBooks = async (req, res) => {
const data = await Book.findAll();
res.json(data);
};