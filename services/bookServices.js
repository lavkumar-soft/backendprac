const Book = require("../moduls/book")


const createBook = async (req, res) => {

    try {
        const BookData = req.body;
        console.log('BookData :>> ', BookData);
        const book = await Book.create({
            title: BookData.title,
            price: BookData.price,
            year: BookData.year,
            author: BookData.author,
            category: BookData.category
        });
        console.log('book :>> ', book);
        if (book) {
            return book
        }

    } catch (error) {

        throw new Error(err.message);

    }

}

const getBook = async (req,res) => {

    try {
        const { author,title,category,price}= req.query;
        console.log("price",price)
        const filter = {};
        let pricefilter ={};
        if(author){
            filter.author ={ $regex: author, $options: 'i' };
        }
        if(title) {
            filter.title ={ $regex :title, $options :"i"};
        }
        if(price){
            pricefilter.price = price == "low" ? 1 : -1 ;
        }

        const bookData = await Book.find(filter).sort(pricefilter);

        if (bookData) {
            return bookData

        }

    } catch (error) {
        throw new Error(err.message);


    }

}
const getBookById = async (id) => {

    try {
        const bookData = await Book.findById(id);

        if (bookData) {
            return bookData

        }

    } catch (error) {
        throw new Error(err.message);


    }

}


const updateBook = async (id,data) => {

    try {
        const bookData = await Book.findByIdAndUpdate(id,data);

        if (bookData) {
            return bookData

        }

    } catch (error) {
        throw new Error(err.message);


    }

}

const deleteBook = async (id,data) => {

    try {
        const bookData = await Book.findByIdAndDelete(id);
        console.log('bookData :>> ', bookData);
        if (bookData) {
            return bookData

        }

    } catch (error) {
        throw new Error(err.message);


    }

}



module.exports = { createBook, getBook,getBookById,updateBook,deleteBook }