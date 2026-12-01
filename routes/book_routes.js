import express from "express";

import {
    getAllBooks,
    getBookById,
    addBook,
    deleteBook,
    updateBook
} from "../controllers/book_controller.js";


const router = express.Router();


// GET tous les livres et POST ajouter un livre
router.route("/")
    .get(getAllBooks)
    .post(addBook);


// GET par ID, PUT modifier et DELETE supprimer
router.route("/:id")
    .get(getBookById)
    .put(updateBook)
    .delete(deleteBook);


export default router;