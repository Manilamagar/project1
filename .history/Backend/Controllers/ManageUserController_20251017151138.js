const mongoose = require('mongoose');
const Book = require('../Models/Book'); // adjust path if your model is elsewhere

// Controllers/UpdatedBookController.js
//
// Controller functions to update book records (MongoDB + Mongoose)
// Exports:
//   - updateBook(req, res)        : update allowed fields by book id (req.params.id)
//   - updateBookCover(req, res)   : update book cover image (expects multer file in req.file)
// Both return JSON responses and use standard HTTP status codes.


// Allowed fields that can be updated via updateBook
const ALLOWED_UPDATES = [
    'title',
    'author',
    'description',
    'publisher',
    'publishedDate',
    'category',
    'price',
    'stock',
    'isbn',
    'language',
    'pages',
];

async function updateBook(req, res) {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid book id' });
        }

        const updates = req.body || {};
        const keys = Object.keys(updates);

        // Prevent empty update
        if (keys.length === 0) {
            return res.status(400).json({ error: 'No update fields provided' });
        }

        // Validate allowed fields
        const isValid = keys.every((k) => ALLOWED_UPDATES.includes(k));
        if (!isValid) {
            return res.status(400).json({ error: 'One or more fields are not allowed to be updated' });
        }

        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        keys.forEach((k) => {
            // convert numeric fields if necessary
            if (k === 'price' || k === 'stock' || k === 'pages') {
                const v = updates[k];
                book[k] = v === '' || v == null ? v : Number(v);
            } else {
                book[k] = updates[k];
            }
        });

        await book.save();
        return res.json({ message: 'Book updated successfully', book });
    } catch (err) {
        console.error('updateBook error:', err);
        return res.status(500).json({ error: 'Server error', details: err.message });
    }
}

// If you use multer to handle uploads, multer should populate req.file
// This handler saves the file path (or url) into book.cover (adjust field name as needed)
async function updateBookCover(req, res) {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid book id' });
        }

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded. Expecting req.file (multer).' });
        }

        // Example: multer configured to store path in req.file.path
        const coverPath = req.file.path || req.file.location || req.file.filename;

        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        // store the path/url to the cover; adjust field name if your schema uses a different one
        book.cover = coverPath;
        await book.save();

        return res.json({ message: 'Book cover updated', cover: coverPath, book });
    } catch (err) {
        console.error('updateBookCover error:', err);
        return res.status(500).json({ error: 'Server error', details: err.message });
    }
}

module.exports = {
    updateBook,
    updateBookCover,
};