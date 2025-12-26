const mongoose = require("mongoose");
const Book = require("../moduls/book");
const bookServices = require("../services/bookServices")

const createBook = async (req, res) => {
    try {
        console.log('req :>> ', req.body);
        const book = await bookServices.createBook(req, res);
        if (book) {
            res.status(201).json({
                data: book,
                Message: "Book created Successfully"
            })
        }

    } catch (error) {

         res.status(500).json({
                Message: "Internal server error"
            })

    }
   

}

const getBook = async (req, res) => {
    try {

        
        const book = await bookServices.getBook(req, res);
        if (book) {
            res.status(200).json({
                data: book,
            })
        }

    } catch (error) {

         res.status(500).json({
                Message: "Internal server error"
            })

    }
   

}


const getBookByID = async (req, res) => {
    try {
        console.log('objecres.params.idt :>> ', req.params.id);
        const ID = req.params.id
        const book = await bookServices.getBookById(ID);
        if (book) {
            res.status(200).json({
                data: book,
            })
        }

    } catch (error) {

         res.status(500).json({
                Message: "Internal server error"
            })

    }
   

}

const updateBook = async (req, res) => {
    try {
        console.log('objecres.params.idt :>> ', req.params.id);
        const ID = req.params.id;
        const data= req.body;
        const book = await bookServices.updateBook(ID,data);
        if (book) {
            res.status(200).json({
                data: book,
            })
        }

    } catch (error) {

         res.status(500).json({
                Message: "Internal server error"
            })

    }
   

}

const deleteBook = async (req, res) => {
    try {
        console.log('objecres.params.idt :>> ', req.params.id);
        const ID = req.params.id;
        const data= req.body;
        const book = await bookServices.deleteBook(ID,data);
        console.log('book :>> ', book);
        if (book) {
          return  res.status(200).json({
                data: book,
                message :"Book delete successfully"
            })
        }

    } catch (error) {

         res.status(500).json({
                Message: "Internal server error"
            })

    }
   

}



module.exports = {createBook,getBook,getBookByID,updateBook,deleteBook}