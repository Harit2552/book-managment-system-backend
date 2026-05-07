const express = require('express');
const Book = require('../Models/Book');

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const allBooks = await Book.find({});

        res.status(200).json(allBooks);
    } catch (error) {
        res.status(500).json({ message : error.message });
    }
})

router.post("/", async (req, res) => {
    try {
        const data = req.body;

        const book = new Book(data);
        await book.save();

        res.json({ message : "book added", book });
    } catch (error) {
        res.status(500).json({ message : error.message });
    }
})

router.put("/:id", async (req, res) => {
    try {
        const bookID = req.params.id;

        const data = req.body;

        const updatedData = await Book.findByIdAndUpdate(bookID, data, { new : true});

        res.status(200).json({ message : "book updated", updatedData});
    } catch (error) {
        res.status(500).json({ message : error.message });
    }
})

router.delete("/:id", async (req, res) => {
    try {
        const bookID = req.params.id;

        await Book.findByIdAndDelete(bookID);

        res.status(200).json({ message : "book deleted" });
    } catch (error) {
        res.status(500).json({ message : error.message });
    }
})

router.get("/books", async (req, res) => {
    try {
        const author = req.query.author;
        
        const data = await Book.find({ "author" : author });

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message : error.message });
    }
});

module.exports = router;