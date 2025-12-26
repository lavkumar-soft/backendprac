const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
    title :{  type : String,
           },
    author :{  type : String,
           },
    year :{  type : Number,
           },
    price :{  type : Number,
           },
    category :{  type : String,
           },
})

const Book = mongoose.model("BooK",BookSchema);

module.exports = Book;