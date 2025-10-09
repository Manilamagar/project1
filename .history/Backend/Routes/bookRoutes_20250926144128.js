const routes = require("express").Routes();
const {getBooks,borrowBooks,listBooks,searchBooks,viewBooks,addBooks, updateBooks, deleteBooks, editBooks, issuesBooks, returnBooks} = require('../Controllers/booksController.js');
const routes = require("./authRouter.js");


router.get('/', getBooks);
router.post('/borrow', borrowBooks);
router.get('/list', listBooks);
router.get('/search', searchBooks);
router.get('/view/:id', viewBooks);
router.post('/add', addBooks);
router.put('/update/:id', updateBooks);
router.delete('/delete/:id', deleteBooks);
router.get('/edit/:id', editBooks);
router.post('/issue', issuesBooks);
router.post('/return', returnBooks);

module.exports = routes;