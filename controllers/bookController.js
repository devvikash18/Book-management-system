const Book = require("../models/Book");

exports.showAddForm = (req, res) => {
    res.render("addBook");
};

exports.showEditForm = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        res.render("editBook", { book });

    } catch (error) {
        console.log(error);
    }
};

exports.deleteBook = async (req, res) => {
    try {

        await Book.findByIdAndDelete(req.params.id);

        res.redirect("/");

    } catch (error) {
        console.log(error);
    }
};

exports.addBook = async (req, res) => {
    try {
        await Book.create(req.body);
        res.redirect("/");
    } catch (error) {
        console.log(error);
    }
};

exports.getBooks = async (req, res) => {
    const books = await Book.find();
    res.render("index", { books });
};

exports.updateBook = async (req, res) => {
    try {

        await Book.findByIdAndUpdate(
            req.params.id,
            req.body
        );

        res.redirect("/");

    } catch (error) {
        console.log(error);
    }
};