const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
    title : {
        type : String,
        required : true
    }, 
    author : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    category : {
        type : String,
    }
});

const Book = mongoose.model("book", bookSchema);

module.exports = Book;