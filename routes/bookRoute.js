const express = require("express");
const router = express.Router() ;
const bookController = require("../controller/bookController")


router.post("/books",bookController.createBook);
router.get("/books",bookController.getBook);
router.get("/books/:id",bookController.getBookByID);
router.patch("/books/:id",bookController.updateBook);
router.delete("/books/:id",bookController.deleteBook);


module.exports = router

