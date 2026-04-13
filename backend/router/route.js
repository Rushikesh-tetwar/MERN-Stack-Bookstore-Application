import express from "express";
import {
  addBook,
  deleteBook,
  displayBook,
  displayOneBook,
  updateOneBook,
} from "../controller/book.controller.js";
const router = express.Router();

// API for books adding
router.post("/addBook", addBook);

// API for all books displaying
router.get("/books", displayBook);

// API for displaying one book
router.get("/oneBooks/:id", displayOneBook);

// API for updating one book
router.post("/oneBookUpdate/:id", updateOneBook);

// API for deleting one book
router.delete("/oneBookDelete/:id", deleteBook);

export default router;
